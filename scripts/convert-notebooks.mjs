#!/usr/bin/env node
/**
 * Jupyter Notebook (.ipynb) -> Docusaurus Markdown (.nb.md) 自動変換スクリプト
 *
 * docs/, draft/, certification/ 配下の .ipynb を検出し、
 * 同ディレクトリに <stem>.nb.md と _nb_assets/<stem>/*.png を生成する。
 * 生成物は .gitignore 対象とし、prestart / prebuild フックで自動生成する。
 */

import fs from 'node:fs';
import path from 'node:path';

const ROOT_DIR = process.cwd();
const SCAN_DIRS = ['docs', 'draft', 'certification'];
const GENERATED_SUFFIX = '.nb.md';
const ASSETS_DIR_NAME = '_nb_assets';

// ANSI エスケープコード除去
const ANSI_REGEX = /\u001b\[[0-9;]*[a-zA-Z]/g;

function toText(value) {
  if (Array.isArray(value)) return value.join('');
  if (typeof value === 'string') return value;
  return '';
}

function walkDir(dir, results = { ipynb: [], generatedMd: [], assetsDirs: [] }) {
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === ASSETS_DIR_NAME) {
        results.assetsDirs.push(fullPath);
        continue;
      }
      if (entry.name === 'node_modules' || entry.name === '.ipynb_checkpoints' || entry.name === 'venv') {
        continue;
      }
      walkDir(fullPath, results);
    } else if (entry.isFile()) {
      if (entry.name.endsWith('.ipynb')) {
        results.ipynb.push(fullPath);
      } else if (entry.name.endsWith(GENERATED_SUFFIX)) {
        results.generatedMd.push(fullPath);
      }
    }
  }
  return results;
}

/**
 * 金額表記の $50, $46,850, $0.0001 等を remark-math の数式誤認から保護する
 * （数式 $2 \times ...$, $1 - \frac{...}$, $0.5$ 等は除外）
 */
function escapeCurrencyDollars(line) {
  const parts = line.split(/(`[^`]+`)/g);
  for (let i = 0; i < parts.length; i += 2) {
    parts[i] = parts[i].replace(
      /(?<!\\)(?<!\$)\$([0-9][0-9,]*(?:\.[0-9]+)?)(?![0-9,.\^_\\\$])(?!\s*(?:\\|[+\-*/=<>]|\\times))/g,
      '\\$$1'
    );
  }
  return parts.join('');
}

/**
 * Markdown セルを MDX 互換にサニタイズ
 */
function sanitizeMarkdown(src) {
  const lines = src.replace(/\r\n/g, '\n').split('\n');
  let inCode = false;
  const out = [];

  for (let line of lines) {
    if (line.trim().startsWith('```')) {
      inCode = !inCode;
      out.push(line);
      continue;
    }
    if (!inCode) {
      line = line.replace(/<br>/gi, '<br />');
      line = line.replace(/<hr>/gi, '<hr />');
      line = escapeCurrencyDollars(line);
    }
    out.push(line);
  }
  return out.join('\n');
}

/**
 * pandas DataFrame / scikit-learn 等の HTML 出力から
 * <style>, <head>, <html>, <body> タグを除去して安全に埋め込める形にする
 */
function cleanHtmlOutput(html) {
  return html
    .replace(/<!DOCTYPE[^>]*>/gi, '')
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<head[^>]*>[\s\S]*?<\/head>/gi, '')
    .replace(/<\/?(?:html|body)[^>]*>/gi, '')
    .trim();
}

/**
 * GitHub / Docusaurus 準拠の見出し slug 生成
 */
function slugifyHeading(text) {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s+/g, '-');
}

/**
 * ノートブック内の目次アンカーリンク (#xxx) が見出しプレフィックスと一致する場合に補正する
 */
function fixInternalAnchors(markdown) {
  const slugs = [];
  let inCode = false;
  for (const line of markdown.split('\n')) {
    if (line.trim().startsWith('```') || line.trim().startsWith('~~~~')) {
      inCode = !inCode;
      continue;
    }
    if (inCode) continue;
    const m = line.match(/^#{2,6}\s+(.+)$/);
    if (m) {
      slugs.push(slugifyHeading(m[1]));
    }
  }
  const slugSet = new Set(slugs);
  return markdown.replace(/\]\(#([^)\s]+)\)/g, (full, anchor) => {
    const decoded = decodeURIComponent(anchor);
    if (slugSet.has(decoded)) return full;
    const prefixMatch = slugs.find((s) => s.startsWith(decoded));
    return prefixMatch ? `](#${prefixMatch})` : full;
  });
}

/**
 * テキスト出力をコードブロック化（長すぎる場合は折りたたみ）
 */
function formatTextOutput(text, label = 'Output') {
  const cleaned = text.replace(ANSI_REGEX, '').replace(/\r\n/g, '\n').replace(/\n+$/, '');
  if (!cleaned.trim()) return '';

  const lineCount = cleaned.split('\n').length;
  const fence = cleaned.includes('```') ? '~~~~' : '```';
  const block = `${fence}text title="${label}"\n${cleaned}\n${fence}`;

  if (lineCount > 30) {
    return `<details>\n<summary>${label}（${lineCount} 行）</summary>\n\n${block}\n\n</details>`;
  }
  return block;
}

/**
 * ノートブックからタイトルと説明を抽出
 */
function extractMeta(nb, stem) {
  let title = stem;
  let description = `${stem}.ipynb の実行結果付きノートブック`;
  let titleCellIndex = -1;

  const cells = nb.cells ?? [];
  for (let i = 0; i < cells.length; i++) {
    const cell = cells[i];
    if (cell.cell_type !== 'markdown') continue;
    const text = toText(cell.source).replace(/\r\n/g, '\n');
    const lines = text.split('\n');
    for (const line of lines) {
      const m = line.match(/^#\s+(.+)$/);
      if (m) {
        title = m[1].trim();
        titleCellIndex = i;
        // タイトル以降の最初の非空行を説明文に採用
        const rest = lines
          .slice(lines.indexOf(line) + 1)
          .map((l) => l.trim())
          .find((l) => l && !l.startsWith('#') && !l.startsWith('|') && !l.startsWith('>') && !l.startsWith('-'));
        if (rest) {
          description = rest.replace(/[*_`[\]()]/g, '').slice(0, 120);
        }
        return { title, description, titleCellIndex };
      }
    }
  }
  return { title, description, titleCellIndex };
}

function escapeYaml(str) {
  return str.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
}

function convertNotebook(ipynbPath) {
  const dir = path.dirname(ipynbPath);
  const fileName = path.basename(ipynbPath);
  const stem = path.basename(ipynbPath, '.ipynb');
  const outMdPath = path.join(dir, `${stem}${GENERATED_SUFFIX}`);
  const assetsDir = path.join(dir, ASSETS_DIR_NAME, stem);

  const raw = fs.readFileSync(ipynbPath, 'utf8');
  const nb = JSON.parse(raw);
  const cells = nb.cells ?? [];
  const language =
    nb.metadata?.kernelspec?.language ||
    nb.metadata?.language_info?.name ||
    'python';

  const { title, description, titleCellIndex } = extractMeta(nb, stem);

  // 既存アセットディレクトリを初期化
  if (fs.existsSync(assetsDir)) {
    fs.rmSync(assetsDir, { recursive: true, force: true });
  }
  let imageCounter = 0;

  const sections = [];

  // Frontmatter + H1 (Setext) + ダウンロード案内
  sections.push(
    [
      '---',
      `id: "${escapeYaml(stem)}"`,
      `title: "${escapeYaml(title)}"`,
      `description: "${escapeYaml(description)}"`,
      '#sidebar_position: 0',
      '---',
      '',
      title,
      '===',
      '',
      `:::info[Jupyter Notebook ファイル]`,
      `このページは [\`${fileName}\`](./${fileName}) から自動生成されています。元のノートブックをダウンロードしてローカルの Jupyter 環境で実行できます。`,
      `:::`,
    ].join('\n')
  );

  for (let cIdx = 0; cIdx < cells.length; cIdx++) {
    const cell = cells[cIdx];
    const src = toText(cell.source).replace(/\r\n/g, '\n');

    if (cell.cell_type === 'markdown') {
      let md = src;
      if (cIdx === titleCellIndex) {
        // 先頭の H1 はすでにページタイトルとして出力済みなので除去
        md = md.replace(/^#\s+.+\n?/, '').trimStart();
      } else {
        // 途中に H1 があれば H2 に下げる
        md = md.replace(/^#\s+/gm, '## ');
      }
      md = sanitizeMarkdown(md).trim();
      if (md) {
        sections.push(md);
      }
    } else if (cell.cell_type === 'code') {
      const code = src.replace(/\n+$/, '');
      if (code.trim()) {
        const execCount = cell.execution_count != null ? `In [${cell.execution_count}]` : 'Code';
        const fence = code.includes('```') ? '~~~~' : '```';
        sections.push(`${fence}${language} title="${execCount}"\n${code}\n${fence}`);
      }

      const outputs = cell.outputs ?? [];
      if (outputs.length > 0) {
        const outputBlocks = [];
        let streamBuf = [];

        const flushStream = () => {
          if (streamBuf.length > 0) {
            const formatted = formatTextOutput(streamBuf.join(''), 'Output');
            if (formatted) outputBlocks.push(formatted);
            streamBuf = [];
          }
        };

        for (const out of outputs) {
          const ot = out.output_type;
          if (ot === 'stream') {
            streamBuf.push(toText(out.text));
            continue;
          }
          flushStream();

          if (ot === 'error') {
            const tb = (out.traceback ?? []).join('\n') || `${out.ename}: ${out.evalue}`;
            const formatted = formatTextOutput(tb, 'Error');
            if (formatted) outputBlocks.push(formatted);
            continue;
          }

          const data = out.data ?? {};
          if (data['image/png'] || data['image/jpeg']) {
            const isPng = Boolean(data['image/png']);
            const ext = isPng ? 'png' : 'jpg';
            const b64 = toText(isPng ? data['image/png'] : data['image/jpeg']).replace(/\s+/g, '');
            fs.mkdirSync(assetsDir, { recursive: true });
            imageCounter += 1;
            const imgName = `cell_${cIdx + 1}_${imageCounter}.${ext}`;
            fs.writeFileSync(path.join(assetsDir, imgName), Buffer.from(b64, 'base64'));
            outputBlocks.push(`![Output ${imageCounter}](./${ASSETS_DIR_NAME}/${stem}/${imgName})`);
          } else if (data['text/html']) {
            const cleanedHtml = cleanHtmlOutput(toText(data['text/html']));
            if (cleanedHtml) {
              outputBlocks.push(
                `<div className="nb-html-output" dangerouslySetInnerHTML={{__html: ${JSON.stringify(cleanedHtml)}}} />`
              );
            }
          } else if (data['text/plain']) {
            const plain = toText(data['text/plain']);
            // "<Figure size ...>" のような無意味なプレースホルダのみの場合はスキップ
            if (!/^<Figure\s+size\b.*>$/.test(plain.trim())) {
              const formatted = formatTextOutput(plain, 'Result');
              if (formatted) outputBlocks.push(formatted);
            }
          }
        }
        flushStream();

        if (outputBlocks.length > 0) {
          sections.push(outputBlocks.join('\n\n'));
        }
      }
    }
  }

  const finalMarkdown = fixInternalAnchors(sections.join('\n\n') + '\n');
  fs.writeFileSync(outMdPath, finalMarkdown, 'utf8');
  return { outMdPath, imageCounter };
}

function main() {
  const expectedGenerated = new Set();
  const expectedAssetParents = new Set();
  let totalConverted = 0;
  let totalImages = 0;

  for (const relDir of SCAN_DIRS) {
    const absDir = path.join(ROOT_DIR, relDir);
    const found = walkDir(absDir);

    for (const ipynbPath of found.ipynb) {
      const { outMdPath, imageCounter } = convertNotebook(ipynbPath);
      expectedGenerated.add(outMdPath);
      if (imageCounter > 0) {
        expectedAssetParents.add(path.join(path.dirname(ipynbPath), ASSETS_DIR_NAME));
      }
      totalConverted += 1;
      totalImages += imageCounter;
    }

    // 孤立した .nb.md を削除
    for (const genMd of found.generatedMd) {
      if (!expectedGenerated.has(genMd)) {
        fs.unlinkSync(genMd);
        console.log(`[convert-notebooks] Removed stale: ${path.relative(ROOT_DIR, genMd)}`);
      }
    }

    // 孤立した _nb_assets を削除
    for (const assetDir of found.assetsDirs) {
      if (!expectedAssetParents.has(assetDir)) {
        fs.rmSync(assetDir, { recursive: true, force: true });
      }
    }
  }

  console.log(
    `[convert-notebooks] Converted ${totalConverted} notebook(s) (${totalImages} image(s) extracted).`
  );
}

main();

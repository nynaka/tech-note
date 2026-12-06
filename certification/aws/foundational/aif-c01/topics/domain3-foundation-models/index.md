---
title: "第3分野: 基盤モデルの応用 (28%)"
description: "AIF-C01 第3分野（基盤モデルの応用・出題比率28%）の学習資料"
#sidebar_position: 0
---

第3分野: 基盤モデルの応用 (28%)
===

AWS Certified AI Practitioner (AIF-C01) の第3分野「基盤モデルの応用 (Applications of Foundation Models)」の学習資料です。  
試験出題比率は全分野中最大の **28%** を占め、プロンプトエンジニアリング技法、モデル適応アプローチ（RAG vs Fine-tuning等）、Amazon Bedrock の主要機能（Knowledge Bases, Agents, Model Evaluation）の選定が問われます。

---

## 1. 分野概要と学習テーマ

### 1.1 主な出題トピック
- **プロンプトエンジニアリング技法 (Prompt Engineering)**:
    - **Zero-shot Prompting**: 事前例示を与えず、指示のみを渡す。
    - **Few-shot Prompting**: 期待する入力と出力のペア（例）を2〜3個提示し、出力形式やトーンを誘導する。
    - **Chain-of-Thought (CoT: 思考の連鎖)**: 「ステップバイステップで論理的に考えてください」と指示し、推論プロセスを明示させることで複雑な算術・論理問題の正答率を高める。
- **モデル適応・カスタマイズ手法の比較 (重要)**:
    - **Prompt Engineering**: モデルの重み変更なし。コスト最小・開発スピード最速。
    - **RAG (検索拡張生成: Retrieval-Augmented Generation)**:
        - 外部ナレッジ（自社マニュアル、社内DB等）を検索してプロンプトのコンテキストに付与。
        - モデルの重み変更なし。**ハルシネーション抑制**、**最新情報の反映**、**回答の根拠（ソース引用）の提示**に最適。
    - **Fine-tuning (ファインチューニング)**:
        - 特定タスク用の**ラベル付きデータ**（Prompt-Responseペア）でモデルの重み（パラメータ）を微調整。
        - 業界固有の専門用語、独自の文章スタイル、定型フォーマットへの適合に有効。
    - **Continued Pre-training (継続的な事前トレーニング / 継続事前学習)**:
        - **ラベルなしテキストデータ**を用いて、既存の基盤モデルにドメイン固有の知識や専門語彙（医療、金融、法律等）を追加学習（ドメイン適応）。
    - **Pre-training from Scratch (ゼロからの事前学習)**:
        - 莫大なラベルなしデータ（数兆トークン）でモデルをゼロから学習。コスト・計算資源が極めて大きい。
- **Amazon Bedrock の応用コンポーネント**:
    - **Playgrounds (プレイグラウンド)**:
        - AWSコンソール上でコード記述なしに基盤モデルのプロンプト検証、推論パラメータ（Temperature / Top-P 等）の調整、**Compare Mode** による複数モデルの横並び比較、Guardrails の動作テストができる実験環境。
    - **Custom Models (モデルカスタマイズ)**:
        - **継続的な事前トレーニング (Continued Pre-training)**: **ラベルなしデータ** を S3 から読み込み、基盤モデルに専門ドメイン知識を注入。
        - **ファインチューニング (Fine-tuning)**: **ラベル付きデータ** (Prompt-Response) を用いて、特定タスクの精度向上や出力形式の統一を実現。
        - どちらの手法も自社専用のプライベートなカスタムモデルが作成され、AWSや第三者の基礎モデル再学習にデータが利用されることは一切ありません。
    - **Knowledge Bases for Amazon Bedrock**:
        - マネージドRAGサービス。S3上のドキュメントを自動チャンク分割・埋め込み（Embedding）し、ベクトルデータベースへ格納・検索。
    - **Agents for Amazon Bedrock**:
        - FMがユーザーの要求を分解し、ReAct（Reasoning + Acting）フレームワークに基づいて外部API（Lambda / Action Group）を呼び出してタスクを自動実行。
    - **Amazon Bedrock AgentCore**:
        - LangGraph、CrewAI、Strands などの**任意のフレームワークや任意のモデル**で構築した自律型AIエージェントを、本番環境で安全かつ大規模にデプロイ・運用するためのモジュラー型マネージド基盤（Runtime, Gateway, Memory, Identity, Policy, Code Interpreter, Browser, Observability 等）。
    - **Model Evaluation (モデル評価)**:
        - 自動評価（ROUGE, BLEU, BERTScore等のアルゴリズム指標）および人間によるレビュー（Amazon A2I連携や社内評価者チーム）を用いて、複数モデルの精度・堅牢性を比較選定。

```mermaid
flowchart TD
    subgraph Adaptation ["モデル適応アプローチの比較（コスト vs 専門性）"]
        PE["プロンプトエンジニアリング<br/>・モデル更新なし<br/>・コスト: 最小<br/>・即時利用可能"]
        RAG["RAG (検索拡張生成)<br/>・外部データ検索連携<br/>・モデル更新なし<br/>・ハルシネーション抑制"]
        FT["ファインチューニング<br/>・ラベル付きデータで微調整<br/>・モデル重みを更新<br/>・特定タスク/フォーマット特化"]
        CPT["継続的な事前トレーニング<br/>・ラベルなしデータでドメイン適応<br/>・モデル重みを更新<br/>・医療/金融等の専門知識習得"]
        PT["事前学習 (Pre-training)<br/>・ゼロから学習<br/>・コスト: 莫大<br/>・基盤モデル自体の構築"]
        
        PE -->|知識追加| RAG
        RAG -->|タスク特化| FT
        FT -->|ドメイン知識注入| CPT
        CPT -->|根本的構築| PT
    end
```

<div style={{textAlign: 'right', marginTop: '-0.5rem', marginBottom: '1rem'}}>

[SVG](./model-adaptation-comparison.svg)

</div>

:::note[カスタマイズの深さ（コスト順）と実際の学習順序の違い]
上図の矢印は**「導入の容易さ・低コスト順（プロンプト設計 → RAG → ファインチューニング → 継続的な事前トレーニング → ゼロからの事前学習）」**というカスタマイズの深さの段階（スペクトラム）を示しています。  
なお、1つのモデルに対して「継続的な事前トレーニング」と「ファインチューニング」の**両方を組み合わせて実施する場合の実行順序**は、先に**「① 継続的な事前トレーニング（ラベルなしデータで専門ドメイン知識を獲得）」**を行い、その後に**「② ファインチューニング（ラベル付きデータで特定タスクや回答形式に適応）」**を行います。
:::

### 1.2 プロンプトエンジニアリング技法と実践パターン (Prompt Engineering Techniques)

プロンプトエンジニアリングとは、モデルのパラメータ（重み）を変更することなく、入力する指示文（プロンプト）の構成や表現を工夫することで、基盤モデルから意図通りの高精度な出力を引き出す技術です。モデル再学習が不要なため、**最短の開発スピードと最低限のコスト**で検証・適用できます。

```mermaid
flowchart TD
    PromptEng["プロンプトエンジニアリング技法"]
    PromptEng --> ZS["① ゼロショット (Zero-shot)<br>指示のみ・例示なし"]
    PromptEng --> FS["② フューショット (Few-shot)<br>数件の入出力例示で形式誘導"]
    PromptEng --> CoT["③ 思考の連鎖 (CoT)<br>推論プロセスを段階出力"]
    PromptEng --> RP["④ 役割指定 (Role/Persona)<br>専門家ペルソナでトーン固定"]
    PromptEng --> Struct["⑤ 構造化・区切り文字<br>XMLや三重引用符で明確化"]

    CoT --> ZS_CoT["Zero-shot CoT<br>「ステップバイステップで考えて」"]
    CoT --> FS_CoT["Few-shot CoT<br>思考過程を含む例示を提示"]
```

#### ① ゼロショットプロンプティング (Zero-shot Prompting)
- **概要**: モデルに対して事前の入出力例示（デモンストレーション）を一切与えず、タスクの指示文（Instruction）と対象データのみを直接入力する最も基本的なプロンプト手法。
- **特徴**:
    - モデルが事前学習時に獲得した広範な知識と汎化能力に全面的に依存。
    - 入力トークン数が最小限で済むため、低コスト・高速。
- **適したタスク**: 一般知識のQ&A、一般的な感情分析（ポジティブ/ネガティブ判定）、平易な文章要約、汎用的な翻訳。
- **課題**: 独自の厳格な出力形式（特定フォーマットのJSON等）の遵守や、複雑な多段階推論では精度が低下しやすい。

```text
【ゼロショットプロンプト例】
次の文章を読んで、全体の感情を「Positive」「Negative」「Neutral」のいずれか1単語で分類してください。

文章: "この新製品は期待以上の静音性で大満足です。"
```

#### ② フューショットプロンプティング (Few-shot Prompting / In-Context Learning)
- **概要**: プロンプト内に、期待する入力と出力のペア（例示 / Examples）を2〜5件程度提示した上で、新たな入力に対する回答を生成させる手法。
- **コンテキスト内学習 (In-Context Learning)**:
    - モデルの内部重み（パラメータ）を更新するのではなく、**プロンプトのコンテキスト（文脈）から一時的にパターンやフォーマットを把握して適応する**仕組み。
    - ファインチューニング（モデル自体の重み書き換え）とは根本的に異なる点に注意。
- **適したタスク**:
    - 出力フォーマットを厳密に固定したい場合（JSONキー名や特定レイアウトの厳守）。
    - 専門用語の言い換えや、独自のトーン＆マナー（丁寧語、カジュアル等）への統一。
    - ゼロショットでは誤答しやすい境界的な分類タスク。
- **注意点**: 例示を多く含めると入力トークン数が増加し、レイテンシと従量課金コストが増加する。

```text
【フューショットプロンプト例】
カスタマーサポートの問い合わせから、[カテゴリ] と [緊急度 (高/中/低)] を抽出してください。

例1:
問い合わせ: "パスワードを忘れてログインできず、本日中の振込業務ができません。"
カテゴリ: アカウント・認証
緊急度: 高

例2:
問い合わせ: "領収書の再発行方法を教えてください。来週の経費精算で使用します。"
カテゴリ: 請求・領収書
緊急度: 中

問い合わせ: "製品の最新カタログのPDFをメールで送っていただけますか？"
```

#### ③ 思考の連鎖 (Chain-of-Thought: CoT) プロンプティング
- **概要**: 複雑な算術問題、論理パズル、多段階の意思決定において、結論（最終回答）に至る「**推論プロセス（思考の途中経過）**」を段階的に出力させることで、LLMの論理推論精度を劇的に向上させる技法。
- **2種類のアプローチ**:
    1. **Zero-shot CoT (ゼロショットCoT)**:
       - 例示を与えず、プロンプトの末尾に「**ステップバイステップで順を追って考えてください (Let's think step by step)**」などのフレーズを追加するだけで、モデル自身に推論過程を展開させる。
    2. **Few-shot CoT (フューショットCoT)**:
       - 思考プロセスのステップを含めた入出力例示を数件提示し、モデルに同様の思考ステップを踏ませる。
- **試験のポイント**:
    - **「算術計算や多段階の論理推論で誤答が多い場合に、モデルの重みを変えずに精度を改善する手法は？」**  
      👉 正解は **Chain-of-Thought (CoT)**。

```text
【Zero-shot CoT プロンプト例】
あるECサイトで、通常価格 10,000 円の商品が 20% オフでセール中です。
さらに会員限定の 500 円引きクーポンを適用し、消費税 10% が加算されます。
最終的な支払金額はいくらになりますか？
ステップバイステップで論理的に計算過程を説明しながら回答してください。
```

#### ④ その他の主要プロンプト技法
- **役割指定・ペルソナプロンプティング (Role / Persona Prompting)**:
    - 「あなたは経験豊富なAWSソリューションアーキテクトです」「あなたは親切なカスタマーサポート担当者です」のように、AIに特定の役割や立場を付与する。
    - 出力のトーン、専門用語の難易度、説明の視点を安定化させる。
- **区切り文字 (Delimiters) の活用**:
    - `"""`（三重引用符）、`###`、`<context></context>` などの明確な区切り文字を用いて、システム指示とユーザー入力データを明示的に分離する。
    - モデルの誤認を防ぎ、**プロンプトインジェクション**（ユーザー入力による指示の上書き攻撃）を防御する上でも重要。
- **方向性刺激プロンプティング (Directional Stimulus Prompting)**:
    - 要約や生成タスクにおいて、含めるべきキーワードや着目すべき観点（「コスト削減」「セキュリティ対策」等）をヒントとしてプロンプトに注入する。
- **プロンプトチェーン (Prompt Chaining)**:
    - 複雑なタスクを複数の小さなサブタスクに分割し、前のプロンプト（FM）の出力を次のプロンプトの入力として連鎖的に受け渡す技法。精度向上やステップごとのモデル使い分け（コスト最適化）に有効で、AWSでは **Amazon Bedrock Flows** によりビジュアルに構築可能。
- **ReAct (Reasoning + Acting)**:
    - モデルに「思考 (Thought)」「行動 (Action: API呼出・検索)」「観察 (Observation)」を反復させ、自律的にタスクを遂行させる技法（**Amazon Bedrock Agents** の基盤技術）。

#### ⑤ Amazon Nova プロンプト設計ガイドにおける構造化アプローチ（複数構成要素への分割）

AWS の基盤モデルファミリーである **Amazon Nova**（Nova Micro / Lite / Pro 等）の公式プロンプト設計ガイドでは、曖昧さを排除して精度・再現性の高い出力を得るために、プロンプトを単一の長い文章として書くのではなく、**役割（ロール）と複数の明確な構成要素（コンポーネント）に分割し、セクション区切りを明示して記述する**ことが推奨されています。

1. **API レベルのロール分離（Amazon Bedrock Converse API）**:
    - **System ロール（任意）**: モデル全体のペルソナ、振る舞いの基本方針、全体ルールや安全ガードレールを定義（会話全体を通じて維持）。※画像・文書などのマルチモーダル理解タスクでは System ロールは最小限（トーンや役割のみ）にとどめ、具体的なタスク指示は User ロールに記述するのが推奨されます。
    - **User ロール（中核）**: 背景文脈、具体的なタスク指示、制約条件、例示、処理対象データ、出力形式を構造化して渡します。
    - **Assistant ロール（任意）**: マルチターン対話の履歴や、望ましい回答のトーン・形式へ誘導する Few-shot プライミングに活用。

2. **プロンプト本文を分割する主要構成要素（コンポーネント）**:

| 構成要素 | 役割・記述内容 | 精度向上のポイント |
| :--- | :--- | :--- |
| **① 役割・ペルソナ**<br />(Role) | モデルに担わせる専門家としての立場や振る舞い（System または冒頭に記述） | 回答の視点・専門性・トーンを一貫させる。 |
| **② 文脈・背景**<br />(Context / Background) | タスクの目的、前提シナリオ、想定読者、業務ドメインの説明 | プロンプトの冒頭に配置し、モデルがタスクの意図を正しく解釈できるようにする。 |
| **③ タスク・明確な指示**<br />(Task / Instructions) | 要約・分類・抽出・コード生成など、実行させたい具体的なアクションと手順 | 曖昧な表現を避け、直接的かつ具体的な命令形で記述する。 |
| **④ 制約条件・ルール**<br />(Constraints) | 禁止事項、成功/失敗基準、推測の禁止（「情報がない場合は不明と回答」等） | ハルシネーションや要件逸脱を防止する。 |
| **⑤ 例示**<br />(Few-shot Examples) | 期待する入出力の具体例（1〜数件） | 複雑な分類や厳密なフォーマットが求められる場合に `##Examples##` 等にまとめて提示する。 |
| **⑥ 入力データ**<br />(Input Data) | 実際に分析・要約・抽出を行う対象テキストやデータ | `<input_data>...</input_data>` などの XML タグやコードブロックで指示文と明確に分離する。 |
| **⑦ 出力形式・スタイル**<br />(Response Style / Output Format) | JSON スキーマ、Markdown 表、箇条書き、文字数上限などの出力仕様 | 後続システムでの自動パースや読みやすさを保証する。 |

3. **Amazon Nova 特有の構造化ベストプラクティス**:
    - **セクション区切り（Delimiters）の活用**: Markdown 見出し（`##Instructions##`, `##Examples##`）や XML タグ（`<context>`, `<input_data>`）で各構成要素の境界を明示します。さらに「`##Instructions##` の内容を回答に含めないこと」と指定することで、プロンプト文のオウム返し（繰り返し出力）を防げます。
    - **マルチモーダル入力時の配置順序**: 画像・ドキュメント・動画を含むプロンプトでは、**メディアデータ（画像・PDF・動画）を先頭に配置し、テキストによるタスク指示を最後に配置する**ことが推奨されています。

```text
【Amazon Nova 構造化プロンプトの記述例】
[System]
あなたは企業のカスタマーサポート分析の専門家です。余計な前置きは出力せず、指定された JSON スキーマのみを厳密に返却してください。

[User]
##Context##
モバイルアプリの最新アップデートに関する顧客レビューを分析し、ダッシュボードへ自動登録します。

##Instructions##
<feedback> タグ内のレビューを分析し、感情分類・対象カテゴリ・1文の要約を抽出してください。
- 推測で情報を補わないこと。
- ##Instructions## や ##Examples## の見出しや説明文は出力に含めないこと。

##Output Format##
以下の JSON 形式のみで出力してください：
{"sentiment": "Positive|Neutral|Negative", "category": "文字列", "summary": "文字列"}

##Input Data##
<feedback>
新UIはとても見やすくなりましたが、決済ボタンを押すとアプリが強制終了してしまいます。
</feedback>
```

---

### 1.3 プロンプトエンジニアリング技法の比較一覧 (試験対策)

| 技法名 | 例示の有無 | 推論過程の出力 | コスト / トークン | 最適なユースケース |
| :--- | :---: | :---: | :---: | :--- |
| **Zero-shot Prompting** | **なし (0件)** | なし | **最小** | 一般的なQ&A、平易な文章要約、単純な分類 |
| **Few-shot Prompting** | **あり (2〜5件)** | なし | **中** | 出力フォーマット（JSON構造等）の固定、独自の文体・トーンの踏襲 |
| **Zero-shot CoT** | **なし (0件)** | **あり**<br />(ステップごと) | **小〜中** | 「ステップバイステップで考えて」と指示するだけで算術・論理推論の精度向上 |
| **Few-shot CoT** | **あり (数件)** | **あり**<br />(思考過程込み) | **中〜大** | 複雑な算術問題、ビジネスルールの多段階判定 |
| **Role / Persona Prompting** | 任意 | 任意 | **小** | 回答の視点・専門性・トーン（敬語・専門用語等）の制御 |

---

### 1.4 Amazon Bedrock におけるモデルカスタマイズ (Model Customization)

Amazon Bedrock では、基盤モデル（Amazon Titan Text や Meta Llama 等）を組織独自の要件に合わせて適応させるための **Custom Models（モデルカスタマイズ / 転移学習: Transfer Learning）** 機能が提供されています。モデルカスタマイズには、**「ラベルなしデータによる継続的な事前トレーニング (Continued Pre-training)」** と **「ラベル付きデータによるファインチューニング (Fine-tuning)」** の2種類が存在し、事前学習済み基盤モデルが獲得した汎用知識を自社データで転用・適応させます。試験ではその違いが厳しく問われます。

```mermaid
flowchart TD
    subgraph BedrockCustom ["Amazon Bedrock モデルカスタマイズ"]
        BaseFM["基盤モデル (FM)<br>Amazon Titan Text 等"]
        
        subgraph CPT ["① 継続的な事前トレーニング (Continued Pre-training)"]
            UnlabeledData["S3上のラベルなしデータ<br>(医療文書、金融レポート、社内Wiki等)"]
            UnlabeledData -->|"ドメイン適応<br>(知識・専門用語習得)"| BaseFM
            BaseFM --> DomainFM["ドメイン特化カスタムモデル<br>(専門分野を理解)"]
        end
        
        subgraph FT ["② ファインチューニング (Fine-tuning)"]
            LabeledData["S3上のラベル付きデータ<br>(入出力ペア: Prompt + Response)"]
            DomainFM -.->|"タスク適応"| LabeledData
            BaseFM -->|"タスク適応"| LabeledData
            LabeledData --> TaskFM["タスク特化カスタムモデル<br>(特定形式・高品質レスポンス)"]
        end
    end
```

<div style={{textAlign: 'right', marginTop: '-0.5rem', marginBottom: '1rem'}}>

[SVG](./bedrock-model-customization.svg)

</div>

#### ファインチューニング (Fine-tuning) の仕組みと教師ありデータ形式 (JSONL)
- **目的**: 汎用的な基盤モデルに対し、特定タスクの精度向上、自社独自の回答トーン・文体の固定、特定の出力フォーマット（JSONスキーマ等）の厳格な遵守を学習させる（**タスク適応 / Task Adaptation**）。
- **必須データ形式**: **JSON Lines (JSONL)** 形式のファイル（拡張子 `.jsonl`）。
    - SageMaker（SageMaker JumpStart 等）や Amazon Bedrock でファインチューニングを行う際、トレーニングデータは必ず各行が独立した有効な JSON オブジェクトである **JSONL 形式** で Amazon S3 に配置します。
    - 入力プロンプトと正解レスポンスをペアにした教師ありデータ（`{"prompt": "...", "completion": "..."}` や `{"instruction": "...", "input": "...", "output": "..."}`）を数百〜数万行用意します。
    - CSVや通常の単一JSON配列（`[{...}]`）はそのままでは受け付けられないため、JSONL への変換が必須です。

#### 継続的な事前トレーニング (Continued Pre-training) の仕組みと特徴
- **目的**: 汎用的な基盤モデルに、自社固有のドメイン知識や業界専門用語（金融、医療、製薬、法務など）を深く理解させる（**ドメイン適応 / Domain Adaptation**）。
- **入力データ形式**: **ラベルなしデータ (Unlabeled Data / 非構造化テキスト)**。
    - 入出力ペアを用意する必要がなく、社内文書、技術仕様書、学術論文、マニュアルなどの生のテキストデータ（JSON Lines形式: `{"input": "..."}`）を Amazon S3 に配置して実行します。
- **スクラッチ事前学習との決定的な違い**:
    - ゼロから基盤モデルを事前学習するには数千台規模のGPU、数ヶ月〜数年の学習期間、数十億円の莫大な計算コストがかかります。
    - 一方、Bedrock の継続的な事前トレーニングは、**言語構造をすでに理解している強力な既存基盤モデルの重みを出発点として追加学習**するため、大幅に少ない計算資源・データ量・短時間で効率的に専門知識を注入できます。
- **推論利用**: 作成されたカスタムモデルは、専用の **Provisioned Throughput (プロビジョンドスループット)** を割り当ててホスティング・推論します。

#### ファインチューニング vs 継続的な事前トレーニングの比較 (試験頻出)

| 比較項目 | 継続的な事前トレーニング (Continued Pre-training) | ファインチューニング (Fine-tuning) |
| :--- | :--- | :--- |
| **学習データ** | **ラベルなしデータ (非構造化テキスト)**<br />社内文書、論文、業務報告書など | **ラベル付きデータ (入出力ペア)**<br />`{"prompt": "...", "completion": "..."}` |
| **学習目的** | **ドメイン知識・専門用語の獲得**（ドメイン適応） | **特定タスクの精度向上・回答形式/文体の統一**（タスク適応） |
| **適したシナリオ** | ・医療用語や法律用語などの専門知識をモデルに理解させたい<br />・大量の非構造化ドキュメントはあるが、ラベル付けコストをかけられない | ・問い合わせ分類や要約の回答精度を上げたい<br />・自社独自のJSONスキーマや定型敬語表現を徹底させたい |
| **データの準備コスト** | **低〜中**（生テキストを収集するだけでよい） | **高**（高品質なプロンプトと正解回答のペアを作成・検証する必要がある） |
| **セキュリティ・プライバシー** | **完全隔離**。S3バケット内のデータはKMSで暗号化可能。AWSや第三者の基礎モデル再学習には**一切使用されない**。 | **完全隔離**。同左。 |

:::tip[試験対策の判断基準: Custom Models の使い分け]
- 「**ラベルなしデータ**」「**非構造化テキスト**」「**業界固有の知識や語彙を習得**」「**ドメイン適応**」というキーワードが出た場合 👉 **継続的な事前トレーニング (Continued Pre-training)** を選択します。
- 「**ラベル付きデータ**」「**プロンプトとレスポンスのペア**」「**特定のタスクの正答率向上**」「**出力スタイルの固定**」というキーワードが出た場合 👉 **ファインチューニング (Fine-tuning)** を選択します。
:::

#### Amazon SageMaker におけるモデレーターの選好評価を用いた RLHF (人間のフィードバックによる強化学習)

教師ありファインチューニング（SFT）が「正解の文章例」を模倣させる手法であるのに対し、**RLHF (Reinforcement Learning from Human Feedback)** は、モデルが生成した複数の回答候補に対して**人間のモデレーター（評価者・ドメイン専門家）が選好評価（Preference Ranking: どちらの回答がより正確・安全・親切かのランク付け）**を行い、モデルの振る舞いを人間の意図や企業ポリシーへ整合（アライメント）させる手法です。

AWS では、**Amazon SageMaker** と **Amazon SageMaker Ground Truth**（または AWS が専門評価チームを運用する **Ground Truth Plus**）を組み合わせることで、選好データの収集から報酬モデル学習、強化学習による微調整までを一貫して構築できます。

```mermaid
flowchart LR
    BaseLLM["① 候補応答の生成<br>(SageMaker 上のベースLLMから<br>複数回答を生成 → S3保存)"] --> GT["② モデレーターの選好評価<br>(SageMaker Ground Truth /<br>Ground Truth Plus でランク付け)"]
    GT --> RM["③ 報酬モデルの学習<br>(Reward Model を SageMaker で学習<br>人間の好ましさをスコア化)"]
    RM --> PPO["④ 強化学習による最適化<br>(PPO 等で報酬を最大化するよう<br>LLM を微調整・アライメント)"]
```

- **モデレーターの選好評価 (Preference Ranking) の仕組み**:
    - **Amazon SageMaker Ground Truth** のテキストランキング用 UI / テンプレートを使い、モデレーター（自社従業員・ドメイン専門家によるプライベートチーム、認定ベンダー、または **SageMaker Ground Truth Plus** の専門チーム）が、同一プロンプトに対する複数のモデル回答を横並びで比較します。
    - **評価観点**: 回答の**正確性、有用性（Helpfulness）、安全性・無害性（Harmlessness）、バイアスの有無、明瞭さ、ブランドトーン**などに基づいて優先順位（ランク）や選好スコアを付与します。
- **報酬モデル学習と強化学習 (PPO / DPO)**:
    - 収集した選好評価データ（S3 上の JSONL）を用いて、人間の好みを予測する **報酬モデル (Reward Model)** を SageMaker で学習し、その報酬スコアを最大化するように **PPO (Proximal Policy Optimization)** 等の強化学習アルゴリズムで LLM を更新します。（※報酬モデルを別途学習せず、選好ペアから直接最適化する **DPO: Direct Preference Optimization** が用いられることもあります。）

:::warning[引っかけポイント: SageMaker Ground Truth vs Amazon A2I]
- **RLHF 用の選好評価（ランク付け）データや教師あり学習用ラベルデータを作成**する場合 👉 **Amazon SageMaker Ground Truth**（または **Ground Truth Plus**）
- **本番推論時の低信頼度な予測結果をリアルタイムで人間がレビュー・承認（HITL）**する場合 👉 **Amazon Augmented AI (Amazon A2I)**
:::

---

### 1.5 文章生成タスクの性能評価指標と評価方法 (Model Evaluation Metrics & Methods)

機械学習の分類タスクでは正解が1つ（正解クラス）に定まるため、正解率（Accuracy）やF1スコアで一意に評価できます。しかし、**文章生成タスク（文章要約、機械翻訳、対話応答、自由形式のQ&Aなど）では「表現の多様性」「同義語」「語順の柔軟性」が存在するため、唯一の絶対的な正解が存在しません**。  
そのため、正解文（参照文 / Reference Text）と生成モデルが出力した文章（候補文 / Candidate Text）を比較・評価するための専用アルゴリズムや評価方法が発展してきました。AWS Certified AI Practitioner (AIF-C01) 試験では、特に **ROUGE** と **BERTScore**、そして **BLEU** の評価思想や使い分けが頻出します。

```mermaid
flowchart TD
    EvalMethod["文章生成モデルの評価アプローチ"]
    
    EvalMethod --> Lexical["表層的一致指標 (Lexical Matching)<br>単語やn-gramの完全一致を比較"]
    EvalMethod --> Semantic["意味的類似度指標 (Semantic Embedding)<br>文脈埋め込みベクトル間の類似度を比較"]
    EvalMethod --> LLM_Human["高度な評価 (LLM / Human)<br>人間の専門家や上位LLMによる多面採点"]
    
    Lexical --> ROUGE["ROUGE (要約向け)<br>・Recall (再現率) 志向<br>・重要情報のカバー度を測定"]
    Lexical --> BLEU["BLEU (翻訳向け)<br>・Precision (適合率) 志向<br>・生成文の正確さを測定"]
    
    Semantic --> BERTScore["BERTScore (意味的評価)<br>・事前学習BERTの埋め込みを利用<br>・同義語・言い換えに対応"]
    
    LLM_Human --> BedrockEval["Amazon Bedrock Model Evaluation<br>・自動評価 (ROUGE, BERTScore等)<br>・人間評価 (社内チーム / A2I)"]
```

---

#### 1.5.1 ROUGE (Recall-Oriented Understudy for Gisting Evaluation) の評価方法

##### ① 基本概念と評価思想
- **名称**: **ROUGE**（ルージュ: Recall-Oriented Understudy for Gisting Evaluation）
- **主な適用タスク**: **文章要約 (Text Summarization)**
- **中核となる評価思想**: **Recall（再現率）志向**  
  文章要約においては、「元文書の重要な情報・キーポイントが、要約文の中に漏れなく盛り込まれているか」が最も重視されます。そのため、ROUGEは**参照要約（人間が作成した正解の要約文）に含まれる単語やフレーズが、モデルの生成文にどれだけカバー（再現）されたか**を主軸として測定します。

##### ② 主要なROUGE指標の種類と計算ロジック

| 指標名 | 測定対象 | 計算の仕組み | 特徴と用途 |
| :--- | :--- | :--- | :--- |
| **ROUGE-1** | 1-gram（単語単位）の一致度 | 参照文と生成文で共通して出現する**単一単語の数**を比較 | 単語・語彙レベルで要約の網羅度を測定。最も基本的。 |
| **ROUGE-2** | 2-gram（2単語の連語）の一致度 | 連続する**2単語のペア**がどれだけ一致しているかを比較 | フレーズの繋がりや表現の自然さ・局所的な流暢さを測定。 |
| **ROUGE-L** | 最長共通部分系列<br />(LCS: Longest Common Subsequence) | 語順を保ったまま、両文に共通して出現する**最長の単語並び**を測定 | 厳密な連続一致でなくても語順が合っていれば加点され、柔軟に文構造の類似度を評価。 |
| **ROUGE-Lsum** | 文単位のLCS集計 | 改行で区切られた要約の各文ごとにLCSを計算し全体で要約 | 複数文からなる長文要約の構造的類似度を評価。 |

##### ③ ROUGEの計算方法（Recall・Precision・F1スコア）
ROUGEは本質的にRecall（再現率）志向ですが、モデルが不要な単語を大量に出力してRecallを不当に引き上げる行為（チート）を防ぐため、**Precision（適合率）** および両者の調和平均である **F1スコア** も併せて算出します（実務ではROUGE-1/2/LのF1スコアを総合指標として採用するのが一般的です）。

$$
\text{Recall}_{\text{ROUGE-}N} = \frac{\sum_{S \in \{\text{参照文}\}} \sum_{\text{gram}_n \in S} \text{Count}_{\text{match}}(\text{gram}_n)}{\sum_{S \in \{\text{参照文}\}} \sum_{\text{gram}_n \in S} \text{Count}(\text{gram}_n)}
$$

$$
\text{Precision}_{\text{ROUGE-}N} = \frac{\sum_{S \in \{\text{生成文}\}} \sum_{\text{gram}_n \in S} \text{Count}_{\text{match}}(\text{gram}_n)}{\sum_{S \in \{\text{生成文}\}} \sum_{\text{gram}_n \in S} \text{Count}(\text{gram}_n)}
$$

$$
\text{F1}_{\text{ROUGE-}N} = \frac{2 \times \text{Precision} \times \text{Recall}}{\text{Precision} + \text{Recall}}
$$

```text
【ROUGEの計算具体例】
・参照文 (Reference): 「AWS は クラウド の リーダー です」 (計6単語)
・生成文 (Candidate): 「AWS は 優れ た クラウド サービス です」 (計7単語)

1. ROUGE-1 (単語の一致):
   - 共通単語: {"AWS", "は", "クラウド", "です"} → 4単語一致
   - Recall    = 4 / 6 = 0.667 (約66.7%)
   - Precision = 4 / 7 = 0.571 (約57.1%)
   - F1スコア  = 2 * (0.667 * 0.571) / (0.667 + 0.571) = 0.615

2. ROUGE-2 (2単語連続ペアの一致):
   - 参照文の2-gram: [AWS は], [は クラウド], [クラウド の], [の リーダー], [リーダー です] (計5個)
   - 生成文の2-gram: [AWS は], [は 優れ], [優れ た], [た クラウド], [クラウド サービス], [サービス です] (計6個)
   - 共通2-gram: [AWS は] (計1個)
   - Recall    = 1 / 5 = 0.200 (20.0%)
```

##### ④ ROUGEのメリットと限界
- **メリット**:
    - 単語の出現回数を数えるだけなので、計算が**極めて高速・軽量**。
    - 外部の巨大なディープラーニングモデルを必要とせず、決定論的で結果の解釈が容易。
- **限界・弱点**:
    - **表層的一致（Lexical Matching）の制約**: 文字列表現が完全に一致していなければ正解と判定できない。
    - **同義語や言い換えに対応不能**: 例えば参照文が「迅速な対応」、生成文が「スピーディーな返答」の場合、意味は全く同じであるにもかかわらずROUGEスコアはゼロになってしまう。
    - **文脈や語順の軽視**: 単語の出現のみに着目するため、文脈的な矛盾や事実の捏造（ハルシネーション）を検知しにくい。

---

#### 1.5.2 BERTScore の評価方法

##### ① 基本概念と評価思想
- **名称**: **BERTScore**（バートスコア）
- **主な適用タスク**: **文章生成全般（要約、翻訳、対話応答、パラフレーズ、質問回答など）**
- **中核となる評価思想**: **意味的類似度 (Semantic Similarity)**  
  ROUGEやBLEUのような「表層的な単語の一致」の限界を打破するために提案された指標です。事前学習済みのBERTモデル（RoBERTaやDeBERTa等）を用いて、**文章中の各トークンを文脈を考慮したベクトル表現（Contextual Embeddings）に変換し、ベクトル間の類似度に基づいて評価**します。  
  これにより、**同義語や表現の言い換え（パラフレーズ）があっても、意味が正しければ高い評価を与えることができます**。

##### ② BERTScore の評価ステップ（3段階の計算プロセス）

```mermaid
flowchart LR
    subgraph Step1 ["① 文脈埋め込みの取得"]
        Cand["生成文 (Candidate)"] --> BERT1["事前学習済みBERT"] --> C_Vec["トークンベクトル列<br>c1, c2, ..., cn"]
        Ref["参照文 (Reference)"] --> BERT2["事前学習済みBERT"] --> R_Vec["トークンベクトル列<br>r1, r2, ..., rm"]
    end
    
    subgraph Step2 ["② コサイン類似度行列の計算"]
        C_Vec & R_Vec --> SimMatrix["類似度行列<br>cos(ci, rj) = (ci · rj) / (|ci||rj|)"]
    end
    
    subgraph Step3 ["③ 貪欲マッチング (Greedy Matching)"]
        SimMatrix --> MatchR["各参照トークンに対し<br>最も類似する生成トークンを選択<br>→ Recall (再現率)"]
        SimMatrix --> MatchP["各生成トークンに対し<br>最も類似する参照トークンを選択<br>→ Precision (適合率)"]
        MatchR & MatchP --> F1["F1スコア算出<br>(調和平均)"]
    end
```

1. **ステップ 1: 文脈埋め込みの取得 (Contextual Embeddings)**:
   - 生成文 $\hat{x} = \langle c_1, c_2, \dots, c_k \rangle$ と参照文 $x = \langle r_1, r_2, \dots, r_l \rangle$ の各トークンをBERTに入力。
   - 周囲の文脈が反映された埋め込みベクトル系列 $\mathbf{c}_i$ および $\mathbf{r}_j$（単位ベクトルに正規化）を抽出します。
2. **ステップ 2: コサイン類似度行列の算出**:
   - 生成文の全トークンと参照文の全トークンのペアについて、内積（コサイン類似度）を網羅的に計算します：
     $$\text{sim}(\mathbf{c}_i, \mathbf{r}_j) = \mathbf{c}_i^\top \mathbf{r}_j$$
3. **ステップ 3: 貪欲マッチング (Greedy Matching) によるスコア算出**:
   - **BERTScore Recall (再現率)**: 参照文の各トークン $\mathbf{r}_j$ に対し、生成文の中で最もコサイン類似度が高いトークン $\mathbf{c}_i$ を最大値選択（Max-pooling）し、平均をとります。参照文の意味内容が生成文にどれだけ反映されているかを示します。
     $$R_{\text{BERT}} = \frac{1}{|x|} \sum_{r_j \in x} \max_{c_i \in \hat{x}} (\mathbf{c}_i^\top \mathbf{r}_j)$$
   - **BERTScore Precision (適合率)**: 生成文の各トークン $\mathbf{c}_i$ に対し、参照文の中で最も類似度が高いトークン $\mathbf{r}_j$ を最大値選択し、平均をとります。生成文に余分な幻覚（ハルシネーション）や無関係な内容が含まれていないかを示します。
     $$P_{\text{BERT}} = \frac{1}{|\hat{x}|} \sum_{c_i \in \hat{x}} \max_{r_j \in x} (\mathbf{c}_i^\top \mathbf{r}_j)$$
   - **BERTScore F1スコア**: Recall と Precision の調和平均。
     $$F_{\text{BERT}} = \frac{2 \times P_{\text{BERT}} \times R_{\text{BERT}}}{P_{\text{BERT}} + R_{\text{BERT}}}$$

##### ③ 逆文書頻度 (IDF) による重要語の重み付け (オプション)
BERTScore では、助詞や冠詞などの頻出機能語（"the", "is", 「の」「が」等）のマッチングがスコアを歪めるのを防ぐため、**IDF（Inverse Document Frequency: 逆文書頻度）** を用いて重み付け平均を計算するオプションがあります。これにより、意味的に重要な専門用語や固有名詞の一致がスコアにより強く反映されます。

```text
【ROUGE vs BERTScore の比較実例】
・参照文 (Reference): 「その映画は非常に面白く、感動的だった。」
・生成文 (Candidate): 「本作は極めて興味深く、胸を打つ作品でした。」

[ROUGE による評価]
・表層的な単語一致がほぼゼロ（「映画」vs「本作」、「非常に」vs「極めて」、「感動的」vs「胸を打つ」）
・結果: ROUGE スコアは「極めて低い（ほぼ 0 点）」と判定されてしまう。

[BERTScore による評価]
・BERTの埋め込み空間において、「映画」と「本作」、「感動的」と「胸を打つ」のコサイン類似度は非常に高い。
・結果: BERTScore は「意味的にほぼ完全一致（0.9以上の高スコア）」と正しく判定できる。
```

##### ④ BERTScoreのメリットと限界
- **メリット**:
    - **同義語・言い換え・表現の多様性を正しく評価可能**: 表層の文字列が異なっていても文脈的意味を捉える。
    - **人間による評価との相関が極めて高い**: 人間の言語判定（自然さ・妥当性・忠実度）と最も高い相関を示す指標の一つ。
    - **語順の柔軟性**: 語順が変わっても対応するトークンペアの類似度が高ければ高得点となる。
- **限界・弱点**:
    - **計算コストとメモリ消費**: 事前学習済みBERTモデルの推論を伴うため、ROUGEに比べて計算時間・リソースを多く消費する。
    - **否定文・反意語の微妙なニュアンス**: 「好き」と「嫌い」、「成功した」と「成功しなかった」のように、文脈埋め込みが近いにもかかわらず意味が180度反転しているケースを完全に見抜けない場合がある。

---

#### 1.5.3 主要な文章生成評価指標の比較まとめ (試験対策)

AWS Certified AI Practitioner (AIF-C01) 試験では、ユースケースや要件に応じて「どの評価指標を選択すべきか」が問われます。

| 評価指標 | 主な対象タスク | 着眼点 / 志向 | 評価の仕組み | メリット | デメリット / 注意点 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **ROUGE**<br />(Recall-Oriented) | **文章要約** | **Recall（再現率）志向**<br />重要情報の網羅性 | 参照文と生成文の **n-gram（単語列）一致度** や最長共通部分系列 (LCS) を計算 | 計算が高速・軽量。<br />結果が明確。 | 同義語や言い換えを評価できない（表層一致のみ）。 |
| **BERTScore** | **文章生成全般**<br />(要約・翻訳・対話) | **意味的類似度**<br />(Semantic) | 事前学習済みBERTの **トークン埋め込みベクトルのコサイン類似度** + 貪欲マッチング | 同義語・言い換えを柔軟に評価。<br />人間の評価と高相関。 | BERT推論が必要で計算負荷が高い。否定の意味反転に注意。 |
| **BLEU**<br />(Bilingual Eval) | **機械翻訳** | **Precision（適合率）志向**<br />生成文の正確性 | 生成文のn-gramが参照訳にどれだけ含まれるか + **短文ペナルティ (Brevity Penalty)** | 翻訳タスクの業界標準。<br />計算が高速。 | 単語一致に依存。Recall（網羅性）は評価しない。 |
| **Perplexity (PPL)**<br />(困惑度) | **言語モデル自体の性能** | **予測の不確実性** | 次の単語を予測する交差エントロピー損失の指数関数 ($e^{\text{Loss}}$) | 生成文の流暢さ・自然さを測定可能。 | **値が低いほど高性能**（逆指標）。タスクの事実性・正確さは測れない。 |

:::tip[試験対策の判断基準: 文章生成の評価指標]
- 「**文章要約の評価**」「**正解文に含まれる重要情報が漏れなく網羅されているか（再現率）**」が出題された場合 👉 **ROUGE**（ROUGE-1, ROUGE-2, ROUGE-L）を選択。
- 「**同義語や表現の言い換えを考慮したい**」「**意味的な類似度（Semantic Similarity）を測定したい**」が出題された場合 👉 **BERTScore** を選択。
- 「**機械翻訳の評価**」「**生成された訳文が正解訳に対して正確か（適合率）**」「**短すぎる文へのペナルティ**」が出題された場合 👉 **BLEU** を選択。
- 「**言語モデルが次の単語をどれだけスムーズに予測できるか（流暢さ）**」「**値が小さいほど良い指標**」が出題された場合 👉 **Perplexity (困惑度)** を選択。
:::

---

#### 1.5.4 AWSにおける基盤モデル評価の実装

AWSでは、これらのアルゴリズム評価をマネージド環境で簡単かつ体系的に実施できるサービスが提供されています。

##### ① Amazon Bedrock Model Evaluation (モデル評価) & RAG 評価ジョブ (Knowledge Base Evaluation)
Amazon Bedrock コンソールまたは API を通じて、複数の基盤モデル（Claude、Titan、Llama等）の出力品質、および **Amazon Bedrock Knowledge Bases を用いた RAG アプリケーションの品質** を同一条件下で比較・定量評価できます。
- **モデル評価（自動評価 / 人間による評価）**:
    - **自動評価 (Automatic Evaluation)**: 事前定義された組み込みデータセット、または Amazon S3 にアップロードした自社のカスタムプロンプトデータセット（JSONL）を使用。選択したタスク（テキスト要約、質問回答、テキスト分類など）に応じて、**ROUGE、BERTScore、F1スコア、精度（Accuracy）** などのアルゴリズム指標が自動算出され、比較レポートが出力されます。
    - **人間による評価 (Human Evaluation)**: 社内の評価チーム、または **Amazon Augmented AI (Amazon A2I)** / AWS専門チームをアサインし、自動指標では測れない「回答の親切さ」「ブランドトーンの遵守」「創造性」などを多段階評価（Likert尺度）やA/Bテスト形式で採点。
- **RAG 評価ジョブ (Amazon Bedrock Knowledge Bases Evaluation)**:
    - RAG アプリケーションの品質を **LLM-as-a-Judge**（評価専用の高性能 LLM を審査員として採点する方式）で自動測定する機能です。Amazon S3 上の **JSON Lines (`.jsonl`)** 形式のプロンプトデータセット（質問と必要に応じて正解参照回答 `referenceResponses`）を入力し、0〜1 の正規化スコアと自然言語の採点理由レポートをコンソールおよび S3 へ出力します。
    - 課題の切り分けに応じて、以下の **2種類の評価モード** を使い分けます：

| 評価モード | 評価対象 | 主な組み込み評価指標 (LLM-as-a-Judge) |
| :--- | :--- | :--- |
| **検索のみ評価**<br />(Retrieve-only) | ナレッジベースが質問に対して適切なチャンクを検索できたか（検索ステップの品質） | ・**Context Relevance（コンテキストの関連性）**: 取得チャンクが質問にどれだけ関連しているか（ノイズの少なさ・適合率志向）<br />・**Context Coverage（コンテキストの網羅性）**: 取得チャンクが正解参照回答に必要な情報をどれだけカバーしているか（再現率志向・Ground Truth 必須） |
| **検索および生成の評価**<br />(Retrieve-and-Generate) | 検索結果をもとに LLM が正確かつ根拠ある回答・引用を生成できたか（エンドツーエンド品質） | ・**Faithfulness（忠実度）**: 生成回答が取得コンテキストに厳密に基づいているか（**ハルシネーション検知**）<br />・**Correctness（正確性）**: 正解参照回答と比較して回答が正確か<br />・**Completeness（網羅性）**: 質問のすべての要素に漏れなく答えているか<br />・**Citation Precision / Coverage（引用の適合率・網羅率）**: 出典引用が正確かつ主張を適切に裏付けているか<br />・その他: **Helpfulness（有用性）**、**Logical Coherence（論理的一貫性）**、**Harmfulness（有害性）**、**Stereotyping** 等 |

:::tip[試験・実務での活用ポイント: RAG 評価ジョブによるボトルネック切り分け]
RAG の回答品質が期待に届かない場合、**Retrieve-only**（`Context Relevance` / `Context Coverage`）と **Retrieve-and-Generate**（`Faithfulness` / `Correctness` / `Citation Precision`）を組み合わせて評価することで、「**検索（チャンキング・ハイブリッド検索・埋め込みモデル）に原因があるのか**」それとも「**LLM の回答生成・プロンプト設計に原因があるのか**」を定量的に切り分けて改善できます。
:::

##### ② Amazon SageMaker Clarify による基盤モデル評価
- 基盤モデルの性能（ROUGE, BLEU, BERTScore等）の測定に加えて、**ハルシネーション（事実に基づいているか）、毒性（Toxicity）、偏見・バイアス（Bias）、頑健性（Robustness）** を多角的に評価する統合レポートを生成可能です。

---

### 1.6 RAG (Knowledge Bases) の設計戦略と Amazon Bedrock 運用・効率化機能

試験では、Amazon Bedrock Knowledge Bases を用いた RAG の検索精度を高めるためのパラメータ設計（チャンキング・ハイブリッド検索）や、本番運用時のスケーラビリティ・ワークフロー機能が問われます。

#### ① RAG における検索方式の使い分け (Semantic vs Keyword vs Hybrid Search)

| 検索方式 | 仕組み | 得意なクエリ / 弱点 |
| :--- | :--- | :--- |
| **セマンティック検索**<br />(ベクトル検索 / Semantic Search) | 質問と文書チャンクを埋め込みベクトル（Embeddings）に変換し、ベクトル空間上の距離（コサイン類似度等）で検索。 | **文脈・概念・言い換えの検索に強い**（例: 「PCが起動しない」で「電源トラブル対処法」がヒット）。<br />一方、製品型番やエラーコード等の厳密な文字列一致は苦手。 |
| **キーワード検索**<br />(全文検索 / Lexical Search: BM25等) | 単語の出現頻度（TF-IDF / BM25）に基づき、文字列表現が一致する文書を検索。 | **製品型番（例: `ERR-4092`）、固有名詞、法令条文番号などの完全一致に強い**。<br />一方、同義語や表現の言い換えには対応できない。 |
| **ハイブリッド検索**<br />(Hybrid Search) | **セマンティック検索とキーワード検索の両方を並列実行**し、スコアを統合（リランキング）して上位チャンクを取得。 | **文脈的な意味理解と固有名詞・型番の厳密一致を両立**できるため、実務および試験における**RAG精度向上のベストプラクティス**（Bedrock Knowledge Bases で標準サポート）。 |

#### ② チャンキング戦略 (Chunking Strategies) とオーバーラップ

ドキュメントをベクトル化する前に適切なサイズに分割する処理を **チャンキング (Chunking)** と呼びます。

- **チャンクサイズのトレードオフ**:
    - **小さすぎるチャンク**: ピンポイントな一文は検索しやすいが、前後の文脈（主語や前提条件）が失われ、LLMが的外れな回答を生成しやすくなる。
    - **大きすぎるチャンク**: 広い文脈を含められるが、無関係なノイズ情報が多く混入して埋め込みベクトルの焦点がぼやけ、検索精度の低下やトークンコスト増大を招く。
- **チャンクオーバーラップ (Chunk Overlap)**:
    - 分割境界で文脈がブツ切りになるのを防ぐため、隣接するチャンク間で **10〜20% 程度の重複領域（オーバーラップ）** を持たせるのが定石です。
- **Amazon Bedrock Knowledge Bases の主なチャンキング方式**:
    - **固定サイズ (Fixed-size chunking)**: 指定したトークン数とオーバーラップ率で機械的に分割（最も標準的）。
    - **階層型 (Hierarchical chunking)**: 検索用の小さな「子チャンク」と、LLMへ渡す広い文脈を持つ「親チャンク」の2階層に分割し、**検索の鋭さと文脈の豊富さを両立**。
    - **セマンティック (Semantic chunking)**: トークン数だけでなく、文章の意味的な変わり目を埋め込み類似度で判定して自然な意味単位で分割。

#### ③ Amazon Bedrock の運用・効率化機能

| 機能名 | 概要と試験対策のポイント |
| :--- | :--- |
| **クロスリージョン推論**<br />(Cross-Region Inference / Inference Profiles) | 推論リクエストを複数のAWSリージョン間で動的に自動ルーティングする機能。計画外のトラフィック急増（バースト）時の**スロットリング（クォータ超過エラー）を回避し、高可用性と耐障害性を向上**（追加のルーティング料金は無料）。 |
| **Prompt Management & Amazon Bedrock Flows**<br />*(旧 Prompt Flows)* | ・**Prompt Management**: システムプロンプトや変数をテンプレート化し、バージョン管理・再利用する機能。<br />・**Amazon Bedrock Flows**: プロンプト、Knowledge Bases、Lambda、Guardrails、条件分岐をGUI上でつなぎ合わせ、**プロンプトチェーン（Prompt Chaining）** を用いた複数ステップの生成AIワークフローをローコードで構築・検証・デプロイする機能。 |
| **モデル蒸留 / バッチ推論**<br />(**Amazon Bedrock Model Distillation** / Batch Inference) | ・**Amazon Bedrock Model Distillation**: 大型の教師モデル（Teacher Model: 例 Claude 3.5 Sonnet / Amazon Nova Pro 等）から、小型・高速な生徒モデル（Student Model: 例 Claude Haiku / Amazon Nova Micro・Lite 等）へ特定ユースケースの知識を自動蒸留する機能。S3 上のプロンプトや推論ログ（Invocation Logs）をもとに教師モデルが高品質な学習データを自動生成・拡張し、生徒モデルをファインチューニングすることで、**教師モデルに近い精度を保ちつつ大幅な低レイテンシ化・推論コスト削減**を実現。<br />・**Batch Inference**: S3上の大量プロンプトを非同期で一括処理し、**オンデマンド比で約50%のコスト削減**を実現。 |

---

### 1.7 基盤モデルの実験・統合開発環境 (Bedrock Playground & SageMaker Unified Studio)

基盤モデルの選定・プロトタイピングから、データ分析・機械学習・生成AIアプリケーションの本番開発までを支援する2つの重要な開発環境を押さえておきましょう。

#### ① Amazon Bedrock Playground（ノーコード実験・比較環境）

**Amazon Bedrock Playground** は、AWSマネジメントコンソール上でコードを一切書かずに基盤モデル（FM）のプロンプト設計、推論パラメータ調整、および複数モデルの応答比較を対話的に行えるサンドボックス環境です。

| 機能・モード | 主な内容と活用シーン |
| :--- | :--- |
| **Chat / Text Playground** | マルチターンのチャット対話や単発テキスト生成をテスト。Claude 3 / 3.5 などのマルチモーダルモデルでは、**画像ファイル（PNG/JPEG等）を添付して視覚理解プロンプトを検証**することも可能。 |
| **Image / Video Playground** | テキストプロンプト（および参照画像）を入力して、画像生成・編集や動画生成モデルの出力を対話的にテスト。 |
| **Compare Mode（比較モード）** | 画面を複数ペイン（最大3モデル等）に分割し、**同一プロンプトを異なる基盤モデル（例: Claude vs Llama vs Titan）へ同時実行**。出力品質・応答速度（レイテンシ）・トークン消費量・パラメータ差を横並びで直感的に比較。 |
| **API リクエスト表示・Guardrails テスト** | Playground 上で調整したシステムプロンプトや推論パラメータ（Temperature, Top-P, Top-K, Max Tokens 等）をそのまま **API リクエスト（JSON / AWS CLI 等）として確認・コピー**可能。さらに **Amazon Bedrock Guardrails** を紐付けて、有害コンテンツ遮断や PII マスキングの動作を本番組み込み前に事前検証できる。 |

:::tip[試験での使い分け: Bedrock Playground vs Bedrock Model Evaluation]
- **Amazon Bedrock Playground**: 開発初期の**少数のプロンプトによる対話的な試行錯誤、パラメータチューニング、Compare Mode での目視による横並び比較・プロトタイピング**に最適。
- **Amazon Bedrock Model Evaluation**: 大量の評価用データセット（JSONL）を用いた**定量的・大規模な自動評価（ROUGE, BERTScore, Accuracy 等）や、社内チーム・Amazon A2I による体系的な人手評価**に最適。
- ※ Playground 自体の利用料は無料ですが、実行した推論に対して通常のオンデマンド課金（入出力トークン数・画像枚数等）が発生します。
:::

#### ② Amazon SageMaker Unified Studio（データ・ML・生成AIの統合開発環境）

**Amazon SageMaker Unified Studio** は、データ分析・BI、機械学習（ML）、および生成AIアプリケーション開発を**単一のWebベース統合開発環境（IDE）**に集約した次世代の Amazon SageMaker 開発環境です。

- **統合されるAWSサービス群**:
    - **生成AI開発**: **Amazon Bedrock** と密接に統合され、基盤モデル（FM）を活用したチャットアプリ、RAG（Knowledge Bases）、AIエージェント、プロンプトフローなどの生成AIアプリケーションを統一UI上で迅速に構築・評価可能。
    - **機械学習 (ML)**: **Amazon SageMaker AI** の機能（Jupyter Notebook、コードエディタ、モデルの学習・ファインチューニング・デプロイ等）を利用可能。
    - **データ分析・レイクハウス**: **Amazon Redshift、Amazon EMR、AWS Glue、Amazon Athena** や Apache Iceberg ベースのオープンレイクハウス（Amazon S3）への SQL クエリ・データ処理・Zero-ETL 連携を同一環境で実行。
    - **組み込みAIアシスタント**: **Amazon Q Developer** が統合されており、自然言語でのSQL作成、ノートブックのコード生成・補完、データ資産の検索を支援。
- **プロジェクトベース協業と統合ガバナンス**:
    - チームメンバー（データエンジニア、データアナリスト、データサイエンティスト、生成AI開発者）が共通の「**プロジェクト**」内でデータ・コード・モデル・生成AIアプリを共有し、ツールの乱立（Tool Sprawl）やデータサイロを解消。
    - **Amazon DataZone** のカタログ・ガバナンス機能を基盤に、データ資産やAIモデルの発見、きめ細かいアクセス制御（IAM / IAM Identity Center連携）、データ＆AIリネージ管理を一貫して適用。
- **従来の Amazon SageMaker Studio との違い**:
    - 従来の **SageMaker Studio** は主に「**機械学習（ML）モデル開発・MLOps**」に特化したIDE。
    - **SageMaker Unified Studio** は、ML に加えて「**データ分析・SQL（Redshift/Glue/EMR/Athena）**」「**生成AIアプリ開発（Amazon Bedrock）**」「**組織横断のデータ＆AIガバナンス（DataZone）**」までを1つの統合環境にまとめた点が最大の特徴です。

---

### 1.8 Amazon Bedrock AgentCore（本番向けAIエージェント実行・運用基盤）

**Amazon Bedrock AgentCore** は、自律型AIエージェントをPoC（概念実証）から**エンタープライズ本番環境へ安全・大規模にデプロイし運用する**ためのフルマネージド型エージェント基盤サービス群です。

従来のマネージドエージェント機能（Amazon Bedrock Agents）とは異なり、**LangGraph、CrewAI、Strands Agents、LlamaIndex などの任意のオープンソースフレームワーク**および**任意の基盤モデル（Bedrock 内外を問わず）**で開発したカスタムエージェントを、必要な機能だけ組み合わせて（モジュラー型で）本番運用できる点が最大の特徴です。

```mermaid
flowchart TD
    AgentCode["カスタムAIエージェント<br>(Strands / LangGraph / CrewAI 等<br>+ 任意の基盤モデル)"] --> Runtime["AgentCore Runtime<br>(セッション分離・サーバーレス実行)"]
    Runtime --> Gateway["AgentCore Gateway<br>(既存API / Lambda を MCP ツール化)"]
    Runtime --> Memory["AgentCore Memory<br>(短期・長期メモリ管理)"]
    Runtime --> Sandbox["Code Interpreter / Browser<br>(隔離サンドボックス実行・Web操作)"]
    
    subgraph GovSec ["セキュリティ・ガバナンス・可観測性"]
        Identity["AgentCore Identity<br>(認証・権限委任)"]
        Policy["AgentCore Policy<br>(Cedar制御・Guardrails連携)"]
        Obs["AgentCore Observability / Evaluations<br>(トレース・監視・品質評価)"]
        Reg["AgentCore Registry<br>(エージェント・MCPカタログ)"]
    end
    
    Runtime -.-> GovSec
    Gateway -.-> GovSec
```

#### AgentCore の主要モジュール一覧

| モジュール名 | 役割と主な特徴 |
| :--- | :--- |
| **AgentCore Runtime** | エージェントやツールをホストする**セッション分離型のサーバーレス実行環境**（マイクロVM等による強固な隔離）。インフラ管理不要で水平スケーリングや長時間セッションに対応。 |
| **AgentCore Gateway** | 既存の社内API（OpenAPI仕様）や AWS Lambda 関数、バックエンドシステムを、**MCP (Model Context Protocol)** 対応のツールとしてエージェントから安全かつ統一的に呼び出せるよう変換・ルーティングする層。 |
| **AgentCore Memory** | マルチターン会話の**短期メモリ**と、セッションをまたいでユーザー嗜好や業務履歴を保持する**長期メモリ**をマネージドで管理。コンテキストウィンドウの圧迫を防止。 |
| **AgentCore Identity** | エージェントがユーザー権限を引き継いで外部SaaS・社内API・AWSリソースへアクセスする際の認証・認可（IAM / OAuth / IdP連携）とユーザーコンテキスト分離を安全に管理。 |
| **AgentCore Policy** | **Cedar** ポリシー言語等によるきめ細かいツールアクセス制御に加え、**Amazon Bedrock Guardrails** と連携してプロンプト攻撃やPII漏洩をリアルタイムに統制。 |
| **Code Interpreter / Browser** | ・**Code Interpreter**: エージェントが動的にコードを生成・実行できる隔離サンドボックス。<br />・**Browser**: エージェントがWebアプリケーションやWebページを安全・高速に操作できるクラウド型マネージドブラウザ実行環境。 |
| **Observability / Evaluations** | エージェントの思考過程・ツール選択・API出力・レイテンシをステップ単位でトレース・可視化する監視基盤（Observability）と、精度・安全性を継続評価する機能（Evaluations）。 |
| **AgentCore Registry** | 社内で再利用可能なエージェント、MCPサーバー、ツールを一元的に登録・検索・承認管理するエンタープライズカタログ。 |

#### Amazon Bedrock Agents vs Amazon Bedrock AgentCore の使い分け

| 比較項目 | Amazon Bedrock Agents | Amazon Bedrock AgentCore |
| :--- | :--- | :--- |
| **主な目的** | Bedrock 上で**手早くマネージドにエージェントを構築・実行**する | 自社開発エージェントを**エンタープライズ本番環境で安全・大規模に運用**する |
| **フレームワーク / モデル** | Bedrock のマネージドオーケストレーションと Bedrock モデルを使用 | **フレームワーク非依存**（Strands, LangGraph, CrewAI 等）＆**モデル非依存** |
| **利用スタイル** | コンソール・API から Knowledge Bases や Lambda を連携させる一体型 | Runtime / Gateway / Memory / Identity / Observability 等を**選択利用するモジュラー型** |
| **適したシナリオ** | 最小限の実装工数で標準的な業務エージェントを素早く立ち上げたい | 独自のエージェントフレームワークを使いつつ、セッション隔離・MCP連携・認証・可観測性を本番要件で満たしたい |

---

### 1.9 Amazon Bedrock Prompt Management & Amazon Bedrock Flows（プロンプト管理とプロンプトチェーン）

生成AIアプリケーションを本番運用する上では、プロンプトをソースコード内にハードコードせず一元管理・最適化できる **Amazon Bedrock Prompt Management** と、複数プロンプトを連鎖実行する **Amazon Bedrock Flows** の組み合わせが極めて重要です。

#### ① Amazon Bedrock Prompt Management（プロンプトのテンプレート化・バージョン管理・最適化）

**Amazon Bedrock Prompt Management** は、本番向けプロンプトの作成、テスト、バリアント比較、バージョン管理、および自動最適化をマネージドに行う機能です。作成したプロンプトは **Converse / InvokeModel API** や **Amazon Bedrock Flows / Agents** から直接参照できます。

```mermaid
flowchart LR
    Author["① テンプレート作成<br>(変数 {{var}} 定義)"] --> Variant["② バリアント比較<br>(最大3案を横並びテスト)"]
    Variant --> Optimize["③ Prompt Optimization<br>(対象FM向けに自動最適化)"]
    Optimize --> Version["④ バージョン保存<br>(不変スナップショット / ARN)"]
    Version --> Deploy["⑤ 本番利用<br>(Converse API / Bedrock Flows / Agents)"]
```

| 主要機能 | 内容とメリット（試験・実務のポイント） |
| :--- | :--- |
| **変数 (Variables)** | プロンプト内に `{{customer_name}}` や `{{ticket_text}}` などのプレースホルダー変数を定義し、実行時に動的な値を注入してテンプレートを再利用できる。 |
| **バリアント (Variants)** | 1つのプロンプト内で**最大3つのバリアント**を作成し、「文面の違い」「基盤モデルの違い（Claude vs Amazon Nova 等）」「推論パラメータ（Temperature / Top-P 等）」を横並びで同時テスト・比較できる。 |
| **バージョン管理 (Versions)** | 検証済みのプロンプトを**不変（イミュータブル）な番号付きバージョン**として保存。アプリ側からはバージョン ARN を指定して呼び出すため、**プロンプトの修正・ロールバックをアプリ本体の再デプロイから分離（疎結合化）**でき、検証環境・本番環境のガバナンスが容易になる。 |
| **プロンプト最適化**<br />(Prompt Optimization) | 選択した基盤モデルの特性や評価指標に合わせて、ベースラインのプロンプトをより明確・高精度な構造へ**自動的に書き換え・チューニング**する機能（既存プロンプトを別モデルへ移行する際の調整にも有効）。 |

#### ② Amazon Bedrock Flows とプロンプトチェーン (Prompt Chaining)

**Amazon Bedrock Flows**（旧称: Prompt Flows）は、複雑な生成AIアプリケーションを**プロンプトチェーン（Prompt Chaining）**によってローコード・サーバーレスで構築、テスト、デプロイできるビジュアルオーケストレーション機能です。

##### プロンプトチェーン (Prompt Chaining) の仕組みとメリット
1つの巨大なプロンプトにすべての指示を詰め込むと、指示の見落としやハルシネーションが起きやすくなります。**プロンプトチェーン**では、タスクを複数の小さなステップに分解し、**前段のプロンプト（FM）の出力を後段のプロンプトや条件分岐の入力として連鎖的に渡す**ことで、以下のメリットを実現します。
- **精度と一貫性の向上**: 各ステップの役割を単一タスク（例: ①意図分類 → ②情報抽出 → ③回答生成 → ④翻訳）に絞ることで、モデルが指示を正確に守りやすくなる。
- **コストとレイテンシの最適化**: 単純な分類ステップには軽量・安価なモデル（Amazon Nova Micro / Claude Haiku 等）、複雑な推論・文章生成ステップには高性能モデル（Amazon Nova Pro / Claude Sonnet 等）と、ノード単位でモデルを使い分けられる。
- **デバッグ・テストの容易さ**: コンソール上でノード単位の中間出力や変数の受け渡しを視覚的に確認・検証できる。

```mermaid
flowchart LR
    In["Input ノード<br>(顧客からの問い合わせ)"] --> P1["Prompt ノード ①<br>(軽量モデルで意図分類)"]
    P1 --> Cond{"Condition ノード<br>(条件分岐)"}
    Cond -->|"技術サポート"| KB["Knowledge Base ノード<br>(製品マニュアル検索)"]
    Cond -->|"請求・契約"| Lambda["Lambda / Inline Code ノード<br>(顧客DB参照・整形)"]
    KB --> P2["Prompt ノード ②<br>(高性能モデルで回答生成<br>+ Guardrails 適用)"]
    Lambda --> P2
    P2 --> Out["Output ノード<br>(最終レスポンス返却)"]
```

##### Amazon Bedrock Flows の主要ノード種別

| ノード種別 | 役割と主な用途 |
| :--- | :--- |
| **Input / Output ノード** | フロー全体の開始点（入力データの受け取り）と終了点（最終出力の返却）。 |
| **Prompt ノード** | プロンプトチェーンの中核。任意の基盤モデルとプロンプトテンプレート（**Prompt Management** のバージョン管理済みテンプレート連携可）を実行し、変数をマッピングして出力を次ノードへ渡す。 |
| **Condition ノード / Loops (DoWhile)** | 前段の出力結果や変数に応じて実行経路を**条件分岐（Condition）**したり、条件を満たすまで処理を**反復実行（Loop）**する制御ノード。 |
| **Knowledge Base ノード** | **Amazon Bedrock Knowledge Bases (RAG)** にクエリを発行し、取得した関連文書チャンクを後続の Prompt ノードへコンテキストとして供給。 |
| **Agent ノード** | フローの一部のステップとして **Amazon Bedrock Agents** を呼び出し、自律的なマルチステップ処理を組み込む。 |
| **Inline Code (Python) / Lambda ノード** | データの前処理・後処理（JSON パース、文字列整形等）を軽量 Python スクリプトで直接実行（Inline Code）、または外部API連携や重い業務ロジックを実行（AWS Lambda）。 |

※ 各ノードには **Amazon Bedrock Guardrails** を組み合わせて有害表現遮断や PII マスキングを適用でき、同期実行だけでなく長時間の非同期実行にも対応しています。

:::tip[試験での使い分け: Amazon Bedrock Flows vs Amazon Bedrock Agents]
- **Amazon Bedrock Flows（プロンプトチェーン）**: 実行ステップ、条件分岐のルール、モデル間のデータ受け渡し順序が事前に決まっている**決定論的・定型的なマルチステップワークフロー**に最適。
- **Amazon Bedrock Agents**: ユーザーの多様な要求に応じて、基盤モデル自身が思考（ReAct）しながらどのツール・APIをどの順番で呼ぶかを**自律的・動的に判断**させたい場合に最適。
:::

---

### 1.10 Amazon Quick（エージェント型AIワークスペース・BI統合プラットフォーム）

**Amazon Quick**（旧称: Amazon Quick Suite、エンタープライズ向け展開に伴い **AWS Quick** とも呼称）は、従来のクラウド BI（ビジネスインテリジェンス）サービスである **Amazon QuickSight** を母体としつつ、生成AI・AIエージェント・社内データ検索・調査レポート作成・業務自動化を単一環境に統合した**フルマネージド型のエージェント型 AI ワークスペース**です。

専門的なプログラミングや SQL クエリ記述を行わなくても、自然言語のチャットや AI エージェントを通じて「データの発見・分析・可視化」から「意思決定・業務アクションの自動実行」までをワンストップで完結できる点が特徴です。

```mermaid
flowchart LR
    subgraph Sources ["社内外データソース"]
        S1["クラウドストレージ / DB<br>(Amazon S3, Redshift 等)"]
        S2["社内文書 / SaaS<br>(SharePoint, Confluence, Slack 等)"]
        S3["外部情報 / Web・業界データ"]
    end

    Sources --> Index["Quick Index<br>(統合ナレッジベース / 権限継承)"]

    subgraph Workspace ["Amazon Quick ワークスペース (自然言語チャット / AIエージェント)"]
        Sight["Quick Sight<br>(BIダッシュボード・データ可視化)"]
        Research["Quick Research<br>(横断調査・引用付きレポート生成)"]
        Flows["Quick Flows<br>(ノーコード定型ワークフロー自動化)"]
        Automate["Quick Automate<br>(複数システム横断の自律エージェント自動化)"]
        Docs["Quick Docs / Sheets / Slides / Apps<br>(AI協働ドキュメント・アプリ作成)"]
    end

    Index --> Workspace
```

#### Amazon Quick の主要コンポーネント一覧

| コンポーネント名 | 役割と主な機能 |
| :--- | :--- |
| **Quick Index** | Amazon S3、SharePoint、OneDrive、Confluence、Google Drive、各種データベース・SaaS などの社内外データソースを接続・自動インデックス化し、AI がアクセス権限（ACL）を考慮して根拠ある応答を行うための**統合ナレッジベース**を構築。 |
| **Quick Sight**<br />*(旧 Amazon QuickSight)* | 従来のクラウド BI 機能を担うコンポーネント。構造化データの対話的なダッシュボード作成・可視化に加え、自然言語の質問からグラフやエグゼクティブサマリーを自動生成。 |
| **Quick Research** | 社内データ（Quick Index）と信頼性の高い外部ニュース・業界データ・Web 情報を横断的に調査し、**出典（引用）付きの構造化された詳細な調査レポート**を自動作成。 |
| **Quick Flows** | 定型的な業務タスクや定期的な調査レポートの作成・配信などの反復作業を、**ノーコード**で簡単に自動化・スケジュール実行できるワークフロー機能。 |
| **Quick Automate** | AI エージェントを活用し、複数のアプリケーションやシステムにまたがる**複雑なマルチステップのビジネスプロセス**（承認フローや業務システム連携など）を構築・自動化する高度な自動化機能。 |
| **Quick Docs / Sheets / Slides / Apps** | AI エージェントと人間がリアルタイムに共同編集できる文書・表計算・プレゼンテーション作成機能や、自然言語での対話を通じてインタラクティブな Web アプリを構築できる機能。 |

#### 関連する AWS 生成AIサービスとの使い分け

| 比較項目 | Amazon Quick | Amazon Q Business /<br />Amazon Q in QuickSight | Amazon Bedrock /<br />Bedrock Agents・AgentCore |
| :--- | :--- | :--- | :--- |
| **主な位置づけ** | BI・社内検索・調査・業務自動化を統合した**オールインワン AI ワークスペース** | 社内文書 Q&A アシスタント（Q Business）や QuickSight 内 BI 生成AI機能 | 自社独自の生成AIアプリ・カスタムエージェントを構築する **API / 開発基盤** |
| **対象ユーザー** | ビジネスユーザー、データアナリスト、業務部門全般（ノーコード中心） | 業務部門の一般社員、BI ユーザー | アプリケーション開発者、ML / AI エンジニア |
| **強み・選定ケース** | 構造化データの BI 分析から非構造化データの調査、複数システム間の業務自動化までを**1つのワークスペースで即座に導入**したい | 既存の社内ナレッジ検索アシスタントや QuickSight 上の自然言語 BI 分析をピンポイントに利用したい（※Quick との連携も可能） | 任意の基盤モデル・プロンプト・独自フレームワークを使い、**自社アプリへ柔軟に組み込み・カスタマイズ**したい |

:::tip[試験対策のポイント: Amazon Quick の押さえ方]
- **AIF-C01（Foundational レベル）**では、細かな画面操作よりも「**どのようなビジネス課題・ユースケースで Amazon Quick を選ぶか**」というサービスの位置づけと他サービスとの使い分けが重要です。
- 「コードを書かずに、社内データ検索・BI 可視化・調査レポート作成・エージェントによる業務ワークフロー自動化を一体的に行いたい」👉 **Amazon Quick**
- 「エンタープライズ向けのセキュリティ・プライバシー（アクセス権限の継承、入力データのモデル再学習への非利用など）を維持しながら、組織内のデータサイロを解消して迅速な意思決定を支援する」という文脈で押さえておきましょう。
- ※ AWS 公式のブランド展開により、資料やコンソール上で **Amazon Quick** / **AWS Quick**（旧称: Amazon Quick Suite、BI 部分は **Quick Sight** / 旧 Amazon QuickSight）と表記される場合がありますが、同一の統合 AI ワークスペースを指します。
:::

---

### 1.11 Kiro（仕様駆動のエージェント型AI開発環境 / Agentic IDE）

**Kiro**（AWS が提供するエージェント型 AI 開発プラットフォーム。一般に「Kiro」または「AWS Kiro」と呼称）は、**Amazon Bedrock** の基盤モデルをバックエンドに活用し、**仕様駆動開発（Spec-Driven Development）**によってプロトタイプから本番品質（Production-ready）のソフトウェア開発までを一貫支援する**エージェント型 AI 開発環境（Agentic IDE / CLI / Web）**です。

プロンプトから場当たり的にコードを生成する「Vibe Coding（雰囲気でのコーディング）」では、要件の曖昧化や設計意図の不透明化・保守性低下が課題になります。Kiro はコードを書き始める前に AI エージェントと対話して構造化された仕様書（**Specs**）を作成・合意し、仕様を羅針盤として実装・テスト・自動化を進める点が最大の特徴です。

```mermaid
flowchart LR
    Prompt["自然言語のプロンプト<br>(アイデア・機能要望)"] --> Req["① Requirements<br>(要件定義・受入基準)"]
    Req --> Design["② Design<br>(アーキテクチャ・データ設計)"]
    Design --> Tasks["③ Tasks<br>(実装タスク分解)"]
    Tasks --> Impl["④ エージェント実装 & 検証<br>(コード生成 / プロパティベーステスト)"]

    Steering["Steering Files<br>(規約・方針・技術スタック)"] -.-> Design
    MCP["MCP (Model Context Protocol)<br>(外部ツール・ドキュメント連携)"] -.-> Impl
    Impl --> Hooks["Agent Hooks<br>(ファイル保存等を契機に<br>テスト・ドキュメント自動更新)"]
```

#### Kiro の主要機能コンポーネント

| 機能名 | 役割と主な特徴 |
| :--- | :--- |
| **Specs（仕様駆動開発 / Spec-Driven Development）** | 機能追加（Feature Specs）やバグ修正（Bugfix Specs）の際に、**Requirements（要件定義）→ Design（設計）→ Tasks（タスク分解）**の3段階で構造化された仕様書を AI と対話作成。仕様に沿った実装とテスト（プロパティベーステスト等による検証）を徹底し、保守性の高い本番コードを実現。 |
| **Agent Hooks（エージェントフック）** | ファイルの保存・作成・削除などの開発イベントをトリガーに、ユニットテストの自動生成、ドキュメント更新、コード品質チェックなどの定型タスクを AI エージェントがバックグラウンドで自動実行。 |
| **Steering Files & Context（ステアリングファイル）** | プロジェクト固有のコーディング規約、アーキテクチャ方針、利用技術スタックを定義したルールファイルを配置し、AI エージェントの振る舞いや生成コードの品質を一貫して制御。 |
| **MCP（Model Context Protocol）連携** | 外部 API、データベース、社内ドキュメント、AWS リソースなどの外部コンテキストやツールを標準プロトコル（MCP）経由で統合し、エージェントの参照・操作範囲を拡張。 |

#### 提供形態と Amazon Q Developer との使い分け

- **提供形態**: **Kiro IDE**（Visual Studio Code / Code OSS ベースで既存の VS Code 拡張機能・設定をインポート可能）、**Kiro CLI**（ターミナル上でエージェントと対話・自動化する CLI ツール。従来の Amazon Q Developer CLI 機能が統合・発展）、**Kiro Web**（ブラウザベースのクラウド環境）の3形態で提供されています。

| 比較項目 | Kiro | Amazon Q Developer | Amazon Bedrock / AgentCore |
| :--- | :--- | :--- | :--- |
| **主な位置づけ** | 仕様書（Specs）とフック自動化を軸にした**エージェント型 AI 統合開発環境（IDE / CLI / Web）** | 既存 IDE や AWS コンソールに組み込む**生成AIコーディング・クラウド支援アシスタント** | 自社独自の生成AIアプリ・業務エージェントを構築する **API / 実行基盤** |
| **主な得意領域** | 要件定義・設計・タスク分解・実装・イベント駆動の自動テストまで、**構造化された本番開発フロー全体**をエージェントと推進 | 既存 IDE 内でのリアルタイムなコード補完、バグ修正、脆弱性スキャン、コード解説、Java バージョンアップグレード等の支援 | エンドユーザー向けチャットボット、RAG、業務自動化エージェントなどのアプリケーション開発 |

:::tip[試験対策のポイント: Kiro の押さえ方]
- 「単なるコード補完や Vibe Coding ではなく、**要件定義・設計・タスク分解という仕様駆動開発（Spec-Driven Development）**や**イベント駆動の Agent Hooks** によって、プロトタイプから本番品質のソフトウェア開発を AI エージェントで推進する AWS の開発環境」👉 **Kiro**
- 既存の IDE（VS Code や IntelliJ 等）や AWS コンソール上でコード補完・脆弱性スキャン・コード変換（例: Java アップグレード）を支援するアシスタント 👉 **Amazon Q Developer**（※なお CLI 機能などは Kiro ブランドへの統合が進んでいます）。
:::

---

### 1.12 Strands Agents（モデル駆動型オープンソース AI エージェント SDK）

**Strands Agents**（ストランズ・エージェント）は、AWS が開発・公開した**オープンソースの AI エージェント構築 SDK** です。  
従来の複雑なワークフローやステートマシン（状態遷移グラフ）を人間がコードで細かく定義するアプローチとは異なり、基盤モデル（LLM）自身の高度な推論・計画・ツール呼び出し能力を中核に据える**「モデル駆動型（Model-Driven）」**の設計を採用しています。

開発者は **「Model（基盤モデル）」「Tools（ツール群）」「Prompt（指示）」** の3要素を定義するだけで、数行のコードから本番レベルの自律型 AI エージェントを素早く構築・実行できます。

```mermaid
flowchart LR
    subgraph Elements ["Strands Agents の3要素 (Model-Driven)"]
        Model["Model<br>(Amazon Bedrock / Anthropic /<br>OpenAI / Ollama / LiteLLM 等)"]
        Tools["Tools<br>(@tool 関数 / 組み込みツール /<br>MCP サーバー連携)"]
        Prompt["Prompt<br>(システムプロンプト・タスク指示)"]
    end

    Elements --> Loop["エージェンティックループ<br>(推論 → ツール選択・実行 → 結果評価 → 回答)"]
    Loop --> Multi["マルチエージェント連携<br>(Swarm / Graph / Workflow)"]
    Loop --> Deploy["柔軟なデプロイ先<br>(Amazon Bedrock AgentCore /<br>AWS Lambda / ECS / ローカル等)"]
```

#### Strands Agents の主な特徴

| 特徴 | 内容とメリット |
| :--- | :--- |
| **モデル駆動型（Model-Driven）設計** | 分岐やフローを手動で細かく組む代わりに、LLM の推論・計画・ツール呼び出し・リフレクション能力に任せて自律的にタスクを遂行。コード量を大幅に削減。 |
| **モデル非依存（Model Agnostic）** | デフォルトの **Amazon Bedrock** に加え、Anthropic、OpenAI、Meta Llama、Ollama、LiteLLM 経由など多様なプロバイダのモデルを自由に切り替え可能。 |
| **容易なツール定義と MCP ネイティブ対応** | Python の `@tool` デコレータ等で任意の関数を即座にエージェント用ツール化できるほか、20種類以上の組み込みツールや標準規格 **MCP（Model Context Protocol）** をネイティブサポート。 |
| **マルチエージェント連携・可観測性** | **Swarm / Graph / Workflow** といったマルチエージェント協調パターンをビルトインで提供。さらに **OpenTelemetry** 対応のトレース・メトリクスにより本番運用時の可観測性も確保。 |
| **マルチ言語・柔軟な実行環境** | Python / TypeScript 等に対応したライブラリとして動作し、ローカル開発や既存アプリ組み込みから、**Amazon Bedrock AgentCore**・AWS Lambda・Amazon ECS/EKS 等の本番環境までシームレスにデプロイ可能。 |

<details>
<summary>参考: Strands Agents (Python) の最小実装イメージ</summary>

```python
from strands import Agent, tool

# 1. @tool デコレータで通常の Python 関数をエージェント用ツールに変換
@tool
def calculate_discount(price: float, rate: float) -> float:
    """商品の割引後価格を計算する。"""
    return round(price * (1 - rate), 2)

# 2. Model（デフォルトは Amazon Bedrock）+ Tools + Prompt の3要素でエージェントを初期化
agent = Agent(
    system_prompt="あなたはECサイトの価格計算アシスタントです。",
    tools=[calculate_discount],
)

# 3. 自然言語でタスクを依頼（エージェントが自律的にツールを呼び出して回答）
response = agent("12,000円の商品に15%割引を適用した価格を教えてください。")
print(response)
```

</details>

#### Strands Agents・Bedrock Agents・Bedrock AgentCore の役割の違い

| 比較項目 | Strands Agents | Amazon Bedrock Agents | Amazon Bedrock AgentCore |
| :--- | :--- | :--- | :--- |
| **種別・役割** | エージェントを**コードで構築する**ためのオープンソース **SDK** | Bedrock 上でエージェントを**構築〜実行まで一括管理**するマネージドサービス | 任意フレームワークで作ったエージェントを**本番運用・ホスト**するマネージド基盤 |
| **関係性・組み合わせ** | **Strands Agents** でエージェントを開発し、本番実行基盤として **Amazon Bedrock AgentCore** にデプロイする組み合わせが王道パターン | 最小限のコードで標準的な業務エージェントを素早く構築したい場合に単体利用 | Strands Agents / LangGraph / CrewAI 等で開発したエージェントに、Runtime・Gateway (MCP)・Memory・Identity・Observability を提供 |

:::tip[試験対策のポイント: Strands Agents の押さえ方]
- 「複雑な状態遷移を手動コーディングせず、**Model・Tools・Prompt の3要素**による**モデル駆動型（Model-Driven）**で AI エージェントを構築する AWS のオープンソース SDK」👉 **Strands Agents**
- **SDK（作る）= Strands Agents**、**本番実行・運用基盤（動かす・守る）= Amazon Bedrock AgentCore** という役割分担（組み合わせ利用）を押さえておくと、エージェント関連のアーキテクチャ問題が整理しやすくなります。
:::

---

## 2. AWSサービス利用時の課金目安（コストガイド）

第3分野を検証する際、**最も注意すべきコストの落とし穴**があります。

| サービス / 機能 | 課金体系 | 本ハンズオン実施時の概算費用 |
| :--- | :--- | :--- |
| **Amazon Titan Text Embeddings V2** | \$0.00002 / 1,000 トークン (テキスト埋め込み) | **\$0.0001 未満 (数銭)** |
| **Anthropic Claude 3 Haiku / Titan Text** | 入力/出力トークン従量課金 | **約 \$0.001 〜 \$0.003 (約0.2〜0.5円)** |
| **Amazon OpenSearch Serverless (AOSS)**<br/>*(Knowledge Bases のデフォルトストレージ)* | 1 OCU (Compute Unit) あたり **\$0.24 / 時間**<br/>(最小構成で検索2 OCU + 登録2 OCU = 計4 OCU) | **約 \$0.96 / 時間 (約140円/時)**<br/>⚠️ **1日放置で約3,500円、1ヶ月放置で約10万円超！** |

:::danger[超重要: OpenSearch Serverless の放置課金リスク]
- Amazon Bedrock コンソールで「Knowledge Bases」をクイック作成すると、背後で **Amazon OpenSearch Serverless コレクション** が自動プロビジョニングされます。
- AOSSは最低4 OCUが割り当てられるため、**何もリクエストしていなくても 1時間あたり約150円、1日で数千円の固定費が発生し続けます**。
- **学習目的で Knowledge Bases をコンソールで作成した場合は、検証終了後すぐに「ナレッジベース」と「OpenSearch Serverless コレクション」を必ず削除してください。**
- 本資料では、放置課金の心配が一切ない「**Bedrock 埋め込みモデル API (Titan Embeddings) を使ったテキストベクトル化**」および「**Playground での Few-shot / CoT プロンプト検証**」を安全な標準ハンズオンとして提供します。
:::

---

## 3. ハンズオン実践: AWSマネジメントコンソール操作手順

マネジメントコンソール上で、試験頻出の「Few-shot Prompting」および「Chain-of-Thought (CoT)」を実践し、Zero-shotとの回答精度の違いを検証します。

### 【準備】
1. リージョンを **[バージニア北部 (us-east-1)]** に設定します。
2. Bedrock コンソールの **Playgrounds > Chat** を開き、モデルに **Anthropic Claude 3 Haiku** または **Amazon Titan Text Express** を選択します。
3. パラメータの Temperature を `0.0` または `0.2` に設定します。

---

### 【操作手順 1】Few-shot Prompting の検証
モデルに出力フォーマットを厳密に守らせるための例示テクニックです。

- **プロンプト入力**:
    ```text
    顧客レビューから製品名、評価（ポジティブ/ネガティブ）、要約を抽出してください。以下の形式に従ってください。

    例1:
    レビュー: "このワイヤレスイヤホンはノイズキャンセリングが素晴らしく、音質もクリアで感動しました。"
    製品名: ワイヤレスイヤホン
    評価: ポジティブ
    要約: 音質とノイズキャンセリングが高評価

    例2:
    レビュー: "スマートウォッチの画面は見やすいが、初期設定アプリが何度もクラッシュして困った。"
    製品名: スマートウォッチ
    評価: ネガティブ
    要約: アプリの不具合により初期設定でトラブル

    レビュー: "新しいノートPCのキーボード打鍵感がとても快適で、タイピング作業の疲労が減りました。"
    ```
- **[Run]** を実行します。
- **検証**: 例示（例1・例2）の形式（キー項目名や粒度）と完全に一致したフォーマットで最後のレビューが分析・出力されることを確認します。

---

### 【操作手順 2】Chain-of-Thought (CoT: 思考の連鎖) の検証
複雑な計算や論理ステップを含む問題で、思考プロセスを出力させるテクニックです。

- **プロンプト入力**:
    ```text
    倉庫にリンゴが20個あります。午前中に全体の25%を出荷しました。
    午後に新しく15個のリンゴが入荷し、夕方に8個を販売しました。
    現在、倉庫には何個のリンゴが残っていますか？
    ステップバイステップで論理的に計算過程を説明しながら回答してください。
    ```
- **[Run]** を実行します。
- **検証**: いきなり結論（数字）を出すのではなく、「1. 午前の出荷: 20 × 0.25 = 5個 (残り15個)」「2. 午後の入荷: 15 + 15 = 30個」「3. 夕方の販売: 30 - 8 = 22個」と中間推論を経由して正確な結果（22個）を導き出すことを確認します。

---

## 4. ハンズオン実践: AWS CLI 操作手順

RAG（検索拡張生成）のコア技術である「**テキストの埋め込みベクトル（Embedding）変換**」を AWS CLI で体験します。  
`amazon.titan-embed-text-v2:0` を呼び出し、テキストを高次元ベクトル数値列へ変換します。

### 【準備】入力ペイロードの作成
```bash
cat << 'EOF' > embed_input.json
{
  "inputText": "AWS Bedrock Knowledge Bases を利用すると、社内ドキュメントに基づいたRAGシステムを迅速に構築できます。",
  "dimensions": 512,
  "normalize": true
}
EOF
```

### 【コマンド実行】埋め込み API の呼び出し
```bash
aws bedrock-runtime invoke-model \
    --region us-east-1 \
    --model-id amazon.titan-embed-text-v2:0 \
    --body file://embed_input.json \
    --content-type application/json \
    --accept application/json \
    embed_output.json
```

### 【レスポンス検証】
出力ファイルの内容を確認します。

```bash
# 生成されたJSONのキーとベクトル配列の長さを確認
python3 -c "import json; data=json.load(open('embed_output.json')); print('Vector dimensions:', len(data['embedding'])); print('Sample vector (first 5):', data['embedding'][:5])"
```

出力結果例:
```text
Vector dimensions: 512
Sample vector (first 5): [0.03125, -0.0546875, 0.08984375, -0.01234, 0.04567]
```

- テキストの意味的特徴が 512 個の実数値（ベクトル）に変換されました。
- RAG では、ユーザーの質問も同様にベクトル化し、ベクトルデータベース内でコサイン類似度等の計算を行って関連文書を特定します。

---

## 5. 片付け（クリーンアップ手順）

1. **Bedrock API (オンデマンド推論・埋め込み)**:
    - 呼び出しごとの完全従量課金のため、明示的な停止・削除操作は不要です。
2. **作成したローカルファイルの削除**:
    ```bash
    rm -f embed_input.json embed_output.json
    ```
3. **⚠️ もしコンソールで Knowledge Bases や OpenSearch Serverless を作成した場合**:
    - **Amazon Bedrock コンソール** > **Knowledge bases** を開き、作成したナレッジベースを選択して **[Delete]**。
    - **Amazon OpenSearch Service コンソール** > 左メニュー **[Serverless]** > **[Collections]** を開き、自動作成されたコレクションを選択して **[Delete]**。
    - これを行わないと **1時間あたり約150円（月数万〜10万円）の固定費** が請求され続けますので必ず確認してください。

---

## 6. 試験対策の重要ポイントまとめ

:::tip[試験頻出ポイント: モデル適応とプロンプト技法・モデル評価指標の使い分け]
- **モデル適応アプローチの選択**:
    - 問題文に「最新情報」「社内独自文書」「回答の根拠を提示」「ハルシネーションの低減」が含まれる場合 👉 **RAG (Amazon Bedrock Knowledge Bases)**
    - 問題文に「ラベルなしデータ」「非構造化テキスト」「医療・金融・法律等のドメイン固有の知識・専門用語の獲得」が含まれる場合 👉 **継続的な事前トレーニング (Continued Pre-training)**
    - 問題文に「ラベル付きデータセット (Prompt-Response)」「特定タスクの精度向上」「出力形式（JSON等）や文体の統一」が含まれる場合 👉 **Fine-tuning (ファインチューニング)**
    - 問題文に「モデレーター・人間の評価者による複数回答のランク付け（選好評価）」「安全性・有用性・人間の意図へのアライメント」が含まれる場合 👉 **RLHF (Amazon SageMaker + SageMaker Ground Truth / Ground Truth Plus)**
    - 問題文に「最小限のコストと最短の開発期間でモデルの振る舞いを改善したい」が含まれる場合 👉 **Prompt Engineering (Few-shot, CoT 等)**
- **プロンプトエンジニアリング技法の選択**:
    - 事前例示を与えず、タスクの指示文のみで回答させる 👉 **Zero-shot Prompting**
    - 数件の入出力例を示し、出力形式（JSON構造等）やスタイルを固定する 👉 **Few-shot Prompting (In-Context Learning)**
    - 算術計算や多段階の論理推論で推論ステップを出力させて正解率を高める 👉 **Chain-of-Thought (CoT)**
    - 例示なしで「ステップバイステップで論理的に考えてください」と促す 👉 **Zero-shot CoT**
    - 「あなたはAWS認定ソリューションアーキテクトです」と役割を指定してトーンを安定させる 👉 **Role / Persona Prompting**
    - **Amazon Nova 構造化プロンプト**: `System / User / Assistant` のロール分離に加え、**文脈 (Context)・タスク/指示 (Instructions)・制約条件・例示 (Examples)・入力データ (Input Data)・出力形式 (Output Format)** の複数構成要素を XML タグや `##Instructions##` 等の区切り文字で分割記述する（マルチモーダル時はメディアを先頭、テキスト指示を最後に配置）。
    - **Amazon Bedrock Prompt Management**: `{{変数}}` によるテンプレート化、最大3つのバリアント横並び比較、不変バージョン管理（ARN参照によるアプリとの疎結合化）、および対象モデル向けの自動最適化（Prompt Optimization）を提供。
    - **プロンプトチェーン (Prompt Chaining) / Amazon Bedrock Flows**: 複雑なタスクを複数ステップに分割し、前段のFM出力を後段のプロンプト・条件分岐・Knowledge Bases へ連鎖的に渡す**決定論的ワークフロー**をビジュアル構築する（自律的に手順を判断させる場合は `Bedrock Agents`）。
- **文章生成の評価指標の使い分け**:
    - **ROUGE**: **文章要約**の評価。参照要約の重要単語がどれだけカバーされたか（**Recall志向**）。ROUGE-1（単語）、ROUGE-2（2-gram）、ROUGE-L（最長共通部分系列・語順考慮）。
    - **BERTScore**: **意味的類似度 (Semantic Similarity)** の評価。事前学習BERTのトークン埋め込みベクトルのコサイン類似度と貪欲マッチングを使用。**同義語や言い換え**を正しく評価可能。
    - **BLEU**: **機械翻訳**の評価。生成文の単語列が参照訳にどれだけ正確に含まれるか（**Precision志向**）＋ 短文ペナルティ。
    - **Amazon Bedrock Model Evaluation / RAG 評価ジョブ**: モデル単体の自動評価（ROUGE/BERTScore等）や人間評価（社内チーム/Amazon A2I）に加え、**Amazon Bedrock Knowledge Bases の RAG 評価ジョブ**では **LLM-as-a-Judge** により **Retrieve-only**（Context Relevance / Context Coverage）と **Retrieve-and-Generate**（Faithfulness / Correctness / Completeness / Citation Precision・Coverage 等）を定量評価し、検索と生成のボトルネックを切り分け可能。
- **実験・開発環境の使い分け**:
    - コーディングなしでコンソール上からプロンプトやパラメータ（Temperature等）を試行し、Compare Mode で複数モデルの出力を横並び比較・プロトタイピングしたい 👉 **Amazon Bedrock Playground**
    - データ分析（Redshift/Glue/EMR/Athena）、ML（SageMaker AI）、生成AIアプリ開発（Bedrock）を単一のガバナンス・プロジェクト環境で部門横断的に協業開発したい 👉 **Amazon SageMaker Unified Studio**
- **業界特化型・マネージド生成AIサービスの活用**:
    - 医師と患者の診察会話（音声）から、文字起こしと**生成AIによる構造化された臨床ノート（根拠となる元発話へのトレーサビリティ付き）**を HIPAA 適格に自動作成したい 👉 **AWS HealthScribe**（※その他の医療特化型AIサービスとの使い分けは [第1分野: 医療・ヘルスケア特化型 AWS AI/ML サービス](../domain1-ai-ml-fundamentals/index.md#19-医療ヘルスケア特化型-aws-aiml-サービス-aws-for-health) および [第3分野用語集](../../glossary/domain3-foundation-models.md) を参照）
    - 開発なしで、社内データ検索（Quick Index）・BI可視化（Quick Sight）・引用付き調査レポート作成（Quick Research）・業務ワークフロー自動化（Quick Flows / Quick Automate）を一体化した AI ワークスペースを導入したい 👉 **Amazon Quick**（旧称: Amazon Quick Suite / 現 AWS Quick）
    - 要件定義・設計・タスク分解の**仕様駆動開発（Spec-Driven Development）**やイベント駆動の **Agent Hooks** を活用し、AI エージェントと本番品質のソフトウェア開発を推進したい 👉 **Kiro**（IDE / CLI / Web）
    - 複雑なフローを手動定義せず、**Model・Tools・Prompt** の3要素による**モデル駆動型（Model-Driven）**でモデル非依存・MCP対応の AI エージェントをコード構築したい 👉 **Strands Agents**（オープンソース SDK。本番運用は **Amazon Bedrock AgentCore** と組み合わせ可能）
:::

:::warning[引っかけポイント]
- **Fine-tuning vs 継続的な事前トレーニングのデータ要件の違い**:
    - 「入出力ペア（ラベル付きデータ）を作る時間・コストがないが、大量の社内ドキュメントでモデルに専門知識を学ばせたい」場合の正解は **継続的な事前トレーニング (Continued Pre-training)** です。Fine-tuning には必ずラベル付き（Prompt-Response）データが必要となります。
- **Fine-tuning ではハルシネーションを根本的に防ぐことはできない**:
    - Fine-tuning はモデルに新しい知識を注入する目的よりも、タスク適応やトーンの固定に向いています。最新の事実や正確なナレッジの参照には RAG が適しています。
- **Bedrock Agents vs Knowledge Bases vs AgentCore**:
    - 単なる文書検索・質問回答は `Knowledge Bases`。
    - ユーザーの意図を汲み取って複数ステップのAPIを実行したりタスクを完遂（注文処理、メール送信等）するマネージド一体型エージェントは `Bedrock Agents`。
    - LangGraph や Strands 等の任意のフレームワーク・任意モデルで構築したエージェントを、セッション分離（Runtime）・MCPツール統合（Gateway）・長期メモリ（Memory）・認証（Identity）・可観測性（Observability）を備えて本番運用する基盤は `Amazon Bedrock AgentCore`。
:::

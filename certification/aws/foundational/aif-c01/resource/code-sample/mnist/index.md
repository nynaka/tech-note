---
title: "MNIST 手書き数字分類ノートブック一覧"
description: "MNIST を題材に NumPy スクラッチ実装から PyTorch CNN・データ水増しまでを段階的に比較したノートブック集"
#sidebar_position: 0
---

MNIST 手書き数字分類ノートブック一覧
===

MNIST（28×28 グレースケールの手書き数字 0〜9）を題材に、最もシンプルな線形モデルから 2 層畳み込み CNN・データ水増しまでを段階的に比較・検証した Jupyter Notebook 集です。

- **`01`〜`04`（NumPy スクラッチ実装）**: フレームワークを使わず **NumPy のみで自力実装** することで、順伝播・誤差逆伝播・`im2col` / `col2im`・プーリングといったディープラーニングによる画像認識の内部動作と、アーキテクチャの進化による性能差を理解するための例です。
- **`05`（PyTorch 実装）**: 実務や実験で使われる **フレームワーク（PyTorch）による一般的な実装例** として、同一の 2 層 CNN 構造に対するデータ水増し（回転・拡大縮小・クロッピング）の効果を検証しています。

---

## 結果サマリー比較

| No. | ノートブック | 実装 | モデル構造 | パラメータ数 | テスト精度 | 誤分類数 / 10,000 |
| :-: | :--- | :---: | :--- | :---: | :---: | :---: |
| 01 | [01_numpy_single_layer_nn.ipynb](./01_numpy_single_layer_nn.nb.md) | NumPy | 1層 NN (`784 → 10`) | 7,850 | 91.98% | 802 枚 |
| 02 | [02_numpy_double_layer_nn.ipynb](./02_numpy_double_layer_nn.nb.md) | NumPy | 2層 MLP (`784 → 128 [ReLU] → 10`) | 101,770 | 98.18% | 182 枚 |
| 03 | [03_numpy_signle_cnn.ipynb](./03_numpy_signle_cnn.nb.md) | NumPy | 1層 CNN (`Conv16 → Pool → 10`) | 23,466 | 98.75% | 125 枚 |
| 04 | [04_numpy_double_cnn.ipynb](./04_numpy_double_cnn.nb.md) | NumPy | 2層 CNN (`Conv16 → Pool → Conv32 → Pool → 10`) | 18,378 | 99.13% | 87 枚 |
| 05 | [05_pytorch_double_cnn_data_argu.ipynb](./05_pytorch_double_cnn_data_argu.nb.md) | PyTorch | 2層 CNN + データ水増し（回転・拡縮・微移動） | 18,378 | **99.43%** | **57 枚** |

---

## 各ノートブックの概要

### 自力実装編（NumPy のみ：`01`〜`04`）

1. **[01_numpy_single_layer_nn.ipynb](./01_numpy_single_layer_nn.nb.md) — 1層ニューラルネットワーク（Softmax 回帰）**
   - MNIST の概要・データセット詳細・サンプル画像（画素値表示含む）からスタート。
   - 隠れ層を持たない 1層 NN を NumPy で実装し、数値微分による勾配チェック・学習・モデル保存・ロード・誤分類解析を実施。
   - **おまけ**: 学習した重み（784 次元）を `28×28` に戻して可視化し、人間が見ても数字のテンプレートとして識別できることを確認。

2. **[02_numpy_double_layer_nn.ipynb](./02_numpy_double_layer_nn.nb.md) — 2層ニューラルネットワーク（MLP）**
   - 隠れ層（128 ユニット + ReLU）を追加し、He 初期化・Momentum SGD・Cosine Annealing を使って NumPy で実装。
   - 1層 NN と比較し、非線形表現の追加によって誤分類数が **802 枚 → 182 枚（77.3% 削減）** になる様子を 2×2 改善マトリクスや誤分類サンプルで詳細解析。

3. **[03_numpy_signle_cnn.ipynb](./03_numpy_signle_cnn.nb.md) — 1層畳み込み CNN**
   - 隠れ層を全結合から畳み込み層 1 層（`Conv2D(1→16, 5×5)` + `ReLU` + `MaxPool2D(2×2)`）へ変更。
   - `sliding_window_view` による `im2col` 行列積で NumPy 上でも高速に動作させ、2層 MLP の **約 1/4 のパラメータ数（23,466）** で精度 **98.75%** を達成。学習した `5×5` フィルタと特徴マップも可視化。

4. **[04_numpy_double_cnn.ipynb](./04_numpy_double_cnn.nb.md) — 2層畳み込み CNN**
   - 畳み込み＋プーリングを 2 段構成（`Conv1(16) → Pool1 → Conv2(32) → Pool2 → Linear(10)`）にし、逆伝播用の `col2im` を含めて NumPy で完全実装。
   - 2回目のプーリングで空間サイズを `4×4` まで圧縮することで、1層 CNN よりさらに少ない **18,378 パラメータ** のまま **99.13%（誤分類 87 枚）** を達成し、4モデル総合比較を実施。

---

### 一般的な実装編（PyTorch：`05`）

5. **[05_pytorch_double_cnn_data_argu.ipynb](./05_pytorch_double_cnn_data_argu.nb.md) — PyTorch 2層 CNN ＋ データ水増しの比較検証**
   - `04` と同一の 2層 CNN 構造を PyTorch (`nn.Module`, `AdamW`, `torchvision.transforms`) で簡潔に実装。
   - **4 つのデータ水増し条件**（水増しなし / 適度な回転・拡縮・微移動 / 回転・拡縮 + パディング付き穏やかなクロップ / 強めのクロッピング）を比較検証。
   - **結果**: 適度な回転・拡大縮小・微移動で **99.43%（誤分類 57 枚）** まで向上した一方、文字の一部が欠ける強めのクロッピングでは **98.85%** へ明確に悪化することを実証。

---

## ディレクトリ構成・実行環境

```text
.
├── requirements.txt                         # 依存パッケージ一覧
├── venv/                                    # Python 仮想環境
└── mnist/
    ├── index.md                             # 本ドキュメント
    ├── 01_numpy_single_layer_nn.ipynb
    ├── 02_numpy_double_layer_nn.ipynb
    ├── 03_numpy_signle_cnn.ipynb
    ├── 04_numpy_double_cnn.ipynb
    ├── 05_pytorch_double_cnn_data_argu.ipynb
    ├── data/                                # MNIST データセットキャッシュ
    └── models/                              # 学習済み保存モデル (.npz / .pt)
```

```bash
source venv/bin/activate
jupyter notebook
```

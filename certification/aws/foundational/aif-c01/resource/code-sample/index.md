---
title: "サンプルコード集"
description: "機械学習・ディープラーニング・強化学習の基礎から実践までをまとめた Jupyter Notebook サンプル集"
#sidebar_position: 0
---

機械学習・ディープラーニング・強化学習 サンプルコード集
===

教師あり学習（画像分類・テーブル分類・時系列予測）、教師なし学習（クラスタリング）、強化学習の基礎から実践までを題材別にまとめた Jupyter Notebook 集です。

---

## サンプル一覧

| カテゴリ | ディレクトリ | 題材 / データセット | 内容・主なアルゴリズム |
| :--- | :--- | :--- | :--- |
| **画像分類（深層学習）** | [`mnist/`](./mnist/index.md) | MNIST（手書き数字 0〜9） | NumPy スクラッチ実装（1層 NN → 2層 MLP → 1層 CNN → 2層 CNN）と PyTorch 2層 CNN＋データ水増し |
| **テーブル分類（実務改善）** | [`telco/`](./telco/index.md) | Telco Customer Churn（顧客解約予測） | ロジスティック回帰ベースライン → 特徴量エンジニアリング・閾値最適化 → RF / XGBoost / LightGBM / CatBoost 比較 → Optuna 最適化 |
| **教師なし学習（クラスタリング）** | `k-means/` | Iris（アヤメ・`scikit-learn` 内蔵） | 標準化・エルボー法・シルエット分析・PCA 2次元可視化・決定境界（ボロノイ領域） |
| **時系列予測（深層学習）** | `time-series/` | Daily Minimum Temperatures in Melbourne（10 年間の日別最低気温） | PyTorch による **RNN / LSTM / GRU** の同一条件比較（Naive ベースライン比較・残差解析） |
| **強化学習** | `reinforcement-learning/` | CliffWalking（4×12 グリッド）・CartPole（倒立振子） | テーブル型（**Q-Learning / SARSA**）と深層強化学習（**DQN / REINFORCE**） |

---

## 各ディレクトリの詳細

### 1. `mnist/` — 画像分類（詳細: [mnist/index.md](./mnist/index.md)）

- [01_numpy_single_layer_nn.ipynb](./mnist/01_numpy_single_layer_nn.nb.md): NumPy による 1 層 NN（Softmax 回帰）
- [02_numpy_double_layer_nn.ipynb](./mnist/02_numpy_double_layer_nn.nb.md): NumPy による 2 層 MLP（ReLU・He 初期化・Momentum SGD）
- [03_numpy_signle_cnn.ipynb](./mnist/03_numpy_signle_cnn.nb.md): NumPy による 1 層 CNN（`im2col` 行列積）
- [04_numpy_double_cnn.ipynb](./mnist/04_numpy_double_cnn.nb.md): NumPy による 2 層 CNN（`col2im` 含む完全実装）
- [05_pytorch_double_cnn_data_argu.ipynb](./mnist/05_pytorch_double_cnn_data_argu.nb.md): PyTorch 2 層 CNN とデータ水増し条件の比較

### 2. `telco/` — テーブル二値分類・顧客解約予測（詳細: [telco/index.md](./telco/index.md)）

- [01_logistic_regression.ipynb](./telco/01_logistic_regression.nb.md): EDA・前処理パイプライン・ロジスティック回帰ベースライン（※初回実行時に CSV を自動ダウンロード）
- [02_logistic_regression.ipynb](./telco/02_logistic_regression.nb.md): 特徴量エンジニアリング・L1 正則化・コスト基準の閾値最適化・不均衡対策比較
- [03_boost_model.ipynb](./telco/03_boost_model.nb.md): Random Forest / XGBoost / LightGBM / CatBoost 比較・TreeSHAP・アンサンブル
- [04_boost_optuna.ipynb](./telco/04_boost_optuna.nb.md): Optuna によるハイパーパラメータ＆ブレンド重み最適化

### 3. `k-means/` — クラスタリング

- [sample.ipynb](./k-means/sample.nb.md): Iris データセットを用いた k-means の基本手順（標準化、エルボー法・シルエットスコアによる $K$ 選定、PCA 比較可視化、決定境界の描画、クラスタ解釈）

### 4. `time-series/` — 時系列ディープラーニング

過去 30 日間の最低気温から翌日の最低気温を予測する単変量時系列回帰を、同一データ・同一分割・同一ハイパーパラメータで比較します（初回実行時に CSV を自動ダウンロード）。

- [rnn-sample.ipynb](./time-series/rnn-sample.nb.md): PyTorch `nn.RNN`（Simple RNN）
- [lstm-sample.ipynb](./time-series/lstm-sample.nb.md): PyTorch `nn.LSTM`（セル状態＋3 ゲート）
- [gru-sample.ipynb](./time-series/gru-sample.nb.md): PyTorch `nn.GRU`（2 ゲート・軽量構造）

### 5. `reinforcement-learning/` — 基礎的な強化学習

外部 RL ライブラリ不要（純 Python / NumPy + PyTorch）で定番環境と 4 アルゴリズムを実装しています。

- [01_q_learning.ipynb](./reinforcement-learning/01_q_learning.nb.md): **Q-Learning**（Off-policy TD 制御・CliffWalking で崖際の最短経路を学習）
- [02_sarsa.ipynb](./reinforcement-learning/02_sarsa.nb.md): **SARSA**（On-policy TD 制御・CliffWalking で崖を避けた安全経路を学習）
- [03_dqn.ipynb](./reinforcement-learning/03_dqn.nb.md): **DQN**（価値ベース深層強化学習・Replay Buffer + Target Network で CartPole を攻略）
- [04_reinforce.ipynb](./reinforcement-learning/04_reinforce.nb.md): **REINFORCE**（方策勾配法・モンテカルロ方策勾配で CartPole を攻略）

---

## ディレクトリ構成

```text
.
├── index.md                      # 本ドキュメント
├── requirements.txt              # 依存パッケージ一覧
├── k-means/                      # k-means クラスタリング
├── mnist/                        # MNIST 画像分類（NumPy / PyTorch）
├── reinforcement-learning/       # 強化学習（Q-Learning / SARSA / DQN / REINFORCE）
├── telco/                        # 顧客解約予測（ロジスティック回帰 / GBDT / Optuna）
└── time-series/                  # 時系列予測（RNN / LSTM / GRU）
```

---

## `venv` を使った環境構築と実行手順

### 1. 仮想環境の作成と有効化

- **Linux / macOS:**

    ```bash
    python3 -m venv venv
    source venv/bin/activate
    ```

- **Windows (PowerShell):**

    ```powershell
    python -m venv venv
    .\venv\Scripts\Activate.ps1
    ```

### 2. 依存パッケージのインストール

```bash
pip install --upgrade pip
pip install -r requirements.txt
```

> **Note**  
> `requirements.txt` は CPU 版の PyTorch（`--extra-index-url https://download.pytorch.org/whl/cpu`）を指定しています。GPU（CUDA）環境で利用したい場合は、PyTorch 公式手順に合わせて該当バージョンの `torch` / `torchvision` をインストールしてください。

### 3. Jupyter の起動

```bash
jupyter notebook
# または JupyterLab を使う場合:
# jupyter lab
```

ブラウザが開いたら、実行したい `.ipynb` ファイルを選択して上から順にセルを実行してください。

### 実行時の補足

- **データの自動ダウンロード**: `mnist/`・`telco/`・`time-series/` の各ノートブックは、初回実行時に必要なデータセットを各ディレクトリ配下の `data/` へ自動ダウンロードします（インターネット接続が必要です）。
- **`telco/` の実行順**: `telco/02`〜`04` は `telco/data/Telco-Customer-Churn.csv` を参照するため、初回は先に [telco/01_logistic_regression.ipynb](./telco/01_logistic_regression.nb.md) を実行してデータを取得してください。
- **仮想環境の終了**: 作業終了時は以下で仮想環境を抜けられます。

    ```bash
    deactivate
    ```

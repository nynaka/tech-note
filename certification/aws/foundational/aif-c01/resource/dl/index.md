---
title: "ディープラーニング (DL) 基礎"
description: "DNN・CNN・RNN・Transformer・生成モデル、DL特有の前処理、タスク別評価指標の体系的リファレンス"
#sidebar_position: 0
---

ディープラーニング (DL) 基礎
===

本ドキュメントは、**ディープラーニング (Deep Learning: 深層学習)** の代表的アーキテクチャ・アルゴリズム、ディープラーニング特有のデータ前処理、各専門領域（画像・時系列・言語・生成モデル）のアルゴリズム詳細、およびタスクごとのモデル評価手法を体系的にまとめたリファレンス資料です。

:::note[スコープと前提]
- 伝統的な機械学習（非ディープラーニング、テーブルデータ処理、決定木、SVM、Optuna等）については、[機械学習 (ML) 基礎](../ml/index.md) をご参照ください。
- 自律的エージェントの意思決定やLLMのRLHF、AWS DeepRacer等で用いられる強化学習については、[強化学習 (RL) 基礎](../rl/index.md) をご参照ください。
- 本ページでは、ニューラルネットワークを基礎とするディープラーニング、最新の基盤モデル (Foundation Models)、および生成AI (Generative AI) の技術的背景を網羅しています。
- AWS Certified AI Practitioner (AIF-C01) 試験で問われる機械学習/深層学習の概念、Amazon Bedrock や Amazon SageMaker、マネージドAIサービスとの対応関係も整理しています。
:::

---

## 1. ディープラーニングの全体像と基本原理

### 1.1 機械学習とディープラーニングの違い

ディープラーニング（深層学習）は、人間の脳の神経回路網を模した**多層ニューラルネットワーク (Deep Neural Networks: DNN)** を用いて、データから特徴量を自動的に学習（表現学習 / Feature Representation Learning）する機械学習の一分野です。

```mermaid
flowchart TD
    subgraph AI ["人工知能 (AI)"]
        subgraph ML ["機械学習 (Machine Learning)"]
            A["伝統的機械学習 (Classical ML)<br>線形/ロジスティック回帰, SVM,<br>ランダムフォレスト, GBDT"]
            subgraph DL ["ディープラーニング (Deep Learning)"]
                B["画像認識:<br>CNN, ResNet, ViT"]
                C["時系列・系列:<br>RNN, LSTM, GRU"]
                D["自然言語処理:<br>Transformer, BERT, GPT"]
                E["生成AI:<br>GAN, 拡散モデル, VAE"]
                F["グラフデータ:<br>GNN, GCN, GraphSAGE"]
            end
        end
    end
```

| 比較項目 | 伝統的機械学習 (Classical ML) | ディープラーニング (Deep Learning) |
| :--- | :--- | :--- |
| **特徴量エンジニアリング** | 人間がドメイン知識に基づいて手動設計・抽出 | ネットワークがデータからエンドツーエンド (End-to-End) で自動抽出 |
| **得意なデータ形式** | 構造化データ（テーブルデータ、リレーショナルデータ） | 非構造化データ（画像、動画、音声、自然言語テキスト） |
| **必要データ量** | 数百〜数万件の中小規模データでも動作可能 | 数万〜数億件の大規模データで真価を発揮 |
| **計算リソース** | CPUで高速・低コストに学習可能 | GPU / TPU / 専用アクセラレータ (AWS Trainium / Inferentia) が必須 |
| **解釈性 (Explainability)** | 高い〜中程度（特徴量重要度、SHAP、決定木の可視化） | 低い（ブラックボックス化しやすい、Grad-CAMやAttention可視化が必要） |
| **性能のスケーラビリティ** | データ量を増やしても一定で頭打ちになりやすい | データ量とモデル規模を増やすほど性能が向上（スケーリング則） |

---

### 1.2 ニューラルネットワークの基本構成要素

ニューラルネットワークは、**入力層 (Input Layer)**、複数の**隠れ層 (Hidden Layers)**、**出力層 (Output Layer)** から構成されます。

![ニューラルネットワークの基本構成要素](neural-network-basic.svg)

<div style={{textAlign: 'right', marginTop: '-0.5rem', marginBottom: '1rem'}}>

[SVG](./neural-network-basic.svg)

</div>

#### ① 順伝播 (Forward Propagation)
各層のニューロンは、前の層の出力 $x$ に重み $W$ を掛け、バイアス $b$ を加算した総入力を**活性化関数 (Activation Function)** $f$ に通して次層へ伝達します。
$$z = W x + b, \quad a = f(z)$$

#### ② 損失関数 (Loss Function / 目的関数)
予測値 $\hat{y}$ と正解ラベル $y$ の乖離度合いを測定します。
- **平均二乗誤差 (MSE)**: 回帰タスクで使用
- **二値交差エントロピー (Binary Cross-Entropy: BCE)**: 2値分類で使用
- **多クラス交差エントロピー (Categorical Cross-Entropy)**: 3クラス以上の分類で使用

#### ③ 誤差逆伝播法 (Backpropagation)
出力層の損失から各重みパラメータに対する勾配（偏微分 $\frac{\partial L}{\partial W}$）を合成関数の微分律（連鎖律: Chain Rule）を用いて出力層から入力層へ向かって逆向きに計算します。

#### ④ 最適化アルゴリズム (Optimizer)
勾配降下法をベースに、損失を最小化するように重みパラメータを更新します。

| オプティマイザ | 概要と特徴 |
| :--- | :--- |
| **SGD (Stochastic Gradient Descent)** | ミニバッチごとにパラメータを更新。局所解に捕まりやすく収束が遅い場合がある。 |
| **Momentum SGD** | 物理的な慣性（モメンタム）を取り入れ、振動を抑えて急峻な谷を速やかに下る。 |
| **AdaGrad / RMSprop** | パラメータごとに学習率を適応的に変化させる（勾配の二乗和で学習率を減衰）。 |
| **Adam (Adaptive Moment Estimation)** | **現代の標準オプティマイザ**。Momentumの利点（1次モーメント）とRMSpropの利点（2次モーメント）を統合。 |
| **AdamW** | Adamに適切な重み減衰（Weight Decay）を正則化として分離・統合した手法。TransformerやLLMの学習で広く採用。 |

#### ⑤ 代表的な活性化関数 (Activation Functions)

| 活性化関数 | 数式 | 特徴・適用先 |
| :--- | :--- | :--- |
| **Sigmoid** | $f(x) = \frac{1}{1 + e^{-x}}$ | 出力を `(0, 1)` に圧縮。2値分類の出力層で使用。深い隠れ層で使うと**勾配消失問題 (Vanishing Gradient)** を起こす。 |
| **ReLU (Rectified Linear Unit)** | $f(x) = \max(0, x)$ | **CNNや隠れ層の基本**。計算が極めて高速で勾配消失が起きにくい。負の入力で勾配が0になり死滅する問題（Dying ReLU）がある。 |
| **Leaky ReLU / PReLU** | $f(x) = \max(\alpha x, x)$ | 負の領域でもわずかな傾き $\alpha$ を持たせることで Dying ReLU を防止。 |
| **GELU (Gaussian Error Linear Unit)** | $f(x) = x \cdot \Phi(x)$ | 入力値を確率的にゲーティング。**BERT, GPTなどのTransformerモデルで標準採用**。 |
| **Softmax** | $f(z_i) = \frac{e^{z_i}}{\sum_j e^{z_j}}$ | 多クラス分類の出力層で使用。各クラスの出力確率の合計が 1.0 になるよう正規化。 |

#### ⑥ 過学習を防ぐ正則化・安定化技術
- **Dropout (ドロップアウト)**: 学習時にランダムにニューロンを無効化（不活性化）し、特定ニューロンへの依存（共適応）を防ぐ。推論時は全ニューロンを使用し重みをスケール。
- **Batch Normalization (バッチ正規化)**: ミニバッチ内の各層の出力を平均0・分散1に正規化し、内部共変量シフトを抑制。学習を高速化・安定化。CNN等で多用。
- **Layer Normalization (層正規化)**: 各サンプル内の全特徴量にわたって正規化。バッチサイズに依存しないため、**RNNやTransformerで標準採用**。
- **Early Stopping (早期終了)**: 検証データ（Validation Data）の損失が悪化し始めた時点で学習を中断。

### 1.3 転移学習 (Transfer Learning) と事前学習済みモデルの活用

ディープラーニングでは、モデルの層が深くなるにつれて「浅い層（入力に近い層）はエッジやテクスチャ、単語の構文などの**汎用的な低次特徴**」を抽出し、「深い層（出力に近い層）は特定の物体や文脈などの**タスク固有の高次特徴**」を獲得します。

この階層的特徴表現の性質を利用し、大規模データで事前に学習された重みを別のタスクに再利用する技術が **転移学習 (Transfer Learning)** です。

```mermaid
flowchart TD
    subgraph Base ["事前学習済みモデル (大規模データで事前学習)"]
        L1["浅い層 (低レベル汎用特徴: エッジ・基本構文)"]
        L2["中間層 (中レベル特徴: パーツ・フレーズ)"]
        L3["深い層 (高レベルタスク特徴: 特定クラス)"]
        L1 --> L2 --> L3
    end

    subgraph TransferMethods ["転移学習の2大アプローチ"]
        direction LR
        subgraph FE ["① 特徴抽出 (Feature Extraction)"]
            F_L1["浅い層: 凍結 (Freeze)"]
            F_L2["中間層: 凍結 (Freeze)"]
            F_Head["新規出力層 (新規タスク用データで学習)"]
            F_L1 --> F_L2 --> F_Head
        end

        subgraph FT ["② ファインチューニング (Fine-tuning)"]
            FT_L1["浅い層: 凍結 or 微調整"]
            FT_L2["中間層: 小さな学習率で更新"]
            FT_L3["深い層 + 新規出力層: 重点更新"]
            FT_L1 --> FT_L2 --> FT_L3
        end
    end
```

| 比較項目 | ゼロから学習 (From Scratch) | 転移学習: 特徴抽出 | 転移学習: ファインチューニング |
| :--- | :--- | :--- | :--- |
| **重みの初期値** | ランダム初期化 | 事前学習済みの重み（固定・凍結） | 事前学習済みの重みを出発点とする |
| **学習対象の層** | 全ての層 | 最終の出力層（分類器ヘッド等）のみ | 一部または全ての層（小さな学習率で微調整） |
| **必要なデータ量** | **膨大**（数万〜数億件） | **極小〜小**（数十〜数百件でも可能） | **小〜中**（数百〜数万件） |
| **計算コスト** | **莫大**（数日〜数ヶ月、多数のGPU） | **最小**（CPUでも数分〜数時間） | **小〜中**（単一GPUで数十分〜数時間） |
| **過学習リスク** | データ不足時に極めて高い | 低い（特徴抽出器が固定されているため） | 中程度（学習率が大きすぎると破滅的忘却のリスク） |

:::tip[Amazon Bedrock における転移学習]
**Amazon Bedrock** では、インフラの構築やGPUの管理を一切行うことなく、基盤モデルに対する転移学習をサーバーレスで直接実行できます。

- **ファインチューニング (Fine-tuning)**: 自社のラベル付き入出力ペア（Prompt-Response）を用いて、特定タスクの精度向上や出力形式の統一を実現。
- **継続的な事前トレーニング (Continued Pre-training)**: 自社のラベルなしテキストデータを用いて、医療・金融・法律等のドメイン知識を基盤モデルに追加学習（ドメイン適応）。
- 転移学習により生成されたカスタムモデルは自社アカウント内に安全に保護され、AWSや第三者の基礎モデル再学習にデータが使われることは一切ありません。
:::

---

## 2. ディープラーニング特有の前処理 (Data Preprocessing for DL)

伝統的な機械学習と異なり、ディープラーニングは「特徴量を人間が手作業で抽出する」のではなく「生データから特徴表現を自動獲得する」ことを前提とします。そのため、**前処理の考え方や手法が伝統的機械学習とは根本的に異なります**。

```mermaid
flowchart TD
    subgraph 伝統的機械学習の前処理
        A1["手動特徴量エンジニアリング<br>(特徴量結合, 集計値作成)"]
        A2["One-Hot / Target Encoding"]
        A3["PCA等の手動次元削減"]
        A4["欠損値補完 /<br>外れ値クリッピング"]
    end
    subgraph ディープラーニング特有の前処理
        B1["データ拡張 (Augmentation)<br>過学習防止 & 汎化性向上"]
        B2["テンソル化 & パディング<br>(可変長データの固定化)"]
        B3["埋め込み表現 (Embedding)<br>密なベクトル空間への投影"]
        B4["周波数変換<br>(音声: Mel-Spectrogram)"]
    end
```

:::tip[機械学習と共通する前処理の扱い]
テーブルデータ（構造化データ）を入力とする場合や、数値特徴量のスケーリング（標準化・Min-Max正規化）、欠損値の補完手法などは伝統的機械学習と全く同じ考え方を用います。詳細については [機械学習 (ML) 基礎: 第2章](../ml/index.md#2-機械学習前処理-data-preprocessing) をご参照ください。
:::

---

### 2.1 画像領域特有の前処理 (Computer Vision)

画像は各画素（ピクセル）がRGBの3チャンネルで構成された高次元テンソル（`[Batch, Channels, Height, Width]`）です。

#### ① データ拡張 (Data Augmentation)
ディープラーニングモデルはパラメータ数が膨大なため、過学習を防ぎ汎化性能を高めるために**学習時に動的に画像を水増し・変形**します。

| データ拡張手法 | 概要と目的 |
| :--- | :--- |
| **幾何学的変換 (Geometric)** | **ランダム反転 (Flip)**（左右反転など）、**ランダム回転 (Rotation)**、**ランダム拡大縮小・切り抜き (Random Resized Crop)**。物体の位置や向きに対する不変性（回転不変性・スケール不変性）を学習。 |
| **色調変換 (Color Jitter)** | 明るさ (Brightness)、コントラスト (Contrast)、彩度 (Saturation)、色相 (Hue) をランダムに変化させ、照明環境の違いに対するロバスト性を向上。 |
| **Cutout / Random Erasing** | 画像の一部領域をランダムに黒塗り（マスク）し、物体の一部が隠れても全体を正しく認識できるようにする。 |
| **Mixup** | 2枚の画像を透明度 $\lambda$ でアルファブレンドし、ラベルも $\lambda y_1 + (1-\lambda) y_2$ と線形補間する手法。決定境界を滑らかにする。 |
| **CutMix** | 画像Aの一部領域を画像Bの領域で矩形切り抜き貼り付けし、面積比率に応じてラベルをブレンドする手法。 |

#### ② ピクセル値の正規化 (Pixel Normalization)
- **Min-Max正規化**: `[0, 255]` の整数値を `[0.0, 1.0]` または `[-1.0, 1.0]` の浮動小数点数に変換。
- **ImageNet標準化 (Z-score)**: ImageNetの大規模データセットで計算された各チャンネルごとの平均値と標準偏差（例: Mean=[0.485, 0.456, 0.406], Std=[0.229, 0.224, 0.225]）を用いて標準化。事前学習済みモデルの転移学習において必須。

#### ③ 解像度の統一とパディング
CNNやViTなどのネットワークは入力解像度（縦・横ピクセル数）が固定（例: 224x224, 384x384）であることを要求します。アスペクト比を維持したまま縮小し、余白をゼロや特定色で埋める**レターボックスパディング (Letterbox Padding)** などが用いられます。

---

### 2.2 自然言語処理特有の前処理 (NLP / Text)

自然言語テキストは離散的な単語・文字の並びであり、ディープラーニングに入力するには**数値ベクトル系列への変換**が不可欠です。

#### ① サブワードトークン化 (Subword Tokenization)
伝統的MLの単語単位分割（形態素解析やスペース区切り）では、未知語（OOV: Out-Of-Vocabulary）が頻発する問題がありました。現代のDLでは**サブワード（単語の構成要素）**単位で分割します。

| アルゴリズム | 概要 | 代表モデル |
| :--- | :--- | :--- |
| **BPE (Byte Pair Encoding)** | 最も頻出する文字ペアを繰り返し統合して辞書を構築。未登録単語も文字レベルへ分解可能。 | GPT-2, GPT-4, RoBERTa |
| **WordPiece** | 頻度だけでなく、言語モデルの尤度（尤度増加量）が最大となるペアを統合。先頭以外のサブワードに `##` を付与。 | BERT |
| **SentencePiece** | 言語非依存で動作し、空白文字もメタ記号（`_`）として扱うため、日本語などの分かち書き不要言語でも事前トークン化なしで適用可能。 | T5, LLaMA |

#### ② トークン埋め込み (Token Embedding)
離散的なトークンID（整数）を、意味的な類似度を表現できる連続的な密ベクトル（Dense Vector）へ変換します。
- 伝統的ML（One-HotベクトルやTF-IDF）: ベクトル長が辞書サイズ（数万〜数十万次元）になり、直交して意味的距離が測れない。
- DL（Embedding Layer）: 数百〜数千次元（例: 768次元, 4096次元）の低次元密ベクトル空間に埋め込み、重みとして学習。

#### ③ 位置エンコーディング (Positional Encoding / Positional Embedding)
Transformerは全トークンを同時に並列処理するため、RNNのような「語順」の情報を自前では持ちません。そのため、トークン埋め込みに**位置情報ベクトルを加算または回転（RoPE: Rotary Position Embedding）**して語順を認識させます。

#### ④ パディング (Padding) と Attention Mask
ミニバッチ学習を行う際、バッチ内の各文の長さ（単語数）を揃える必要があります。
- **Padding (`<pad>`)**: 最大長に満たない文の末尾にパディングトークンを埋めて固定長（Shape: `[Batch, Max_Seq_Length]`）にする。
- **Attention Mask**: パディングされた無意味な位置にSelf-Attentionが計算を向けないよう、`0`（マスク）を指定して計算から除外する。

---

### 2.3 時系列・音声データ特有の前処理 (Time Series & Audio)

#### ① 時系列データ: スライディングウィンドウとテンソル化
- **スライディングウィンドウ法**: 過去 $L$ ステップの入力系列 $X = [x_{t-L+1}, \dots, x_t]$ から未来の $H$ ステップ $Y = [x_{t+1}, \dots, x_{t+H}]$ を予測するためのデータペアを時系列から切り出す。
- **3階テンソル化**: ディープラーニングモデル（RNN/LSTM/1D-CNN）の入力形状 `[Batch, TimeSteps, Features]` に変換。

#### ② 音声データ: 時間領域から周波数領域への変換
音声は波形信号（1次元配列）ですが、そのままでは情報密度が低いため、2次元の画像的な表現に変換してCNNやTransformerに入力します。
- **STFT (短時間フーリエ変換)**: 微小時間窓ごとにフーリエ変換を行い、時間×周波数のスペクトログラムを作成。
- **メル尺度スペクトログラム (Mel-Spectrogram)**: 人間の聴覚特性（低音に敏感、高音に鈍感）に合わせて周波数軸をメル尺度に対数圧縮。音声認識（Whisper等）の標準入力。
- **SpecAugment**: 音声のスペクトログラムに対して、特定の時間帯や周波数帯をランダムにマスキング（0埋め）する音声特有のデータ拡張手法。

---

## 3. 分野別ディープラーニングアルゴリズム一覧

### 3.1 ディープラーニングアルゴリズム全体の分類マップ

```mermaid
flowchart TD
    DL["ディープラーニング<br>(Deep Learning)"]
    
    DL --> CV["画像・ビジョン<br>(CV)"]
    DL --> SEQ["時系列・系列データ<br>(Sequence)"]
    DL --> NLP["自然言語・基盤モデル<br>(NLP / LLM)"]
    DL --> GEN["生成モデル<br>(Generative AI)"]
    DL --> GNN["グラフデータ<br>(GNN)"]

    CV --> C1["CNN / VGG / ResNet"]
    CV --> C2["Vision Transformer<br>(ViT)"]
    CV --> C3["YOLO / Mask R-CNN"]

    SEQ --> S1["RNN / LSTM / GRU"]
    SEQ --> S2["Seq2Seq with<br>Attention"]
    SEQ --> S3["1D-CNN"]

    NLP --> N1["Transformer<br>(Attention)"]
    NLP --> N2["BERT (Encoder型)"]
    NLP --> N3["GPT (Decoder型 / LLM)"]

    GEN --> G1["GAN (StyleGAN 等)"]
    GEN --> G2["VAE (変分自己符号化器)"]
    GEN --> G3["Diffusion Models<br>(Stable Diffusion)"]

    GNN --> GNN1["GCN / GAT"]
    GNN --> GNN2["GraphSAGE"]
    GNN --> GNN3["Neptune ML / DGL"]
```

<div style={{textAlign: 'right', marginTop: '-0.5rem', marginBottom: '1rem'}}>

[SVG](./dl-algorithm-map.svg)

</div>

---

### 3.2 画像関連アルゴリズム (Computer Vision: CNNとその発展)

画像認識では、空間的な局所特徴（エッジ、テクスチャ、形状）を効率的に抽出する構造が用いられます。

| アルゴリズム / アーキテクチャ | 特徴・メカニズム | 主な用途・試験重要ポイント |
| :--- | :--- | :--- |
| **CNN (畳み込みニューラルネットワーク)** | **畳み込み層 (Convolution)** で受容野内の特徴をフィルタ抽出し、**プーリング層 (Pooling)** で位置の微小変化への不変性を獲得・ダウンサンプリング。 | 画像認識の基本骨格。パラメータ共有により全結合層に比べパラメータ数を大幅削減。 |
| **LeNet / AlexNet** | 初期のエポックメイキングモデル。AlexNet (2012) はReLUの採用やGPU学習、Dropoutを導入しDLブームの火付け役に。 | 歴史的基盤。 |
| **VGG (VGG16 / VGG19)** | 小さな $3 \times 3$ 畳み込みフィルタを深く積み重ねるシンプルな設計思想を確立。 | 転移学習の特徴抽出器として広く普及。パラメータ数が多く計算コストが大きい。 |
| **GoogLeNet (Inception-v1)** | 異なるカーネルサイズ（$1 \times 1, 3 \times 3, 5 \times 5$）の畳み込みとプーリングを並列配置する**Inceptionモジュール**を採用。$1 \times 1$ 畳み込みによる次元削減と、中間層の**補助分類器 (Auxiliary Classifiers)** で勾配消失を防止。 | ネットワークの「深さ」と「幅」を同時に拡張。パラメータ数を抑えつつマルチスケール特徴の抽出に成功（ImageNet 2014優勝）。 |
| **ResNet (Residual Network)** | 入力を層の出力に足し合わせる**スキップ接続（残差結合: Residual Connection / Skip Connection）**を導入。恒等写像 $F(x) + x$ を学習。 | **100層以上の極めて深い層でも勾配消失・勾配発散を起こさずに学習可能**にした画期的アーキテクチャ。 |
| **DenseNet (Densely Connected Network)** | 各層が先行する**すべての層の特徴マップを入力として受け取る密結合 (Dense Connection)** 構造。ResNetが残差を「加算 ($+$)」するのに対し、DenseNetは「チャンネル方向に連結 (Concatenation)」する。 | **特徴の再利用 (Feature Reuse)** を最大化し、パラメータ数を大幅に抑えながら勾配消失の緩和と高い汎化性能を実現。 |
| **EfficientNet** | ネットワークの「深さ (Depth)」「幅 (Width)」「解像度 (Resolution)」をバランス良く複合的にスケールアップする複合スケーリング (Compound Scaling) を提案。 | 高い精度と低計算コスト・軽量性を両立。エッジデバイスやクラウド推論に好適。 |
| **Vision Transformer (ViT)** | CNNを使わず、画像を $16 \times 16$ ピクセル等の**パッチ (Patch)** に分割して平坦化し、テキストトークンと同様にTransformer Encoderに入力。 | 大規模データセット（ImageNet-21k等）で事前学習することで、CNNを凌駕する表現力と広域コンテキストを獲得。 |
| **YOLO (You Only Look Once)** | 画像全体をグリッドに分割し、1回のフォワードパス（単一ネットワーク）で**バウンディングボックスの予測とクラス分類を同時に実行**する1段階検出器 (1-Stage Detector)。 | **圧倒的な推論速度**を誇り、リアルタイム物体検出、自動運転、監視カメラ映像解析で標準的に使用。 |
| **Faster R-CNN** | 候補領域を提案する RPN (Region Proposal Network) と特徴分類器を統合した2段階検出器 (2-Stage Detector)。 | YOLOに比べ推論速度は劣るが、高精度な物体検出が可能。 |
| **U-Net** | エンコーダで縮小した高レベル特徴マップを、デコーダの対応する解像度へ直接スキップ接続する対称的なU字型構造。 | **セマンティックセグメンテーション（ピクセル単位の領域分割）**の標準。医用画像処理や拡散モデルのノイズ予測器で中核技術。 |

---

### 3.3 時系列・系列データ関連アルゴリズム (Sequence Models: RNN, LSTM, GRU)

過去のコンテキストや順序関係（時間の流れ、文中の単語順）を記憶・処理するためのモデルです。

```mermaid
flowchart LR
    subgraph RNNの再帰構造
        X1["入力 xₜ"] --> Cell["隠れ状態 hₜ<br>(過去情報の保持)"]
        H_prev["前時刻 hₜ₋₁"] --> Cell
        Cell --> Y1["出力 yₜ"]
        Cell --> H_next["次時刻 hₜ₊₁"]
    end
```

| アルゴリズム | 特徴・内部構造 | メリット・デメリット |
| :--- | :--- | :--- |
| **RNN (Recurrent Neural Network)** | 前の時刻の隠れ状態 $h_{t-1}$ を現在の入力 $x_t$ とともに再帰的に受け取るネットワーク。 | **長期依存性の消失**: 系列が長くなると、逆伝播時に勾配が指数関数的に減衰（勾配消失）または発散（勾配爆発）し、長期の記憶が保持できない。 |
| **LSTM (Long Short-Term Memory)** | 長期記憶を保持する**セル状態 (Cell State: $C_t$)** と、情報の流れを制御する**3つのゲート（入力ゲート、忘却ゲート、出力ゲート）**を導入。 | 過去の重要な情報を長期間保持・不要な情報を忘却可能。勾配消失を劇的に改善。構造が複雑でパラメータ数が多く計算が重い。 |
| **GRU (Gated Recurrent Unit)** | LSTMのセル状態と隠れ状態を1つに統合し、ゲートを**2つ（更新ゲート、リセットゲート）**に簡略化。 | LSTMと同等の表現力を保ちながら、パラメータ数を削減し学習・推論を高速化。 |
| **Seq2Seq (Encoder-Decoder)** | 入力系列を固定長ベクトルに要約する Encoder と、そのベクトルから出力系列を生成する Decoder からなる構造。 | 機械翻訳や要約の初期パラダイム。文全体を1つの固定長ベクトルに圧縮するため、長い文で情報が抜け落ちるボトルネックがあった。 |
| **Attention機構 (注意機構)** | Decoderが各単語を生成する際、Encoderの全時刻の隠れ状態から**「入力文のどこに注目すべきか」の重み（Attention Weights）**を動的に算出して参照。 | Seq2Seqのボトルネックを解消。Transformerの基礎を築いた革新技術。 |
| **1D-CNN (1次元畳み込み)** | 時間軸に沿って1次元フィルタをスライドさせて局所的なパターン（トレンド、周期性、波形の急変）を抽出。 | RNNと異なり時間依存の逐次計算が不要で、**並列計算が可能**なため高速。長期記憶には限界がある。 |

---

### 3.4 言語系・基盤モデル関連アルゴリズム (NLP & Foundation Models: Transformer, BERT, GPT)

現代の生成AIや大規模言語モデル (LLM) のほぼ全ては、**Transformer** アーキテクチャをベースに構築されています。

```mermaid
flowchart TD
    subgraph Transformerの系譜
        T["Transformer (2017)<br>Self-Attention +<br>Encoder-Decoder"]
        
        T --> ENC["Encoder特化型<br>(双方向 / 理解タスク)"]
        T --> DEC["Decoder特化型<br>(単方向 / 生成タスク / LLM)"]
        T --> ED["Encoder-Decoder統合型<br>(系列変換タスク)"]

        ENC --> BERT["BERT<br>(RoBERTa, DistilBERT)"]
        DEC --> GPT["GPTシリーズ (GPT-3/4)<br>Claude, Llama, Titan"]
        ED --> T5["T5 / BART"]
    end
```

| モデル / アーキテクチャ | 構造タイプ | 学習方法 / 特徴 | 得意なタスク・用途 |
| :--- | :--- | :--- | :--- |
| **Transformer** | Encoder-Decoder | **Self-Attention（自己注意機構）**により、文中の全単語間の関連度を一度に計算。RNNのような再帰を持たず、**完全な並列化学習**を実現。 | 現代の自然言語処理・生成AIの共通基盤。 |
| **BERT (Bidirectional Encoder Representations from Transformers)** | **Encoder型**<br />（双方向） | 文の「前」と「後」の両方向から文脈を考慮。事前学習手法：<br />1. **MLM (Masked Language Model)**: 文中の15%の単語をマスクし穴埋め予測。<br />2. **NSP (Next Sentence Prediction)**: 2つの文が連続しているかを二値判定。 | **文の理解・分類タスク**: 文書分類、感情分析、固有表現抽出 (NER)、質問応答 (QA)、検索リランキング。 |
| **GPT (Generative Pre-trained Transformer)** | **Decoder型**<br />（単方向・自帰的） | 左から右への文脈のみを参照（Causal Mask）。次の単語を予測する**言語モデルタスク (Next Token Prediction / Autoregressive)** で事前学習。スケールを拡大することでFew-shot/Zero-shot推論能力が創発。 | **テキスト生成・対話**: チャットボット、コード生成、クリエイティブライティング、汎用推論（現在のLLMの主流）。 |
| **T5 (Text-to-Text Transfer Transformer)** | **Encoder-Decoder型** | すべてのNLPタスク（分類、翻訳、要約、質問応答）を「テキストを入力してテキストを出力する」単一の Text-to-Text フレームワークに統一。 | 機械翻訳、長文要約、文書書き換え。 |
| **軽量・派生モデル** | - | - **RoBERTa**: BERTのハイパーパラメータ・学習データを最適化しNSPを廃止。<br />- **DistilBERT**: 知識蒸留 (Knowledge Distillation) によりBERTのサイズを40%削減・60%高速化し、性能の97%を維持。 | エッジ環境や低レイテンシ推論での活用。 |

---

### 3.5 生成モデル関連アルゴリズム (Generative Models: GAN, VAE, 拡散モデル)

新しいデータ（画像、音声、3Dモデルなど）を確率分布からサンプリング・生成するアルゴリズム群です。

```mermaid
flowchart LR
    subgraph GAN ["GAN (敵対的生成ネットワーク)"]
        G["生成器 (Generator)<br>偽物画像を生成"] -- 偽物画像 --> D{"識別器 (Discriminator)<br>真偽判定"}
        R["本物画像"] --> D
        D -- 判定フィードバック<br>(誤差逆伝播) --> G
    end
```

| アーキテクチャ | 生成原理とメカニズム | 特徴・メリット・課題 |
| :--- | :--- | :--- |
| **GAN (Generative Adversarial Network: 敵対的生成ネットワーク)** | **Generator（生成器）**と**Discriminator（識別器）**の2つのネットワークが敵対的に学習（ミニマックスゲーム）。生成器は識別器を騙せるほど精巧なデータを生成し、識別器は見分ける能力を磨く。 | **メリット**: シャープで高品質な画像を高速に生成可能。<br />**課題**: 学習が極めて不安定（モード崩壊: Mode Collapse、勾配消失）。 |
| **DCGAN / StyleGAN / CycleGAN** | - **DCGAN**: CNNをGANに適用し学習を安定化。<br />- **CycleGAN**: ペアデータなしで画風変換（馬をシマウマに変換等）。<br />- **StyleGAN**: 潜在変数をスタイル情報として多階層に注入し、極めてリアルな高解像度顔画像等を生成。 | GANの応用技術として広く活用。 |
| **VAE (Variational Autoencoder: 変分自己符号化器)** | 入力データを低次元の**潜在空間の確率分布（平均 $\mu$ と分散 $\sigma^2$）**にエンコードし、そこからサンプリングしてデコーダで復元（再構成誤差とKLダイバージェンスを最小化）。 | **メリット**: 潜在空間が連続的で滑らかになり、潜在変数の補間や操作が容易。<br />**課題**: 生成画像がぼやけやすい (Blurry)。 |
| **拡散モデル (Diffusion Models: DDPM, DDIM)** | **前向き過程 (Forward Process)** で画像に段階的にガウスノイズを加えて完全なノイズにし、**逆過程 (Reverse Process)** でニューラルネット（U-Net）が各ステップのノイズを予測・除去（デノイジング）して画像を復元・生成。 | **現代の画像生成の主流**（Stable Diffusion, Midjourney, DALL-E 3, Amazon Titan Image Generator）。GANのようなモード崩壊がなく、学習が安定し多様で極めて高品質な生成が可能。多段階の反復計算が必要なため推論が重い。 |
| **潜在拡散モデル (Latent Diffusion Model: LDM)** | ピクセル空間ではなく、VAEで圧縮した低次元の**潜在空間 (Latent Space)** 上で拡散過程を実行（代表例: **Stable Diffusion**）。 | 高解像度画像の拡散モデル学習・推論を現実的なGPUメモリと計算時間で実現。Text-to-ImageではCLIP等のテキストエンコーダとCross-Attentionで結合。 |

---

### 3.6 グラフデータ関連アルゴリズム (Graph Neural Networks: GNN)

グラフ構造データ（ノード・エッジ・属性）を扱うディープラーニングアーキテクチャ群です。格子状の画像（CNN）や順序付きテキスト（RNN/Transformer）とは異なり、非ユークリッド空間における不規則で動的なリレーショナルネットワークをモデル化します。

```mermaid
flowchart LR
    subgraph Graph ["グラフ構造データ"]
        N1["ノード A"] --- E1["エッジ (関係)"] --- N2["ノード B"]
        N2 --- E2["エッジ"] --- N3["ノード C"]
    end

    subgraph MessagePassing ["メッセージパッシング機構"]
        MP["隣接ノードからの特徴集約<br>(Aggregation)<br>+<br>自ノードの状態更新<br>(Update)"]
    end

    subgraph Tasks ["GNNの主要タスク"]
        T1["ノード分類 (不正アカウント判定)"]
        T2["ノード回帰 (信用スコア予測)"]
        T3["リンク予測 (商品・友達推薦)"]
        T4["エッジ分類 (不正取引検知)"]
    end

    Graph --> MessagePassing --> Tasks
```

| モデル / アーキテクチャ | 特徴・メカニズム | 主な用途・試験重要ポイント |
| :--- | :--- | :--- |
| **GCN (Graph Convolutional Networks)** | CNNの畳み込み演算をグラフ構造へ拡張。隣接ノードの特徴量をスペクトル領域または空間領域で加重平均・正規化して集約。 | 引用ネットワーク解析、基本ノード分類。 |
| **GraphSAGE** | 全隣接ノードではなく固定サイズで近傍をサンプリングして集約関数（Mean, LSTM, Pooling）を適用。大規模グラフへのスケーラビリティと、未知ノードに対する帰納的推論（Inductive Learning）を実現。 | 大規模ソーシャルグラフ、ECレコメンデーション。 |
| **GAT (Graph Attention Networks)** | Self-Attention 機構を導入し、隣接ノードごとに異なる注意の重み（重要度）を学習して特徴を集約。 | ナレッジグラフ推論、分子間相互作用解析。 |
| **Deep Graph Library (DGL)** | PyTorch, MXNet, TensorFlow 等の上で動作する、グラフニューラルネットワーク実装・高速学習用のオープンソースフレームワーク。 | **AWS SageMaker および Neptune ML のバックエンドエンジン**として採用。 |


---

## 4. 対象ドメイン・タスクごとのモデル評価方法

ディープラーニングモデルは、出力形式（カテゴリラベル、数値、バウンディングボックス、系列テキスト、生成画像）によって評価指標や評価手法が大きく異なります。

### 4.1 画像認識・コンピュータビジョン (Computer Vision) の評価指標

```mermaid
flowchart TD
    CV_Eval["画像タスクの評価"]
    CV_Eval --> Cls["画像分類<br>(Classification)"]
    CV_Eval --> Det["物体検出<br>(Object Detection)"]
    CV_Eval --> Seg["セグメンテーション<br>(Segmentation)"]

    Cls --> Cls_M["Accuracy, Top-1/5 Error,<br>Precision, Recall, F1"]
    Det --> Det_M["IoU, mAP<br>(mean Average Precision)"]
    Seg --> Seg_M["Pixel Accuracy,<br>mIoU, Dice係数"]
```

| タスク | 評価指標 | 定義・数式・解説 |
| :--- | :--- | :--- |
| **画像分類**<br />(Image Classification) | **Top-1 / Top-5 Accuracy** | **Top-1 Accuracy**: モデルが最も確率が高いと予測したクラスが正解である割合。<br />**Top-5 Accuracy**: 予測確率上位5位以内に正解クラスが含まれている割合（1,000クラスあるImageNetなどで標準指標）。 |
| | **混同行列 / F1-Score** | 不均衡データにおける各クラスの Precision（適合率）、Recall（再現率）、F1-Score（調和平均）。 |
| **物体検出**<br />(Object Detection) | **IoU (Intersection over Union)** | 予測されたバウンディングボックス ($B_{pred}$) と 正解矩形 ($B_{gt}$) の重なり度合い：<br />$\text{IoU} = \frac{\text{Area}(B_{pred} \cap B_{gt})}{\text{Area}(B_{pred} \cup B_{gt})}$<br />一般に $\text{IoU} \ge 0.5$ で正しく検出（True Positive）と判定。 |
| | **mAP (mean Average Precision)** | 各クラスの Precision-Recall 曲線の下側面積（AP: Average Precision）を計算し、全クラスで平均したもの。<br />- **$\text{mAP}_{50}$**: $\text{IoU} = 0.5$ におけるmAP。<br />- **$\text{mAP}_{50:95}$ (COCO mAP)**: IoU閾値を 0.50 から 0.95 まで 0.05 刻みで変化させた平均値（最も厳格で標準的なベンチマーク）。 |
| **セマンティックセグメンテーション**<br />(Semantic Segmentation) | **mIoU (mean IoU)** | ピクセル単位で予測領域と正解領域の IoU を計算し、全クラスで平均した値。領域分割の最も代表的な指標。 |
| | **Dice係数 (F1-score)** | $\text{Dice} = \frac{2 \lvert A \cap B \rvert}{\lvert A \rvert + \lvert B \rvert}$<br />領域の重複度を測る指標。医用画像分割で標準的に用いられる。 |

---

### 4.2 時系列・連続値予測 (Time Series & Regression) の評価指標

時系列予測では、未来の数値（連続値）を予測するため、誤差の大きさやパーセンテージ、トレンド方向の一致度を評価します。

| 評価指標 | 数式 | 特徴と使い分け |
| :--- | :--- | :--- |
| **MAE (Mean Absolute Error)** | $\frac{1}{n} \sum_{i=1}^n \lvert y_i - \hat{y}_i \rvert$ | 平均絶対誤差。誤差の大きさを直感的に把握可能。外れ値の影響を受けにくい（ロバスト）。 |
| **RMSE (Root Mean Squared Error)** | $\sqrt{\frac{1}{n} \sum_{i=1}^n (y_i - \hat{y}_i)^2}$ | 二乗平均平方根誤差。大きな誤差に対してペナルティを重く課す。実測値と同じ単位で解釈可能。 |
| **MAPE (Mean Absolute Percentage Error)** | $\frac{100\%}{n} \sum_{i=1}^n \left\lvert \frac{y_i - \hat{y}_i}{y_i} \right\rvert$ | 相対誤差の割合（%）。スケールが異なる時系列間で予測精度を比較可能。実測値 $y_i = 0$ のときにゼロ除算が発生する欠点がある。 |
| **WAPE (Weighted Absolute Percentage Error)** | $\frac{\sum_{i=1}^n \lvert y_i - \hat{y}_i \rvert}{\sum_{i=1}^n \lvert y_i \rvert}$ | 需要予測で多用。売上合計に対する誤差の割合。ゼロ売上が多いスパースな時系列データでもゼロ除算が起きず安定。 |
| **Directional Accuracy (方向的中率)** | 正しい増減トレンドを予測できた割合 | 株価や為替予測において、数値の正確さよりも「上がるか下がるかの符号」が当たっているかを重視する場合に用いる。 |

---

### 4.3 自然言語処理・言語モデル (NLP & LLMs) の評価指標

テキスト生成や言語モデルは「正解が1通りではない」ため、統計的一致度、意味的類似度、LLMによる評価などが組み合わされます。

| 対象タスク | 評価指標 | 評価の仕組みと用途 |
| :--- | :--- | :--- |
| **言語モデルの基本性能** | **Perplexity (PPL: 困惑度)** | 次の単語を予測する際、モデルが何個の選択肢に迷っているかを示す指標（交差エントロピー損失の指数関数 $e^{\text{Loss}}$）。**値が低いほど、流暢で予測性能が高い**。 |
| **機械翻訳** | **BLEU (Bilingual Evaluation Understudy)** | 生成文と参照訳（正解文）の間で、1-gram〜4-gramの一致率（Precision）を測定し、短すぎる文へのペナルティ（Brevity Penalty）を掛け合わせた指標（0〜100または0〜1）。 |
| **文章要約** | **ROUGE (Recall-Oriented Understudy for Gisting Evaluation)** | 生成文が参照要約に含まれる重要単語・フレーズをどれだけ漏れなくカバーしているか（Recall）を測定。<br />- **ROUGE-1**: 単語（1-gram）の一致率<br />- **ROUGE-2**: 2単語連続（2-gram）の一致率<br />- **ROUGE-L**: 最長共通部分系列 (LCS) に基づく一致率（語順を考慮） |
| **意味的類似度** | **BERTScore** | 事前学習済みBERTモデルを用いて、生成文と参照文の各トークンの分散表現（Embedding）のコサイン類似度を計算。完全一致しない同義語や言い換えを正しく評価可能。 |
| **LLM / 指示追従ベンチマーク** | **MMLU, GSM8k, HumanEval** | - **MMLU**: 人文・社会・理系など57分野の学術的知識・推論能力（多肢選択式）。<br />- **GSM8k**: 小学校レベルの算数文章題（Chain-of-Thought推論の評価）。<br />- **HumanEval**: Pythonコード生成の合格率（pass@k）。 |
| **生成AI総合評価** | **LLM-as-a-Judge / G-Eval** | GPT-4やClaudeなどの高性能LLMを評価者として用い、回答の「関連性」「正確性」「安全性」「一貫性」をプロンプトで採点させる手法。 |

#### 文章生成評価指標の比較: ROUGE vs BERTScore

```mermaid
flowchart TD
    subgraph Comparison ["表層一致 vs 意味的類似度"]
        Text["参照文: 『この映画はとても面白い』<br>生成文: 『本作は極めて興味深い』"]
        
        Text --> Lexical["ROUGE (表層的一致)<br>・単語一致をカウント<br>・一致単語なし → スコア 0 点<br>⚠️ 同義語・言い換えに対応不可"]
        Text --> Semantic["BERTScore (意味的類似度)<br>・BERT文脈埋め込みのコサイン類似度<br>・『映画≒本作』『面白い≒興味深い』<br>✅ 高スコア → 意味の一致を正しく判定"]
    end
```

- **ROUGE (Recall-Oriented Understudy for Gisting Evaluation)**:
    - **計算の仕組み**: 参照要約に含まれる重要単語が生成要約にどれだけ含まれているか（**Recall**）を測定。
      - $\text{ROUGE-1}$: 単語の一致率（単語カバー率）。
      - $\text{ROUGE-2}$: 連続する2単語の一致率（フレーズの流暢さ）。
      - $\text{ROUGE-L}$: 最長共通部分系列（LCS）。単語の語順を保った最長の一致長さを評価。
    - **特徴**: 計算が極めて高速・決定論的。要約タスクの標準指標。ただし表記揺れや同義語を判定できない。
- **BERTScore**:
    - **計算の仕組み**: 事前学習済みBERTを用いてトークンごとの文脈ベクトルを抽出し、総当たりの**コサイン類似度行列**を計算。**貪欲マッチング (Greedy Matching)** により最も類似するトークンを最大値選択（Max-pooling）して Recall, Precision, F1 を算出。
    - **特徴**: 表層表現が異なっていても文脈上の意味の近さを正しく評価可能。人間の主観評価と最も高い相関を示す。

---

### 4.4 生成モデル・画像生成 (Generative Models: GAN & Diffusion) の評価指標

画像生成モデルでは、「生成された画像が本物らしく見えるか（リアリティ）」と「特定の画像ばかりにならず多様な画像が生成できているか（多様性）」の両方を評価する必要があります。

```mermaid
flowchart LR
    G_Eval["生成モデルの評価"]
    G_Eval --> Visual["視覚品質 & 多様性<br>(FID, IS)"]
    G_Eval --> TextAlign["プロンプト整合性<br>(CLIP Score)"]
    G_Eval --> Human["人間による評価<br>(A/Bテスト / 官能評価)"]
```

| 評価指標 | 概要・計算方法 | 望ましい値 / 特徴 |
| :--- | :--- | :--- |
| **FID (Fréchet Inception Distance)** | 事前学習済み Inception-v3 ネットワークの特徴抽出層から得られる、**本物画像群の分布と生成画像群の分布の平均・共分散行列の間のフレシェ距離（Wasserstein-2距離）**。<br />$\text{FID} = \lVert \mu_r - \mu_g \rVert^2 + \text{Tr}(\Sigma_r + \Sigma_g - 2(\Sigma_r \Sigma_g)^{1/2})$ | **低いほど良い**（本物の画像分布に近い）。現代の画像生成モデル（GAN, 拡散モデル）の**デファクトスタンダード指標**。 |
| **IS (Inception Score)** | Inception-v3を用いて、生成画像のクラス予測確率分布のエントロピー（シャープさ）と、全体での限界確率分布の多様性をKLダイバージェンスで計算。 | **高いほど良い**。モード崩壊（同じ画像ばかり出す状態）を検知可能。ただしImageNet以外のデータセットでは信頼性が下がる欠点がある。 |
| **CLIP Score** | OpenAIのCLIPモデル（画像とテキストを共通の埋め込み空間に投影するモデル）を用い、入力プロンプトのテキスト埋め込みと生成画像の埋め込みのコサイン類似度を算出。 | **高いほど良い**。Text-to-Imageにおいて「プロンプトの指示通りに画像が生成できているか（テキスト一致度）」を評価。 |
| **定性評価 (Human Evaluation / Side-by-Side)** | 人間の評価者（クラウドソーシングや専門家）に2つのモデルの生成画像をブラインド提示し、画質、指示追従性、不自然な歪み（指の破綻等）を比較評価（Eloレーティング算出）。 | 定量指標（FID等）では測定しきれない微細な違和感を検知する最終防衛線。 |

---

## 5. AWSサービスにおけるディープラーニング・生成AIの対応

AWS Certified AI Practitioner (AIF-C01) 試験では、ディープラーニングの各タスクがどのAWSサービスで実行・提供されているかを正しく選択する知識が問われます。

| ディープラーニング領域 | 対応する AWS マネージドサービス | Amazon SageMaker での対応 | Amazon Bedrock での対応 |
| :--- | :--- | :--- | :--- |
| **画像認識・動画解析 (CNN / ViT)** | **Amazon Rekognition**<br />（顔認識、物体・シーン検出、テキスト検出、不適切コンテンツ検出） | **SageMaker 組み込みアルゴリズム**（Image Classification, Object Detection）や **JumpStart** のオープンソースモデル | - |
| **テキスト解析・NLP (BERT等)** | **Amazon Comprehend**<br />（感情分析、固有表現抽出、キーフレーズ抽出、構文解析） | **SageMaker JumpStart**（Hugging Faceモデルのデプロイ、ファインチューニング） | - |
| **テキスト生成・対話 (Transformer / LLM)** | - | **SageMaker JumpStart** / **SageMaker Model Registry**（自前モデルのホスティング） | **Amazon Bedrock**<br />（Anthropic Claude, Meta Llama, Amazon Titan Text, Mistral AI） |
| **画像生成 (Diffusion Models)** | - | **SageMaker JumpStart**（Stable Diffusion 等のホスティング・微調整） | **Amazon Bedrock**<br />（Amazon Titan Image Generator, Stable Diffusion XL） |
| **音声認識・合成 (Mel-Spectrogram / Seq2Seq)** | **Amazon Transcribe**（音声認識・文字起こし）<br />**Amazon Polly**（テキスト読み上げ・音声合成） | **SageMaker** 上での Whisper 等のデプロイ | - |
| **時系列予測 (RNN / LSTM / DeepAR)** | **Amazon SageMaker Canvas** / **Amazon Forecast**<br />（需要予測・在庫最適化 ※新規利用はSageMaker CanvasやDeepARを推奨） | **SageMaker 組み込み DeepAR**<br />（RNNを用いた確率的時系列予測アルゴリズム） | - |
| **機械翻訳 (Seq2Seq / Transformer)** | **Amazon Translate**<br />（高精度な多言語自動翻訳） | - | **Amazon Bedrock**（LLMによる文脈を考慮した翻訳） |
| **グラフ構造解析・関係性予測 (GNN)** | **Amazon Neptune ML**<br />（Neptune 上での SageMaker / DGL GNN 自動連携） | **SageMaker**（DGL や PyTorch Geometric を用いたカスタム GNN モデルの学習・ホスティング） | - |
| **ハードウェアアクセラレータ** | - | **AWS Trainium (Trn1)**: DLモデルの超高速・低コスト学習<br />**AWS Inferentia (Inf2)**: DLモデルの低レイテンシ・低コスト推論 | Bedrockのバックエンド基盤としても最適化利用 |

:::tip[試験対策のポイント: Bedrock vs SageMaker vs マネージドAI]
- **Amazon Bedrock**: サーバーレスでAPI経由で基盤モデル（LLMや画像生成）を即座に利用したい場合、プロンプトエンジニアリング、RAG（Knowledge Bases）、ガードレール適用に最適。インフラ管理不要。
- **Amazon SageMaker**: モデルのスクラッチ開発、自前のカスタムコンテナ、独自の分散学習、Hyperband/BayesianによるHPO、独自のエンドポイント運用が必要な場合。
- **マネージドAI (Rekognition, Comprehend, Transcribe等)**: 事前学習済みの特定用途APIを即座に呼び出したい場合（画像認識、感情分析、音声書き起こしなど）。ディープラーニングの専門知識不要で利用可能。
:::

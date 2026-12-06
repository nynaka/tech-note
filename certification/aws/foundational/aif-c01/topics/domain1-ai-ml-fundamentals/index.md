---
title: "第1分野: AIおよび機械学習の基礎 (20%)"
description: "AIF-C01 第1分野（AIおよび機械学習の基礎・出題比率20%）の学習資料"
#sidebar_position: 0
---

第1分野: AIおよび機械学習の基礎 (20%)
===

AWS Certified AI Practitioner (AIF-C01) の第1分野「AIおよび機械学習の基礎 (AI and Machine Learning Fundamentals)」の学習資料です。  
試験出題比率は **20%** を占め、AI/MLの基本概念、学習アプローチ、評価指標、そしてAWSの事前トレーニング済みマネージドAIサービス群の選定が問われます。

---

## 1. 分野概要と学習テーマ

### 1.1 主な出題トピック
- **機械学習の学習タイプとパラダイム**:
    - **教師あり学習 (Supervised Learning)**: 回帰 (Regression)、分類 (Classification)
    - **教師なし学習 (Unsupervised Learning)**: クラスタリング (K-Means)、次元削減 (PCA)、異常検知
    - **強化学習 (Reinforcement Learning)**: エージェント、環境、報酬、AWS DeepRacer
    - **転移学習 (Transfer Learning)**: 事前学習済みモデルの知識を新規タスクやドメインへ転用（**Amazon Bedrock** や **SageMaker JumpStart** で活用）
- **モデルの過学習 (Overfitting) と未学習 (Underfitting)**:
    - 過学習: 訓練データに適合しすぎ汎化性能が低い（高バリアンス）。対策: 正則化 (L1/L2)、データ増強、特徴量削減、ドロップアウト。
    - 未学習: モデルが単純すぎてデータのパターンを捉えられない（高バイアス）。対策: モデルの複雑化、特徴量の追加。
- **評価指標 (Evaluation Metrics)**:
    - 分類: 正解率 (Accuracy)、適合率 (Precision)、再現率 (Recall)、F1スコア、混同行列 (Confusion Matrix)、ROC-AUC
    - 回帰: 平均二乗誤差 (MSE)、二乗平均平方根誤差 (RMSE)、平均絶対誤差 (MAE)、決定係数 ($R^2$)
- **AWSマネージドAIサービス群の使い分け**:
    - 自然言語: Amazon Comprehend (感情・固有表現抽出), Amazon Translate (翻訳), Amazon Transcribe (音声認識/文字起こし), Amazon Polly (音声合成)
    - ビジョン・文書: Amazon Rekognition (画像・動画分析), Amazon Textract (OCR・帳票データ抽出)
    - 予測・レコメンド・不正検知・グラフ: Amazon Personalize (推薦), Amazon Fraud Detector (オンライン不正検知), Amazon Neptune ML (グラフ機械学習・不正検知), Amazon Forecast (時系列予測 ※現在は新規利用として SageMaker Canvas / DeepAR を推奨)
    - 医療・ヘルスケア特化型: AWS HealthScribe (生成AIによる臨床ノート作成), Amazon Transcribe Medical (医療音声文字起こし), Amazon Comprehend Medical (医療NLP・PHI検出), AWS HealthLake (FHIR準拠医療データストア), AWS HealthImaging (医用画像管理), AWS HealthOmics (ゲノム・オミクス解析)
    - 機械学習プラットフォーム: Amazon SageMaker (Canvas: ノーコードML, Studio: ML統合開発環境, Unified Studio: データ分析・ML・生成AIの次世代統合開発環境)

```mermaid
flowchart TD
    AI["人工知能 (AI)<br/>人間の知能を模倣する<br/>包括的な技術"]
    ML["機械学習 (ML)<br/>データからパターンを<br/>自動学習"]
    DL["深層学習 (DL)<br/>多層ニューラルネットワーク<br/>による高精度学習"]
    GenAI["生成AI (Generative AI)<br/>テキスト・画像・音声を<br/>新しく生成する技術"]

    AI --> ML
    ML --> DL
    DL --> GenAI
```

### 1.2 転移学習 (Transfer Learning) と事前学習済みモデルの活用

転移学習とは、大規模なデータセットで事前に学習（Pre-training）されたモデル（事前学習済みモデル / 基盤モデル）が獲得した知識や特徴抽出能力を、別の関連する新規タスクや特定ドメインに適応・転用する手法です。

```mermaid
flowchart LR
    subgraph Pretraining ["① 事前学習 (Pre-training)"]
        BigData["大規模データ<br/>(数億〜数兆トークン/画像)"] --> BaseFM["事前学習済み基盤モデル<br/>(汎用的な知識・特徴を習得)"]
    end

    subgraph Transfer ["② 転移学習 (Transfer Learning)"]
        BaseFM --> Target["自社の新規タスク / ドメイン"]
        CustomData["自社の少量の独自データ<br/>(数十〜数万件)"] --> Target
        Target --> CustomModel["自社専用カスタムモデル<br/>(高精度・短時間・低コスト)"]
    end
```

#### ゼロからの学習 (Training from Scratch) vs 転移学習の比較 (試験重要)

| 比較項目 | ゼロからの学習 (Training from Scratch) | 転移学習 (Transfer Learning) |
| :--- | :--- | :--- |
| **必要なデータ量** | **膨大**（数十万〜数億件のデータが必要） | **少量**（数十〜数万件のデータで十分実用レベルに達する） |
| **計算コスト / 時間** | **極めて大きい**（数千台のGPU、数週間〜数ヶ月、莫大な費用） | **極めて小さい**（短時間・少数のコンピュートリソースで完了） |
| **過学習のリスク** | 自社データが少ない場合、激しい過学習が発生しやすい | 事前学習で汎用特徴を獲得済みのため、過学習を起こしにくい |
| **実装・運用の敷居** | モデル構造の設計やハイパーパラメータ調整が極めて困難 | 既存モデルの重みを出発点とするため、導入が容易 |

#### 転移学習の2大手法: 特徴抽出 vs ファインチューニング
1. **特徴抽出 (Feature Extraction)**:
    - 事前学習済みモデルの大部分（中間層）のパラメータを**凍結 (Freeze)** し、最終出力層（分類器ヘッドなど）のみを自社の新規データで学習させる手法。計算リソースが最小で済み、データが非常に少ない場合に有効。
2. **ファインチューニング (Fine-tuning)**:
    - 事前学習済みモデルの重み（一部または全部）の凍結を解除し、自社の新規データを用いて小さな学習率で微調整（再学習）する手法。自社タスクへの適合度を最大化できる。

#### AWSサービスにおける転移学習の実践

:::tip[Amazon Bedrock での転移学習の利用]
**Amazon Bedrock** では、インフラの構築やGPUの調達を一切行うことなく、サーバーレス環境で基盤モデルを活用した**転移学習**を直接実行できます。

- **ファインチューニング (Fine-tuning)**:
    - Amazon Titan Text、Meta Llama などの基盤モデルに対し、自社の**ラベル付きデータ（Prompt-Responseペア）** を用いて転移学習を実施。特定の出力フォーマット遵守や自社固有のタスク精度向上を実現します。
- **継続的な事前トレーニング (Continued Pre-training)**:
    - 自社の**ラベルなしテキストデータ（非構造化ドキュメント）** を用いて、基盤モデルに医療・金融・法律などの専門ドメイン知識を追加学習（ドメイン適応としての転移学習）させます。
- **プライバシー保護**:
    - 転移学習ジョブによって生成されたカスタムモデルは自社AWSアカウント内に安全に保持され、**学習データやカスタムモデルがAWSや第三者の基礎モデル再学習に利用されることは一切ありません**。
:::

- **その他のAWSサービスでの転移学習**:
    - **Amazon SageMaker JumpStart**: カタログから ResNet、BERT、Llama 等の事前学習済みモデルを選定し、GUIやPython SDKから自社データを用いた転移学習を実行可能。
    - **Amazon Rekognition Custom Labels**: わずか数十枚の画像をアップロードするだけで、内部の転移学習により自社特有のロゴや製品欠陥を検出する独自ビジョンモデルを構築可能。
    - **Amazon Comprehend Custom**: 自社固有のカテゴリ分類やエンティティ抽出を転移学習によってノーコード/ローコードで実現。

---

### 1.3 Amazon SageMaker のモデル構築アプローチ
Amazon SageMaker では、開発者のスキルセットや要件に応じて複数のモデル構築・選定手段が提供されています。

| 手法・機能 | 対象ユーザー / 特徴 | アルゴリズム選択の仕組み |
| :--- | :--- | :--- |
| **Amazon SageMaker Canvas** | ビジネスアナリスト (ノーコード) | データをアップロードするだけで、内部的にXGBoost等の最適モデルを全自動選定・学習 |
| **Amazon SageMaker Autopilot** | 市民データサイエンティスト / 開発者 (AutoML) | 表形式データの前処理・モデル選定（XGBoost, LightGBM, Linear等）を自動試行・比較し、パイプラインコードを自動生成 |
| **Amazon SageMaker JumpStart** | 機械学習エンジニア / 開発者 | 事前トレーニング済みオープンソースモデル（基盤モデル、XGBoost、ResNet等）をカタログから選択し数クリックでデプロイ |
| **SageMaker 組み込みアルゴリズム** | 機械学習エンジニア | コード不要でS3上のデータとハイパーパラメータを指定するだけで学習できる、AWS最適化済みの標準アルゴリズム群 |
| **カスタムモデル (BYOS / BYOC)** | 上級MLエンジニア | PyTorch, TensorFlow, Scikit-learn 等の自作スクリプト (Bring Your Own Script) や独自Dockerコンテナ (Bring Your Own Container) を持ち込んで学習・推論 |

### 1.4 SageMaker 主な組み込みアルゴリズム (Built-in Algorithms) 一覧
試験および実務で頻出の代表的組み込みアルゴリズムです。タスクの種類やデータの形式に応じた最適な選定が問われます。

| タスク分類 | アルゴリズム名 | 主な用途・特徴 | 試験対策キーワード |
| :--- | :--- | :--- | :--- |
| **表形式 / 分類・回帰** | **XGBoost** | 勾配ブースティング決定木。表形式（構造化データ）の分類・回帰タスクで最も標準的かつ高精度。欠損値にも強い。 | 表形式データ、高精度、勾配ブースティング木 |
| | **Linear Learner (線形学習機)** | 線形回帰（連続値予測）および二値・多クラス分類。大規模・高次元データでも高速に収束。 | 連続値予測、ベースラインモデル、高速学習 |
| | **Factorization Machines (FM)** | 疎（スパース）な高次元データに適した分類・回帰モデル。クリック率 (CTR) 予測やレコメンデーション。 | スパースデータ、レコメンド、クリック予測 |
| | **k-NN (k-Nearest Neighbors)** | k近傍法。特徴空間の距離に基づく分類・回帰。シンプルで解釈性が高い。 | 特徴空間の距離、ノンパラメトリック |
| **クラスタリング / 次元削減** | **K-Means** | データをk個のグループに自動分類する教師なしクラスタリング。顧客セグメンテーション等。 | ラベルなし、顧客グルーピング、クラスタリング |
| | **PCA (主成分分析)** | 多次元データを重要度順の低次元主成分に集約する次元削減手法。可視化や前処理に活用。 | 次元の呪い回避、特徴量圧縮、可視化 |
| **異常検知** | **Random Cut Forest (RCF)** | 多次元ストリーミングデータから急激なスパイクや外れ値を検出する教師なし決定木アルゴリズム。 | 外れ値検出、時系列ストリーム異常、教師なし |
| | **IP Insights** | IPv4アドレスとユーザーID等の関係性を学習し、不審なログインや不正アクセスを検知。 | 不審なIP、アカウント乗っ取り検知 |
| **時系列予測** | **DeepAR** | 複数の関連時系列データをRNN（リカレントニューラルネットワーク）で同時学習する需要予測アルゴリズム。 | 複数時系列、需要予測、在庫管理 |
| **テキスト / 自然言語** | **BlazingText** | Word2Vecの高速実装（単語ベクトル化）および高速テキスト分類。GPU/CPU対応。 | 高速テキスト分類、Word2Vec、文書分類 |
| | **Sequence-to-Sequence (seq2seq)** | 入力系列から出力系列を生成するエンコーダ・デコーダモデル。機械翻訳や要約。 | 機械翻訳、要約、系列変換 |
| **画像認識** | **Image Classification** | 画像全体にカテゴリラベルを割り当てるアルゴリズム（ResNetベース）。 | 画像全体のラベル付け、製品判別 |
| | **Object Detection** | 画像内の複数オブジェクトの位置（バウンディングボックス）とクラスを同時検出。 | バウンディングボックス、物体検出 |

### 1.5 グラフデータとグラフニューラルネットワーク (GNN / Neptune ML)
試験では、一般的な表形式やテキスト・画像とは異なる「ネットワーク関係性データ」を扱うディープラーニングとして **GNN (Graph Neural Networks)** および **Amazon Neptune ML** が知識問題として頻出します。

```mermaid
flowchart LR
    subgraph Traditional ["従来のML/DL"]
        T1["表形式: XGBoost 等"]
        T2["画像: CNN"]
        T3["系列/テキスト: RNN / Transformer"]
    end

    subgraph GraphData ["グラフ構造データ"]
        G1["ノード<br>(口座 / 端末 / ユーザー)"] --- E1["エッジ<br>(送金 / ログイン / 関係)"] --- G2["ノード<br>(IP / アドレス / 店舗)"]
    end

    subgraph GNNTarget ["GNN / Neptune ML の予測タスク"]
        GNN["グラフニューラルネットワーク (GNN)<br>メッセージパッシングで関係性を学習"]
        Task1["① ノード分類<br>(不正アカウント / ボット検知)"]
        Task2["② リンク予測<br>(友達・商品推薦 / 関係性発見)"]
        Task3["③ エッジ分類<br>(不正トランザクション検知)"]
        GNN --> Task1
        GNN --> Task2
        GNN --> Task3
    end

    GraphData --> GNN
```

| 項目 | 内容・試験対策の重要ポイント |
| :--- | :--- |
| **グラフデータの要素** | - **ノード (Node / 頂点)**: 人物、銀行口座、端末、IPアドレス、商品などのエンティティ<br />- **エッジ (Edge / 辺)**: 送金、フォロー、ログイン、購入などの関係性・接続 |
| **GNN の仕組み** | 各ノードが隣接ノードと情報を集約・伝播する「**メッセージパッシング (Message Passing)**」により、複数ホップにまたがる複雑なネットワーク構造を学習 |
| **主な予測タスク** | - **ノード分類 (Node Classification)**: ノードの属性・ラベル予測（例: 不正アカウントやボットの検知）<br />- **ノード回帰 (Node Regression)**: ノードの数値予測（例: ユーザーの信用スコア）<br />- **リンク予測 (Link Prediction / エッジ予測)**: ノード間に新しい関係が存在するかを予測（例: 友達推薦、商品推薦）<br />- **エッジ分類 (Edge Classification)**: エッジ自体の性質を予測（例: 送金取引が不正送金かどうかの判定） |
| **Amazon Neptune ML** | Amazon Neptune（フルマネージドグラフDB）上のデータに対し、**Deep Graph Library (DGL)** と **Amazon SageMaker** を統合してGNNモデルの学習・推論を自動実行する機能 |
| **頻出シナリオ** | 「口座・電話番号・端末ID・IPアドレスなどの複雑に絡み合う関係網から組織的金融詐欺・マネーロンダリングを検出したい」「知識グラフやソーシャルグラフを活用した高精度レコメンドを行いたい」 |

---

### 1.6 Amazon SageMaker の主要機能とMLライフサイクル支援 (Data Wrangler, Ground Truth, Clarify)

Amazon SageMaker は、機械学習および生成AIモデルのライフサイクル（データの準備、ラベリング、モデル構築・学習、評価・説明性、デプロイ）全体を包括的に支援する統合プラットフォームです。試験では、各機能の役割と使い分けが頻出します。

```mermaid
flowchart LR
    subgraph Prepare ["① データ準備 & ラベリング"]
        DW["Data Wrangler<br/>(ノーコード前処理)"]
        GT["Ground Truth<br/>(データラベリング)"]
    end
    
    subgraph Train ["② モデル構築 & 学習"]
        JS["JumpStart / Canvas<br/>(ファインチューニング: JSONL)"]
        BuiltIn["組み込みアルゴリズム"]
    end
    
    subgraph Evaluate ["③ 評価 & 説明性 & ガバナンス"]
        Clarify["SageMaker Clarify<br/>(バイアス検出・SHAP説明性)"]
        MC["Model Cards / Dashboard<br/>(ガバナンス・統合監視)"]
    end
    
    Prepare --> Train --> Evaluate
```

| 機能名 | 担当フェーズ | 主な機能と試験対策のポイント |
| :--- | :---: | :--- |
| **Amazon SageMaker Data Wrangler** | データ準備・前処理 | ・S3、Athena、Redshift、Snowflake等から数クリックでデータをインポート。<br />・**300種類以上の組み込み変換**（欠損値補完、One-Hotエンコーディング、外れ値除去、正規化等）を**ノーコード/ローコード**で視覚的に実行。<br />・データ品質やデータリーク（Data Leakage）、特徴量重要度を即座に可視化・レポート。<br />・前処理パイプラインを SageMaker Pipelines や Python コードとしてエクスポート可能。 |
| **Amazon SageMaker Ground Truth** | データラベリング | ・教師あり学習に必要な**高品質な正解ラベル付きデータセットを作成**するマネージドサービス。<br />・**ワーカーフォースの選択**: パブリック (Amazon Mechanical Turk)、プライベート (自社従業員・専門チーム)、AWS認定サードパーティベンダーから選択。<br />・**自動データラベリング (Active Learning)**: 人間がラベリングした少量データからモデルを自動学習させ、信頼度の高いデータは機械が自動ラベリングすることで**コストを最大70%削減**。<br />・画像（分類、物体検出バウンディングボックス、セグメンテーション）、テキスト（分類、NER）、動画、LLMのRLHF向け評価データに対応。 |
| **Amazon SageMaker Clarify** | 評価・説明性・バイアス | ・**バイアス検出**: 学習前の訓練データセットの偏り（特定属性の不均衡）および学習後のモデル予測におけるバイアスを定量測定。<br />・**説明可能性 (Explainability)**: ゲーム理論に基づく **SHAP (SHapley Additive exPlanations)** 値を算出し、各特徴量がモデルの予測結果に与えた影響度（寄与度）を可視化（ブラックボックスの解消）。<br />・基盤モデル（LLM）の出力に対する毒性、事実性、ハルシネーションの自動評価にも対応。 |
| **Amazon SageMaker Feature Store** | 特徴量管理 | ・機械学習の特徴量（Feature）を一元管理・共有・再利用するための専用リポジトリ。<br />・低レイテンシなリアルタイム推論向けの**オンラインストア**と、学習・バッチ推論向けの**オフラインストア (S3)** を提供し、学習と推論での特徴量の不整合（Training-Serving Skew）を防止。 |
| **Amazon SageMaker Model Registry / Pipelines** | MLOps・バージョン管理 | ・**Model Registry**: 学習済みモデルのバージョン管理、承認ステータス（Approved / Rejected）の管理、デプロイ自動化。<br />・**Pipelines**: データ前処理から学習・評価・モデル登録までのMLワークフローをCI/CDパイプラインとして自動化。 |
| **Amazon SageMaker Model Monitor** | 運用監視・ドリフト検知 | ・本番デプロイ後のエンドポイントを継続監視し、**データ品質ドリフト（入力データ分布の変化）**、**モデル品質ドリフト（予測精度の劣化）**、**バイアスドリフト**、**特徴量寄与度ドリフト**を自動検知してCloudWatchアラーム等で通知。 |
| **Amazon SageMaker Model Cards / Dashboard** | ガバナンス・統合可視化 | ・**Model Cards**: モデルの学習データ、意図したユースケース、評価指標、倫理的考慮事項を1つのカード形式で文書化・ガバナンス管理。<br />・**Model Dashboard**: デプロイされた全モデルを一元監視し、Model MonitorやClarifyで設定したアラート・違反状況を追跡。 |
| **Amazon SageMaker Unified Studio** | データ・ML・生成AI統合開発 | ・従来のML開発（SageMaker AI）だけでなく、**データ分析・SQL（Redshift, Athena, EMR, Glue）**、**生成AIアプリ開発（Amazon Bedrock連携）**、**データ＆AIガバナンス（DataZone統合）** を単一のWebベース開発環境に統合した次世代スタジオ。<br />・データエンジニア、データサイエンティスト、アナリスト、生成AI開発者が共通の「プロジェクト」単位で協業でき、ツールの乱立やデータサイロを解消。 |

#### Amazon SageMaker Unified Studio の全体像（従来の SageMaker Studio との違い）

次世代の Amazon SageMaker の中核として提供される **Amazon SageMaker Unified Studio** は、データ準備・分析から機械学習モデル開発、生成AIアプリケーション構築までを単一のガバナンス下で実行できる統合開発環境です。

```mermaid
flowchart TD
    subgraph UnifiedStudio ["Amazon SageMaker Unified Studio (単一Webベース統合開発環境)"]
        Project["プロジェクトベースの協業ワークスペース<br>(Jupyter Notebook / SQLエディタ / コードエディタ / Amazon Q支援)"]
        subgraph Pillars ["統合されるAWSサービス・機能"]
            Analytics["データ分析・ETL・レイクハウス<br>Amazon Redshift / EMR / AWS Glue / Athena / Iceberg"]
            ML["機械学習 (ML)<br>Amazon SageMaker AI (学習・微調整・デプロイ)"]
            GenAI["生成AIアプリ開発<br>Amazon Bedrock (FM・RAG・エージェント連携)"]
        end
        Gov["統合データ＆AIガバナンス (Amazon DataZone 基盤)<br>データカタログ / 検索・発見 / アクセス制御 / リネージ管理"]
        
        Project --> Analytics & ML & GenAI
        Analytics & ML & GenAI --> Gov
    end
```

| 比較項目 | Amazon SageMaker Studio (従来) | Amazon SageMaker Unified Studio (次世代統合環境) |
| :--- | :--- | :--- |
| **主な対象領域** | **機械学習 (ML) モデルの構築・学習・デプロイ・MLOps** に特化 | **データ分析・SQL・ETL・BI・機械学習 (ML)・生成AIアプリ開発** を横断的に統合 |
| **連携する主要サービス** | SageMaker AI 機能群（JumpStart, Data Wrangler, Pipelines 等） | SageMaker AI に加え、**Amazon Bedrock、Redshift、EMR、Glue、Athena、Amazon Q** を単一UIで統合利用 |
| **ガバナンス・データ発見** | MLモデル単位の管理（Model Registry / Model Cards 等） | **データカタログとガバナンス（DataZone 統合）** により、データ資産とAIモデルの発見・アクセス権限・リネージを一元管理 |
| **想定ユーザー** | 主にデータサイエンティスト、MLエンジニア | データエンジニア、データアナリスト、データサイエンティスト、生成AI開発者による**部門横断チーム協業** |

---

### 1.7 SageMaker / Bedrock におけるファインチューニングと教師ありデータの形式 (JSONL)

Amazon SageMaker（SageMaker JumpStart のLLM微調整等）や Amazon Bedrock で基盤モデルをファインチューニング（教師あり微調整: SFT - Supervised Fine-Tuning）する際、**学習データセットは JSON Lines (JSONL) 形式のファイルを用意することが標準要件**となります。

#### なぜ JSONL (JSON Lines) 形式なのか？
- **1行1レコードの独立性**: 各行が完全で独立した有効な JSON オブジェクトで構成されます。
- **ストリーミングと分散処理の最適化**: ファイル全体を一度にメモリへ展開することなく、数百万件規模の大規模データを1行ずつストリーミング読み込み・並列分散学習できます。ファイルの一部に不備があっても他の行に影響を与えません。

#### JSONL 形式の具体的なデータスキーマ例

1. **Prompt-Completion 形式（単一ターン・テキスト生成モデル向け）**:
```jsonl
{"prompt": "以下の製品レビューの感情を分類してください: '画面が非常に綺麗で動作もサクサクです。'", "completion": "ポジティブ"}
{"prompt": "以下の製品レビューの感情を分類してください: 'バッテリーの持ちが悪く、1日持ちません。'", "completion": "ネガティブ"}
{"prompt": "次の文章を要約してください: 'Amazon SageMaker は、機械学習モデルの開発、トレーニング、デプロイを支援するフルマネージドサービスです。'", "completion": "SageMaker はMLモデル開発・学習・デプロイを支援するAWSマネージドサービス。"}
```

2. **Messages / Converse 形式（マルチターン対話・チャットモデル向け: Claude 3 等）**:
```jsonl
{"system": "あなたは丁寧なカスタマーサポートAIです。", "messages": [{"role": "user", "content": "返品の手続きを教えてください。"}, {"role": "assistant", "content": "かしこまりました。ご注文番号をお伺いできますでしょうか。"}]}
```

3. **指示チューニング（Instruction Tuning）用のスキーマ**:
```jsonl
{"instruction": "次のタスクを実行してください。", "input": "契約書ドラフトの第3条を要約してください。", "output": "第3条要約: 秘密保持義務は契約終了後3年間存続する。"}
```

:::tip[試験頻出ポイント: SageMaker / Bedrock ファインチューニングのデータ要件]
- **ファイル形式**: 基盤モデルのファインチューニングでは **JSON Lines (JSONL)** 形式（拡張子 `.jsonl`）で Amazon S3 に配置します（単一の巨大なJSON配列 `[{...}, {...}]` はそのままでは使用できません）。
- **データ内容**: 教師あり学習のため、**「プロンプト（入力）」と「正解レスポンス（期待される出力）」のペア**が必須です。
- **バリデーションデータ**: 過学習を監視するため、訓練用 (`train.jsonl`) と検証用 (`val.jsonl`) の2つのファイルをS3バケットに用意するのがベストプラクティスです。
:::

---

### 1.8 Amazon SageMaker の推論オプションの使い分け (Inference Options)

学習済みモデルを本番環境にデプロイして推論（予測）を実行する際、Amazon SageMaker ではトラフィック特性・レイテンシ要件・ペイロードサイズ・メモリ/GPU 要件に応じて **4つの推論オプション** が提供されています。AIF-C01 試験ではシナリオや制約条件（メモリ上限、GPU要否、ペイロードサイズ、コールドスタート許容有無など）に応じた最適な推論方式の選択が頻出します。

```mermaid
flowchart TD
    Q1{"永続エンドポイントによる<br>オンライン推論が必要？"}
    Q1 -->|"いいえ (S3一括オフライン処理)"| Batch["バッチ変換<br>(Batch Transform)<br>GB〜TB級 / 完了後自動終了"]
    Q1 -->|"はい"| Q2{"ペイロードが 6 MB 超<br>または処理時間が 60 秒超？"}
    Q2 -->|"はい (最大 1 GB / 最大 1 時間)"| Async["非同期推論<br>(Asynchronous Inference)<br>内部キュー / S3出力 / 0スケール可"]
    Q2 -->|"いいえ (低レイテンシ・60秒以内)"| Q3{"トラフィックが断続的かつ<br>CPUのみ・メモリ 6 GB 以内・<br>コールドスタート許容可？"}
    Q3 -->|"はい"| Serverless["サーバーレス推論<br>(Serverless Inference)<br>メモリ 1〜6 GB / 最大 4 MB / 0スケール"]
    Q3 -->|"いいえ (常時稼働・GPU必要・厳格低遅延)"| Realtime["リアルタイム推論<br>(Real-time Inference)<br>CPU・GPU選択可 / 最大 6 MB"]
```

#### 4つの推論オプション詳細比較（スペック・メモリ・制約一覧）

| 推論オプション | 計算リソース・メモリ上限 | ペイロード上限 / タイムアウト | スケーリング・コールドスタート | 主な仕組みと最適なユースケース |
| :--- | :--- | :--- | :--- | :--- |
| **リアルタイム推論**<br />(Real-time Inference) | **インスタンスタイプ依存**<br />CPU / **GPU** / AWS Inferentia 等を自由に選択可能（大規模モデル向け大容量メモリ可） | 最大 **6 MB** /<br />最大 **60 秒** | ・最小1インスタンス**常時稼働**（ゼロスケール不可）<br />・オートスケーリング対応<br />・**コールドスタートなし** | HTTPS API 経由でミリ秒単位の同期レスポンスを返却。複数モデルを集約する **マルチモデルエンドポイント (MME)** や A/B テストにも対応。<br />**用途**: ECサイトの即時商品推薦、決済時の不正検知など、**低レイテンシかつ持続的なトラフィック**。 |
| **サーバーレス推論**<br />(Serverless Inference) | **CPU のみ（GPU 非対応）**<br />メモリは **1 GB〜6 GB** の6段階から選択<br />(`1024 / 2048 / 3072 / 4096 / 5120 / 6144 MB`)<br />※メモリ量に応じて vCPU が自動割当 | 最大 **4 MB** /<br />最大 **60 秒** | ・完全自動スケール（最大同時実行数 200 / エンドポイント）<br />・アイドル時は **0 に自動縮小（アイドル課金なし）**<br />・**コールドスタートあり**（※Provisioned Concurrency で軽減可） | インフラ管理不要・実行時間とデータ量の従量課金。<br />**用途**: **断続的・予測不能なトラフィック**やアイドル時間が長い軽量モデル（CPU・6 GB メモリ以内）でコストを最小化したい場合。 |
| **非同期推論**<br />(Asynchronous Inference) | **インスタンスタイプ依存**<br />CPU / **GPU** / AWS Inferentia 等を選択可能（大規模モデル・大容量メモリ可） | 最大 **1 GB** /<br />最大 **1 時間** | ・オートスケーリング対応<br />・キューが空の間は **インスタンス数 0 にスケールイン可能**<br />・0 からの復帰時は起動遅延あり | 入力を S3 に配置し、リクエストを**内部キュー**で非同期処理。結果を S3 に保存し、完了・失敗を **Amazon SNS** で通知可能。<br />**用途**: **大容量ペイロード**（高解像度動画・大型医療画像等）や**数分〜数十分かかる長時間処理**、GPU が必要だがアイドル時は0に縮小したい準リアルタイム処理。 |
| **バッチ変換**<br />(Batch Transform) | **インスタンスタイプ・台数依存**<br />CPU / **GPU** 選択可（複数インスタンスで分散並列処理） | **GB〜TB 級**のデータセット全体 /<br />数時間〜数日 | ・エンドポイントを作成せず**ジョブとして実行**<br />・処理完了後に**インスタンスを自動終了** | S3 上の大規模データセットを一括でオフライン推論し、結果を S3 に出力。<br />**用途**: **リアルタイム性が不要な定期バッチ処理**（例: 毎晩の全顧客解約スコア算出、大量文書の一括分類）。 |

:::tip[試験対策のポイント: メモリ・GPU・サイズ上限の覚え方]
- **サーバーレス推論の制約に注意**: メモリは **1 GB〜6 GB**（6段階）で **CPU のみ（GPU 非対応）**、ペイロード上限は **4 MB**。LLM などの **GPU や大容量メモリが必要なモデルには使用できない**。
- **アイドル時に 0 へスケールイン（コスト削減）できるのは 2 つ**: 軽量・短時間・CPU のみなら **サーバーレス推論**、大容量ペイロード（最大 1 GB）・長時間処理（最大 1 時間）・GPU 利用が必要なら **非同期推論**。
- **ペイロード上限の比較**: サーバーレス (**4 MB**) ＜ リアルタイム (**6 MB**) ＜ 非同期 (**1 GB**) ＜ バッチ変換 (**GB〜TB 級**)。
:::

---

### 1.9 医療・ヘルスケア特化型 AWS AI/ML サービス (AWS for Health)

医療・ヘルスケア・ライフサイエンス分野では、専門的な医学用語の高精度な認識だけでなく、**HIPAA（医療保険の携行性と責任に関する法律）適格**や **PHI（保護対象保健情報: Protected Health Information）** の厳格な保護が求められます。AWS は汎用 AI サービス（Transcribe や Comprehend 等）とは別に、医療データ・臨床ワークフローに特化したフルマネージドサービス群を提供しています。

```mermaid
flowchart LR
    subgraph ClinicalVoice ["① 診察会話・音声データ"]
        Voice["医師・患者の診察音声 /<br>医師の口述筆記"]
        Voice -->|"文字起こし＋生成AI臨床ノート"| HS["AWS HealthScribe<br>(生成AI / 根拠参照付き要約)"]
        Voice -->|"医療専門用語のテキスト化"| TM["Amazon Transcribe Medical<br>(医療音声認識 STT)"]
    end

    subgraph ClinicalText ["② 非構造化医療テキスト"]
        Text["電子カルテ (EHR) /<br>医師所見 / 退院サマリー"] --> CM["Amazon Comprehend Medical<br>(病名・薬剤・PHI抽出 /<br>ICD-10-CM・RxNorm・SNOMED CT)"]
    end

    subgraph HealthData ["③ 医療データ統合・画像・ゲノム基盤"]
        HL["AWS HealthLake<br>(HL7 FHIR R4 データストア /<br>NLP構造化・SageMaker ML連携)"]
        HI["AWS HealthImaging<br>(DICOM 医用画像 /<br>ペタバイト保管・サブ秒配信)"]
        HO["AWS HealthOmics<br>(ゲノム・オミクス解析 /<br>創薬・個別化医療)"]
    end

    HS & TM & CM --> HL
```

#### 主要な医療・ヘルスケア特化型 AWS サービス一覧

| サービス名 | カテゴリ | 主な機能・対応規格 | 試験対策キーワード・ユースケース |
| :--- | :---: | :--- | :--- |
| **AWS HealthScribe** | **生成AI /<br />臨床ノート作成** | ・音声認識と**生成AI**を組み合わせ、医師と患者の診察会話から**自動文字起こしと構造化された臨床ノート（主訴、現病歴、評価・治療計画等の要約）**を生成。<br />・話者分離（医師／患者）、臨床的に重要な発話と雑談の分類に対応。<br />・生成された臨床ノートの各項目が**元の文字起こしのどの発話に基づくかを紐づけるトレーサビリティ機能（根拠参照）**を備え、医師の事実確認（HITL）とハルシネーション軽減を支援。<br />・HIPAA 適格、顧客データが基盤モデルの再学習に利用されない。 | 診察会話の音声から**臨床ノートを自動生成**、生成AIによる医師の事務負担軽減、**元発話への根拠参照（トレーサビリティ）** |
| **Amazon Transcribe Medical** | **医療音声認識<br />(STT / ASR)** | ・医師の口述筆記（ディクテーション）や診察会話の音声を、プライマリケア・循環器科・腫瘍学・放射線科などの**診療科別医療用語**に対応して高精度にテキスト化。<br />・リアルタイムストリーミングおよびバッチ文字起こし、話者分離に対応（HIPAA 適格）。 | 医療音声の**正確な文字起こし（テキスト化）のみ**、電子カルテへの音声入力、口述筆記の自動化 |
| **Amazon Comprehend Medical** | **医療特化型 NLP** | ・電子カルテ、医師の所見、臨床試験レポートなどの**非構造化医療テキスト**から、病状・薬剤・投薬量・頻度・検査・処置・解剖学的部位を自動抽出。<br />・**PHI（保護対象保健情報）の検出**により匿名化・コンプライアンス保護を支援。<br />・抽出した医療概念を国際標準コード体系（**ICD-10-CM**［疾病分類］、**RxNorm**［薬剤］、**SNOMED CT**［臨床用語］）へ自動マッピング（Ontology Linking）。 | 非構造化カルテからの**病名・薬剤・PHI 抽出**、標準医療コード（**ICD-10-CM / RxNorm / SNOMED CT**）への紐づけ |
| **AWS HealthLake** | **医療データストア /<br />FHIR・ML分析** | ・複数システムに散在する構造化・非構造化の医療データを国際標準規格 **HL7 FHIR (R4)** 形式で統合・保存・クエリできるフルマネージドデータストア（HIPAA 適格）。<br />・取り込んだ非構造化テキストを内蔵 NLP で自動的にタグ付け・構造化し、患者の診療履歴を時系列で統合。<br />・**Amazon SageMaker** や QuickSight と連携し、疾病予測や集団健康管理（Population Health）の ML 分析を実行可能。 | **FHIR 形式**での電子カルテ・医療データ統合、時系列の患者データ検索、SageMaker 連携による疾病予測 |
| **AWS HealthImaging** | **医用画像管理<br />(DICOM)** | ・CT、MRI、X線、超音波などの **DICOM** 形式の医用画像をペタバイト規模で低コストに一元保存・変換・分析（HIPAA 適格）。<br />・**サブ秒（1秒未満）の低レイテンシ**で画像をストリーミング表示でき、画像診断 AI（SageMaker 等）への高速データ供給にも対応。 | **DICOM 医用画像**（CT / MRI / X線）の大規模保存、低レイテンシ配信、医用画像 AI ワークフロー |
| **AWS HealthOmics** | **ゲノム・オミクス<br />解析** | ・ゲノム（DNA/RNA）、トランスクリプトームなどの**オミクス（バイオインフォマティクス）データ**専用のストレージ、大規模並列解析ワークフロー（WDL / Nextflow / CWL 対応）、バリアントストアを提供（HIPAA 適格）。<br />・創薬研究や個別化医療（Precision Medicine）、バイオインフォマティクス ML モデル開発を加速。 | **ゲノム・マルチオミクスデータ**の保管・大規模解析、バイオインフォマティクス、創薬・個別化医療 |

:::tip[試験対策のポイント: 医療特化型サービスの使い分け]
- **診察会話（音声）→ 文字起こし＋生成AIによる構造化された臨床ノート作成（根拠リンク付き）** 👉 **AWS HealthScribe**
- **医療音声・口述筆記 → 高精度なテキスト書き起こし（文字起こしのみ）** 👉 **Amazon Transcribe Medical**
- **既存の非構造化医療テキスト → 病名・薬剤・PHI 抽出、ICD-10-CM / RxNorm / SNOMED CT 紐づけ** 👉 **Amazon Comprehend Medical**
- **病院間の医療データを HL7 FHIR 形式で統合・検索・ML 分析** 👉 **AWS HealthLake**
- **CT / MRI などの DICOM 医用画像の大規模保存・高速配信** 👉 **AWS HealthImaging**
- **DNA / RNA などのゲノム・オミクスデータ解析** 👉 **AWS HealthOmics**
:::

---

## 2. AWSサービス利用時の課金目安（コストガイド）

第1分野で扱う「マネージドAIサービス（Amazon Comprehend / Amazon Rekognition等）」は、**完全従量課金**かつ**AWS無料利用枠（Free Tier）**が充実しています。

| サービス | 無料利用枠 (サインアップから12ヶ月間) | 無料枠超過後の従量課金単価 (東京リージョン目安) | 本ハンズオン実施時の概算費用 |
| :--- | :--- | :--- | :--- |
| **Amazon Comprehend** | 50,000 ユニット/月 (1ユニット = 100文字) | 1ユニットあたり **\$0.0001** (最初の1,000万ユニットまで) | **\$0.00 (無料枠内)**<br/>枠外でも10回実行で約 \$0.001 (約0.15円) |
| **Amazon Rekognition** | 5,000 画像/月 | 1,000画像あたり **\$1.00** (\$0.001 / 画像) | **\$0.00 (無料枠内)**<br/>枠外でも10枚分析で約 \$0.01 (約1.5円) |
| **Amazon S3** | 5 GBの標準ストレージ | \$0.025 / GB / 月 | 1MB程度のアップロードで **\$0.0001 未満** |

:::warning[課金に関する重要注意点]
- **Amazon SageMaker Canvas や Studio ノートブック** を利用する場合、インスタンス稼働時間（例: `ml.t3.medium` で約 \$0.05/時、Canvas セッション約 \$1.90/時）に応じた時間課金が発生します。
- 試験対策として基本概念とAPI動作を検証する目的であれば、常時稼働インスタンスが不要な **Amazon Comprehend** や **Amazon Rekognition** のマネージドAPIを利用するのが最も安全で低コストです。
:::

---

## 3. ハンズオン実践: AWSマネジメントコンソール操作手順

ここでは、自然言語処理の代表的マネージドAIサービスである **Amazon Comprehend** を使い、テキストの感情分析（Sentiment Analysis）および個人情報（PII: Personally Identifiable Information）の検出をコンソール上で体験します。

### 【準備】事前確認
1. AWSアカウントにログインします。
2. 画面右上のリージョン選択で **[東京 (ap-northeast-1)]** または **[バージニア北部 (us-east-1)]** を選択します。
3. IAMユーザーに `ComprehendReadOnly` または `ComprehendFullAccess` 権限が付与されていることを確認します（管理者権限 AdministratorAccess があればそのまま実行可能）。

---

### 【操作手順 1】リアルタイム感情分析の実行
1. コンソール上部の検索バーに `Comprehend` と入力し、**[Amazon Comprehend]** サービス画面を開きます。
2. 左側のナビゲーションメニューから **[リアルタイム分析 (Real-time analysis)]** を選択します。
3. **[入力テキスト (Input text)]** エリアに以下のテスト文を入力します：
    ```text
    この新製品は操作がとても簡単で、カスタマーサポートの対応も素晴らしく大満足です！ただし、バッテリーの持ち時間だけは少し改善の余地があると感じました。
    ```
4. 入力言語が `日本語 (Japanese)` であることを確認します。
5. **[分析 (Analyze)]** ボタンをクリックします。

```
[画面イメージ / 入力と出力の流れ]
Input: "この新製品は操作がとても簡単で..."
  ↓
[Analyze ボタン押下]
  ↓
Output タブ:
- 感情 (Sentiment): Positive (85%), Mixed (14%), Neutral (1%), Negative (0%)
- キーフレーズ (Key phrases): "新製品", "操作", "カスタマーサポートの対応", "大満足", "バッテリーの持ち時間"
```

### 【操作手順 2】結果の検証
- **感情 (Sentiment) タブ**:
    - 全体的な感情（Positive, Negative, Neutral, Mixed）とその信頼度スコア（0〜100%）を確認します。
- **エンティティ (Entities) タブ**:
    - テキスト中の固有名詞（人名、組織名、場所、日付など）が自動識別されていることを確認します。
- **PII (個人情報) タブ**:
    - 電話番号やメールアドレス、氏名などのプライバシー情報が含まれている場合、それを検出・マスキングできる機能を確認します（第4分野・第5分野の責任あるAI・セキュリティにも直結します）。

---

## 4. ハンズオン実践: AWS CLI 操作手順

AWS CLI を利用して、Comprehend による感情分析 API (`DetectSentiment`) を実行する手順です。

### 【準備】CLI環境の確認
ターミナル（またはブラウザ上の AWS CloudShell）を開き、認証情報を確認します。

```bash
# AWS CLI のバージョン確認
aws --version

# 現在の認証アイデンティティの確認
aws sts get-caller-identity
```

### 【コマンド実行】感情分析 APIの呼び出し
以下のコマンドを実行します。

```bash
# 日本語テキストの感情分析を実行
aws comprehend detect-sentiment \
    --region ap-northeast-1 \
    --language-code ja \
    --text "AWSのAIサービスは環境構築が不要ですぐに利用開始できるため、開発効率が劇的に向上しました。"
```

### 【レスポンス検証】
成功すると、以下のような JSON レスポンスが返却されます。

```json
{
    "Sentiment": "POSITIVE",
    "SentimentScore": {
        "Positive": 0.9984128475189209,
        "Negative": 0.0001021458298782818,
        "Neutral": 0.001402324065566063,
        "Mixed": 0.00008268252713605762
    }
}
```

- `Sentiment`: 最も確率の高い判定ラベル（`POSITIVE`, `NEGATIVE`, `NEUTRAL`, `MIXED`）
- `SentimentScore`: 4つの感情分類それぞれの信頼度スコア（合計が 1.0 に近似）

---

## 5. 片付け（クリーンアップ手順）

リソースの消し忘れによる課金を防ぐための片付け手順です。

1. **Amazon Comprehend**:
    - 今回実行した「リアルタイム分析（コンソール）」および「`detect-sentiment`（CLI）」は、**同期型リクエストの完全従量課金**です。
    - 常駐インスタンスやエンドポイントは作成されないため、**明示的な停止・削除操作は不要**です。リクエストを送信しない限り追加の課金は一切発生しません。
2. **S3 バケット（もし自前で作成・アップロードした場合）**:
    ```bash
    # 不要になったバケットの削除（バケット名をご自身のものに置き換えてください）
    aws s3 rb s3://<your-test-bucket-name> --force
    ```
3. **SageMaker インスタンスの確認（注意）**:
    - 本ハンズオン外で SageMaker Studio や Canvas、Notebook インスタンスを起動した場合は、必ずコンソールから **[Stop]** または **[Delete]** してください。

---

## 6. 試験対策の重要ポイントまとめ

:::tip[試験頻出ポイント]
- **マネージドAIサービスの選定**:
    - 画像認識・物体検出・顔認識・コンテンツモデレーション → **Amazon Rekognition**
    - テキストの感情分析・キーフレーズ抽出・言語検出・PII検出 → **Amazon Comprehend**
    - ドキュメント/PDFからのテキスト・表・フォームデータの抽出 → **Amazon Textract**（OCR以上の構造化抽出）
    - 音声からテキスト変換 → **Amazon Transcribe**
    - テキストから自然な音声合成 → **Amazon Polly**
- **医療・ヘルスケア特化型サービスの選定 (すべて HIPAA 適格)**:
    - 診察会話（音声）から文字起こし＋**生成AIで構造化された臨床ノート（元発話への根拠参照付き）**を自動作成 → **AWS HealthScribe**
    - 医師の口述筆記・診察音声を医療専門用語対応で高精度にテキスト化（文字起こしのみ） → **Amazon Transcribe Medical**
    - 非構造化医療テキスト（カルテ・所見等）から病名・薬剤・**PHI** を抽出し標準医療コード（**ICD-10-CM / RxNorm / SNOMED CT**）へ紐づけ → **Amazon Comprehend Medical**
    - 医療データを **HL7 FHIR** 形式で統合・保存・時系列検索・SageMaker ML 分析 → **AWS HealthLake**
    - **DICOM** 医用画像（CT / MRI / X線）の大規模保存・サブ秒配信 → **AWS HealthImaging**
    - ゲノム（DNA/RNA）・マルチオミクスデータの保存・大規模解析 → **AWS HealthOmics**
- **アルゴリズム選定の定番パターン**:
    - 表形式データでの高精度な予測（分類/回帰） → **XGBoost**
    - 疎（スパース）な高次元データでのクリック率予測・推薦 → **Factorization Machines (FM)**
    - ストリーミングデータからの外れ値・スパイク検知 → **Random Cut Forest (RCF)**
    - 複数商品の関連時系列需要予測 → **DeepAR**
    - ラベルなしデータの自動グループ化 → **K-Means**
    - グラフ構造データ・関係性網からの不正検知やリンク予測 → **Amazon Neptune ML (GNN: グラフニューラルネットワーク)**
- **SageMaker 主要機能の役割分担**:
    - ノーコードでのデータ前処理・特徴量変換・データ品質分析 → **Amazon SageMaker Data Wrangler**
    - 人手＋機械学習（Active Learning）によるデータラベリング・正解データセット作成 → **Amazon SageMaker Ground Truth**
    - 学習前後のバイアス検出・SHAP値による説明可能性の可視化 → **Amazon SageMaker Clarify**
    - データ分析（Redshift/Glue/EMR/Athena）・ML・生成AI（Bedrock）を単一のガバナンス下で統合開発 → **Amazon SageMaker Unified Studio**
- **SageMaker 推論オプションの使い分け**:
    - 低レイテンシ・常時稼働・GPU/大容量メモリ利用可（最大 6 MB / 60 秒） → **リアルタイム推論**
    - 断続的トラフィック・アイドル時0課金・**CPUのみ・メモリ 1〜6 GB**（最大 4 MB / 60 秒、コールドスタート許容） → **サーバーレス推論**
    - 大容量ペイロード（最大 **1 GB**）・長時間処理（最大 **1 時間**）・GPU可・アイドル時0スケール可 → **非同期推論**
    - リアルタイム不要な S3 大規模データの一括オフライン推論 → **バッチ変換 (Batch Transform)**
- **SageMaker / Bedrock ファインチューニングのデータ要件**:
    - 教師あり微調整用のデータセットは、必ず **JSON Lines (JSONL)** 形式（各行に独立した `{"prompt": "...", "completion": "..."}`）で Amazon S3 に配置する。
- **学習アプローチ（ゼロから学習 vs 転移学習）の選択**:
    - 自社のデータセットが少なく、迅速かつ低コストに高精度なモデルを構築したい → **転移学習 (Transfer Learning)**
    - **Amazon Bedrock** では、サーバーレスで基盤モデルに対する転移学習（ファインチューニング、継続事前学習）を容易に実行可能。
- **モデル評価指標の使い分け**:
    - **Precision (適合率)**: 「陽性と予測したもののうち、本当に陽性だった割合」。偽陽性（誤検出）のコストが大きい場合に重視（例: 迷惑メールフィルタ）。
    - **Recall (再現率)**: 「実際の陽性のうち、正しく陽性と予測できた割合」。偽陰性（見逃し）のコストが大きい場合に重視（例: 難病のスクリーニング検査、不正検知）。
    - **F1 Score**: Precision と Recall の調和平均。クラス不均衡データでの総合評価に有効。
:::

:::warning[引っかけポイント]
- **ゼロからの学習 (Scratch) vs 転移学習**:
    - 「自社データが数百〜数千件程度しかないが、ディープラーニングモデルを開発したい」というシナリオでゼロからの学習を選ぶのは誤り。膨大なデータと計算コストが必要となるため、**事前学習済みモデルを用いた転移学習 (Amazon Bedrock や SageMaker JumpStart)** を選択するのが定石。
- **Textract vs Rekognition**: 画像内の単なるテキスト読み取りや身分証・請求書からのデータ抽出は `Amazon Textract`。画像内の人物・物体・シーン・不適切画像の検出は `Amazon Rekognition`。
- **Comprehend vs Translate**: 感情分析やエンティティ抽出は `Comprehend`。異なる言語間の翻訳は `Amazon Translate`。
- **HealthScribe vs Transcribe Medical vs Comprehend Medical**:
    - 診察音声から**生成AIで構造化された臨床ノート（要約＋根拠リンク）**まで自動生成するのは `AWS HealthScribe`。
    - 医療音声を正確に**文字起こし（テキスト化）するだけ**なら `Amazon Transcribe Medical`。
    - すでにテキスト化されたカルテ・医師所見から**病名・薬剤・PHI 抽出や ICD-10-CM / RxNorm マッピング**を行うのは `Amazon Comprehend Medical`。
- **ファインチューニング用データのファイル形式**:
    - CSV形式や単一のJSON配列（`[{...}, {...}]`）はファインチューニングの入力として不可。ストリーミングと分散処理に対応した **JSON Lines (JSONL: `.jsonl`)** 形式を用意する。
- **Data Wrangler vs Ground Truth vs Clarify**:
    - データクリーニングや前処理・変換を行うのは `Data Wrangler`。
    - 正解ラベルの付与（注釈付け）を行うのは `Ground Truth`。
    - バイアスの測定やSHAPによる説明可能性分析を行うのは `Clarify`。
- **Canvas vs Autopilot vs 組み込みアルゴリズム**:
    - コードを一切書かないビジネスユーザー向け → **Amazon SageMaker Canvas**
    - 最適な前処理やアルゴリズム探索を自動化したい（AutoML） → **Amazon SageMaker Autopilot**
    - S3のデータとハイパーパラメータ指定で最適化済みコンテナを実行 → **SageMaker 組み込みアルゴリズム**
- **サーバーレス推論のメモリ・GPU制約**:
    - サーバーレス推論は **CPU のみ（GPU 非対応）** かつ **メモリ上限 6 GB（1〜6 GB の6段階）**、ペイロード上限 **4 MB** という制約があります。「GPU が必要な大規模モデルでアイドル時に 0 スケールしたい」場合はサーバーレス推論ではなく **非同期推論** を選択します。
:::

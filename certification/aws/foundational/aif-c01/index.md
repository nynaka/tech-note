---
title: "AWS Certified AI Practitioner (AIF-C01) 学習まとめ"
description: "AWS Certified AI Practitioner (AIF-C01) の試験概要、出題範囲、学習資料、用語集、公式リソースをまとめたトップページ"
#sidebar_position: 0
---

AWS Certified AI Practitioner (AIF-C01) 学習まとめ
===

AWS Certified AI Practitioner (AIF-C01) は、人工知能 (AI)、機械学習 (ML)、および生成AI (Generative AI) の基本概念と、AWSの各種AIサービスおよび責任あるAI利用に関する基礎知識を証明する認定資格です。

---

## 1. AIプラクティショナーの概要

### 資格の位置づけ
AWS認定資格体系において、**Cloud Practitioner (CLF) と同じ「Foundational（基礎）レベル」**に位置づけられています。
特定の開発スキルやコーディング経験がなくても受験可能であり、エンジニアだけでなく、ビジネス職（企画・営業・マネジメント層）を含む幅広い方を対象としています。

```mermaid
flowchart TD
    subgraph Foundational ["Foundational (基礎)"]
        CLF["Cloud Practitioner (CLF-C02)"]
        AIF["AWS Certified AI Practitioner (AIF-C01)"]
    end

    subgraph Associate ["Associate (設計・運用)"]
        SAA["Solutions Architect Associate"]
        MLA["Machine Learning Engineer Associate (MLA-C01)"]
        OtherAssoc["Developer / SysOps"]
    end

    AIF -.-> MLA
```

### 試験基本情報

| 項目 | 内容 |
| :--- | :--- |
| **試験コード** | AIF-C01 |
| **認定レベル** | 基礎 (Foundational) |
| **試験時間** | 85分 |
| **問題数** | 65問（スコア対象50問、採点対象外の検証問題15問） |
| **出題形式** | 択一選択式（4択中1つ選択）、複数回答式（5択中2つ選択など） |
| **合格基準点** | 100〜1,000点中 **700点以上**（スケールドスコア方式） |
| **受験料** | 75 USD（税別） ※他のAWS認定合格者向け50%割引バウチャー適用可能 |
| **受験方法** | ピアソンVUE テストセンター または オンライン受験 |
| **前提条件** | なし（AWSクラウドの基礎やITリテラシーがあると望ましい） |

:::tip[試験時間の追加（ESL+30）について]
英語ネイティブではない受験者が英語で受験する場合、事前に「ESL +30 MINUTES」（30分の試験時間延長）を申請できます（日本語で受験する場合は対象外です）。
:::

---

## 2. 試験内容と出題範囲

### ドメイン（試験分野）別の出題比率

| ドメイン | 分野名 | 比率 | 学習資料 | 用語集 |
| :---: | :--- | :---: | :--- | :--- |
| **第1分野** | AIおよび機械学習の基礎 (Fundamentals of AI and ML) | **20%** | [第1分野 学習資料](topics/domain1-ai-ml-fundamentals/index.md) | [第1分野 用語集](glossary/domain1-ai-ml-fundamentals.md) |
| **第2分野** | 生成AIの基礎 (Fundamentals of Generative AI) | **24%** | [第2分野 学習資料](topics/domain2-generative-ai/index.md) | [第2分野 用語集](glossary/domain2-generative-ai.md) |
| **第3分野** | 基盤モデルの応用 (Applications of Foundation Models) | **28%** | [第3分野 学習資料](topics/domain3-foundation-models/index.md) | [第3分野 用語集](glossary/domain3-foundation-models.md) |
| **第4分野** | ガイドラインに沿った責任あるAI (Guidelines for Responsible AI) | **14%** | [第4分野 学習資料](topics/domain4-responsible-ai/index.md) | [第4分野 用語集](glossary/domain4-responsible-ai.md) |
| **第5分野** | AIソリューションにおけるセキュリティ、コンプライアンス、ガバナンス | **14%** | [第5分野 学習資料](topics/domain5-security-compliance/index.md) | [第5分野 用語集](glossary/domain5-security-compliance.md) |
| **合計** | | **100%** | | |

### 各分野の主要なトピックとキーワード

- **[第1分野: AI/MLの基礎 (20%)](topics/domain1-ai-ml-fundamentals/index.md)**（👉 [学習資料](topics/domain1-ai-ml-fundamentals/index.md) / [用語集](glossary/domain1-ai-ml-fundamentals.md)）

    - **学習の種類**: 教師あり学習 (Supervised)、教師なし学習 (Unsupervised)、強化学習 (Reinforcement Learning)、転移学習 (Transfer Learning)
    - **タスク分類**: 分類 (Classification)、回帰 (Regression)、クラスタリング (Clustering)、異常検知 (Anomaly Detection)
    - **MLライフサイクル**: データ収集・前処理、モデル選定、トレーニング、評価 (Evaluation)、デプロイ、モニタリング
    - **主要MLサービス**: Amazon SageMaker (Unified Studio: データ・ML・生成AI統合環境, Data Wrangler: 前処理, Ground Truth: ラベリング, Clarify: バイアス・説明性, Canvas / Autopilot, Feature Store, Model Monitor, Model Registry)
    - **SageMaker推論オプション**: リアルタイム推論、サーバーレス推論、非同期推論、バッチ変換 (Batch Transform)
    - **モデル評価指標**: Accuracy (正解率)、Precision (適合率)、Recall (再現率)、F1スコア、ROC-AUC、過学習 (Overfitting) / 未学習 (Underfitting)

- **[第2分野: 生成AIの基礎 (24%)](topics/domain2-generative-ai/index.md)**（👉 [学習資料](topics/domain2-generative-ai/index.md) / [用語集](glossary/domain2-generative-ai.md)）

    - **生成AIの基本概念**: 識別モデル (Discriminative) と生成モデル (Generative) の違い、基盤モデル (Foundation Models: FM)、大規模言語モデル (LLM)、マルチモーダルモデル
    - **主要アーキテクチャ**: Transformer、Self-Attention、トークン (Tokens)、コンテキストウィンドウ、埋め込み (Embeddings)
    - **推論制御パラメータ**: Temperature、Top-P、Top-K、Max Tokens、Stop Sequences
    - **モデル最適化と推論形態**: 知識蒸留 (Knowledge Distillation / Model Distillation)、量子化 (Quantization)、オンデマンド推論 vs プロビジョンドスループット vs バッチ推論
    - **生成AIの課題**: ハルシネーション (幻覚)、バイアス、データ漏洩、著作権問題、プロンプトインジェクション

- **[第3分野: 基盤モデルの応用 (28%)](topics/domain3-foundation-models/index.md)**（👉 [学習資料](topics/domain3-foundation-models/index.md) / [用語集](glossary/domain3-foundation-models.md)）

    - **モデル適応手法**:
        - **プロンプトエンジニアリング**: Zero-shot、Few-shot、Chain of Thought (CoT)、システムプロンプト
        - **RAG (検索拡張生成)**: ベクトル検索（セマンティック検索）、ハイブリッド検索、エンベディング (Embeddings)、チャンキング戦略
        - **ファインチューニング (Fine-tuning)**: 事後学習、PEFT (LoRAなど)、タスク適応
        - **継続的な事前トレーニング (Continued Pre-training)**: ラベルなしデータによるドメイン適応
        - **事前学習 (Pre-training)**: ゼロからのモデル学習（コストと計算資源の観点）
    - **主要AWSサービス**:
        - **Amazon Bedrock**: API経由のFM利用、Playground、ナレッジベース (Knowledge Bases)、エージェント (Agents / AgentCore)、ガードレール (Guardrails)、モデル評価、モデルカスタマイズ、モデル蒸留 (Model Distillation)、クロスリージョン推論、Prompt Management / Bedrock Flows (プロンプトチェーン)
        - **Amazon SageMaker**: Unified Studio（データ分析・ML・生成AI統合環境）、Studio、JumpStart、Canvas（ノーコードML）、Data Wrangler（データ前処理）、Ground Truth（ラベリング）、Clarify（バイアス・説明性）
        - **AWS AI サービス**: Amazon Quick (AIワークスペース / BI・リサーチ・業務自動化)、Kiro (仕様駆動エージェント型AI IDE / CLI)、Strands Agents (モデル駆動型AIエージェントSDK)、Amazon Q (Business / Developer / in QuickSight)、Amazon Transcribe (音声認識)、Polly (音声合成)、Rekognition (画像・動画分析)、Comprehend (自然言語処理)、Textract (OCR)、Translate (翻訳)、Lex (対話ボット)、Kendra (検索)、Fraud Detector (不正検知)、Neptune ML (グラフ機械学習・不正検知)

- **[第4分野: 責任あるAI (14%)](topics/domain4-responsible-ai/index.md)**（👉 [学習資料](topics/domain4-responsible-ai/index.md) / [用語集](glossary/domain4-responsible-ai.md)）

    - **責任あるAIの8つのコアディメンション (AWS Responsible AI)**:
        - **公平性 (Fairness)**: バイアス検出・軽減と包括性の促進
        - **説明可能性 (Explainability)**: 推論根拠の理解・評価（SHAP, LIME）
        - **プライバシーとセキュリティ (Privacy and Security)**: PII (個人識別情報) およびモデルの保護
        - **安全性 (Safety)**: 有害コンテンツ・悪意ある誤用の防止
        - **制御可能性 (Controllability)**: 監視・介入・オーバーライド（ヒューマンインザループ / Amazon A2I）
        - **真実性と堅牢性 (Veracity and Robustness)**: ハルシネーション抑制と異常入力・敵対的攻撃への耐性
        - **ガバナンス (Governance)**: AIサプライチェーン全体のポリシー・説明責任・監査体制
        - **透明性 (Transparency)**: AI利用の事実・仕様・限界の開示（AWS AI Service Cards, Model Cards）
    - **関連AWSツール**:
        - **Amazon Bedrock Guardrails**: 有害コンテンツフィルタリング、拒否トピック、PIIマスキング、コンテキストグラウンディングチェック（Grounding / Relevance）
        - **Amazon SageMaker Clarify**: バイアス検出およびモデルの説明可能性
        - **Amazon SageMaker Model Cards / AWS AI Service Cards**: 自社構築モデルのガバナンス管理とAWSマネージドAIサービスの透明性ドキュメント

- **[第5分野: セキュリティとガバナンス (14%)](topics/domain5-security-compliance/index.md)**（👉 [学習資料](topics/domain5-security-compliance/index.md) / [用語集](glossary/domain5-security-compliance.md)）

    - **AI固有の脅威・攻撃手法**: ジェイルブレイク (Jailbreaking)、データポイゾニング (Data Poisoning)、モデル反転攻撃 (Model Inversion)、プロンプトインジェクション (直接的・間接的)、メンバーシップ推論、モデル抽出攻撃
    - **アクセス制御と暗号化**: AWS IAM (最小権限の原則)、AWS KMS (保管時・転送時データの暗号化)、VPCエンドポイント / AWS PrivateLink (プライベートアクセス)
    - **コンプライアンス・監査・データガバナンス**: AWS CloudTrail (API呼出ログ)、Bedrock Model Invocation Logging (推論入出力ログ)、Amazon CloudWatch、AWS Config、AWS Audit Manager、AWS Artifact、SageMaker ML Lineage Tracking (MLリネージ追跡)、Amazon DataZone (データカタログ・データリネージ・データガバナンス)、AWS Lake Formation
    - **脅威検知・データ保護**: Amazon GuardDuty、Amazon Macie (機密データ検出)
    - **責任共有モデルとスコーピングマトリックス**: AI/MLにおけるAWSと顧客の責任範囲、AWS 生成 AI セキュリティスコーピングマトリックス（Scope 1〜5）、Bedrockにおけるデータプライバシー方針

### 参考技術リファレンス (基礎知識の補強)

試験の前提知識となる機械学習および深層学習、強化学習のアルゴリズムや前処理、評価指標の体系的なまとめです。

- **[機械学習 (ML) 基礎](resource/ml/index.md)**: 伝統的MLアルゴリズム（回帰、木モデル、SVM等）、データ前処理、OptunaによるHPO、評価指標
- **[ディープラーニング (DL) 基礎](resource/dl/index.md)**: DNN/CNN/RNN/Transformer/GAN/拡散モデル、DL特有の前処理、タスク別モデル評価指標
- **[強化学習 (RL) 基礎](resource/rl/index.md)**: ML/DLとの違い、MDP、主要RLアルゴリズム（Q学習、DQN、PPO、SAC等）、モデル評価手法、AWS DeepRacer / RLHF

---

## 3. 公式資料・リンク

試験対策を始めるにあたり、必ず確認すべき一次情報です。

| リソース | 説明 | リンク |
| :--- | :--- | :--- |
| **AWS 認定公式ページ** | 試験の全体像、スケジュール、FAQ | [AWS Certified AI Practitioner 公式](https://aws.amazon.com/jp/certification/certified-ai-practitioner/) |
| **AWS 公式模擬試験** | AWS公式の無料練習問題セット（20問・日本語対応）。出題形式や難易度の把握に最適 | [Official Practice Question Set: AWS Certified AI Practitioner (AIF-C01 - 日本語)](https://skillbuilder.aws/learn/4URFGY63KV/official-practice-question-set-aws-certified-ai-practitioner--aifc01--/WEEPD3Z1VF) |
| **試験ガイド (Exam Guide)** | 出題範囲、対象トピック、非対象トピックが網羅された最重要資料 | [試験ガイド (PDF)](https://d1.awsstatic.com/training-and-certification/docs-ai-practitioner/AWS-Certified-AI-Practitioner_Exam-Guide.pdf) |
| **AWS Skill Builder** | AWS公式のオンライントレーニングポータル | [AWS Skill Builder](https://explore.skillbuilder.aws/) |
| **AWS ドキュメント (Bedrock)** | 最頻出サービスであるAmazon Bedrockの公式ドキュメント | [Amazon Bedrock ドキュメント](https://docs.aws.amazon.com/bedrock/) |

---

## 4. 学習コンテンツ

### 4.1 公式コンテンツ (AWS Skill Builder / Black Belt・無料)

AWSが提供する公式の無料学習コース・動画・ハンズオン教材です。

| 対象分野 | コース・動画名 | 提供元 | 時間目安 | リンク |
| :--- | :--- | :--- | :---: | :--- |
| **全分野共通**<br />実践ハンズオン | **AWS SimuLearn / Cloud Quest: Generative AI**（ゲーム感覚でAIサービスを体験） | AWS Skill Builder | 随時 | [Cloud Quest 公式](https://aws.amazon.com/training/digital/aws-cloud-quest/) / [Skill Builder](https://explore.skillbuilder.aws/learn/course/external/view/elearning/19597/aws-cloud-quest-generative-ai-practitioner) |
| **第1分野**<br />AI/MLの基礎 | **Fundamentals of Machine Learning and Artificial Intelligence** | AWS Skill Builder | 約1.5時間 | [Skill Builder で受講](https://explore.skillbuilder.aws/learn/course/external/view/elearning/17926/fundamentals-of-machine-learning-and-artificial-intelligence) |
| **第1分野**<br />AI/MLの基礎 | **AWS の言語系 AI サービス【AWS Black Belt】（Amazon Comprehend 等）** | AWS Japan 公式 YouTube | 約45分 | [YouTube で視聴](https://www.youtube.com/watch?v=BLregKUjhi4) |
| **第1分野**<br />AI/MLの基礎 | **AWS Black Belt Online Seminar - Amazon Rekognition (Part1 基礎編)** | AWS Japan 公式ブログ / 資料 | 約45分 | [資料 PDF](https://pages.awscloud.com/rs/112-TZM-766/images/AWS-Black-Belt_2023_Amazon-Rekognition-Part1-Basic_0614_v1.pdf) |
| **第2分野**<br />生成AIの基礎 | **Amazon Bedrock Getting Started (日本語字幕対応)** | AWS Skill Builder | 約1時間 | [Skill Builder で受講](https://explore.skillbuilder.aws/learn/course/external/view/elearning/17763/amazon-bedrock-getting-started) |
| **第2分野**<br />生成AIの基礎 | **Generative AI Learning Plan for Decision Makers** | AWS Skill Builder | 約2時間 | [Skill Builder で受講](https://explore.skillbuilder.aws/learn/learning_plan/view/100/generative-ai-learning-plan-for-decision-makers) |
| **第2分野**<br />生成AIの基礎 | **AWS Black Belt Online Seminar - Amazon Bedrock Overview (サービス概要)** | AWS Japan 公式 YouTube | 約50分 | [YouTube で視聴](https://www.youtube.com/watch?v=b8uReUdJBfM) |
| **第3分野**<br />基盤モデルの応用 | **Building Generative AI Applications with Amazon Bedrock** | AWS Skill Builder | 約1.5時間 | [Skill Builder で受講](https://explore.skillbuilder.aws/learn/course/external/view/elearning/18520/building-generative-ai-applications-with-amazon-bedrock) |
| **第3分野**<br />基盤モデルの応用 | **Amazon Bedrock Knowledge Bases and RAG** | AWS Skill Builder | 約1時間 | [Skill Builder で受講](https://explore.skillbuilder.aws/learn/course/external/view/elearning/18386/amazon-bedrock-knowledge-bases-and-rag) |
| **第3分野**<br />基盤モデルの応用 | **AWS Black Belt Online Seminar - Amazon Bedrock Knowledge Bases** | AWS Japan 公式 YouTube | 約45分 | [YouTube で視聴](https://www.youtube.com/watch?v=aR-5fF10gFk) |
| **第4分野**<br />責任あるAI | **Responsible AI on AWS (日本語字幕対応)** | AWS Skill Builder | 約1時間 | [Skill Builder で受講](https://explore.skillbuilder.aws/learn/course/external/view/elearning/18507/responsible-ai-on-aws) |
| **第4分野**<br />責任あるAI | **Guardrails for Amazon Bedrock Getting Started** | AWS Skill Builder | 約30分 | [Skill Builder で受講](https://explore.skillbuilder.aws/learn/course/external/view/elearning/18797/guardrails-for-amazon-bedrock-getting-started) |
| **第5分野**<br />セキュリティとガバナンス | **Security and Governance for Generative AI** | AWS Skill Builder | 約1時間 | [Skill Builder で受講](https://explore.skillbuilder.aws/learn/course/external/view/elearning/19451/security-and-governance-for-generative-ai) |
| **第5分野**<br />セキュリティとガバナンス | **AWS Security Fundamentals (Japanese)** | AWS Skill Builder | 約2時間 | [Skill Builder で受講](https://explore.skillbuilder.aws/learn/course/external/view/elearning/44/aws-security-fundamentals-japanese-nihongo-ban) |

### 4.2 サードパーティー学習コンテンツ

より体系的な解説や、多数の練習問題を解きたい場合に活用できるリソースです。

#### オンライン講座・問題集

- **[Udemy](https://www.udemy.com/)**
    - **Stephane Maarek 氏の講座**:
        - *[Ultimate AWS Certified AI Practitioner AIF-C01](https://www.udemy.com/course/aws-ai-practitioner-certified/)*: 網羅的なスライド講義とハンズオン。
        - *[Practice Exams: AWS Certified AI Practitioner](https://www.udemy.com/course/practice-exams-aws-certified-ai-practitioner-aif-c01/)*: 複数回分の模擬試験。
    - 各種日本語の対策講座・問題集（[Udemy 検索: `AWS AI Practitioner`](https://www.udemy.com/courses/search/?q=AWS+AI+Practitioner)）

- **[CloudTech (クラウドテック)](https://kws-cloud-tech.com/)**
    - 日本語によるAWS特化型学習プラットフォーム。AIF-C01対応の模擬問題や解説が随時追加。

- [FujiCert AWS AI Practitioner](https://fujicert.jp/aws-ai-practitioner)  
    アカウントを作成すると確認メールが送信され、メールアドレスを認証するとログインできるようになる仕組みだが、認証後のリダイレクト先 URL が「`http://localhost:3000`」なので、必ずエラー画面が表示される。  
    気にせずにトップ画面に戻り、ログインすると認証が通るようになる。

#### 書籍・テキスト
- **徹底攻略 AWS Certified AI Practitioner 教科書（インプレス / 黒本シリーズなど）**
    - 各出版社から順次刊行されている日本語の紙書籍・電子書籍。体系的に基礎をインプットするのに適しています。

#### 技術ブログ・体験記
- **[DevelopersIO (クラスメソッド)](https://dev.classmethod.jp/)**
    - 合格体験記、サービス別解説記事（Bedrock、SageMaker各機能の深掘り記事が豊富）。
- **[Qiita](https://qiita.com/) / [Zenn](https://zenn.dev/)**
    - 受験者の合格体験記、重要単語まとめ、おすすめ勉強法などの最新レポート。

---

## 5. おすすめの学習ステップ

```mermaid
flowchart LR
    Step1["① 基礎固め<br/>・試験ガイド確認<br/>・Skill Builder受講<br/>・用語理解"] --> Step2["② サービス理解<br/>・Bedrock / SageMaker<br/>・責任あるAI<br/>・セキュリティ"]
    Step2 --> Step3["③ 問題演習<br/>・公式サンプル/練習問題<br/>・Udemy等の模試<br/>・弱点補強"]
    Step3 --> Step4["④ 直前仕上げ<br/>・用語/評価指標の再確認<br/>・時間配分確認<br/>・本番受験"]
```

1. **Step 1: 全体像の把握と用語のインプット**
    - 公式試験ガイドを読み、ドメインごとの配分を確認する。
    - 機械学習の基礎用語（適合率・再現率、過学習など）と生成AIの基礎用語（トークン、RAG、ファインチューニングなど）を整理する。
2. **Step 2: AWSサービスの役割整理**
    - Amazon Bedrock の各機能（Playground, Knowledge Bases, Agents, Guardrails, Model Evaluation, モデルカスタマイズ）の違いを明確にする。
    - 従来のAWS AIサービス（Rekognition, Textract, Transcribe等）のユースケースを押さえる。
3. **Step 3: 責任あるAI & セキュリティの理解**
    - ハルシネーション対策、バイアス軽減、SageMaker Clarify、Bedrock Guardrailsの役割を整理する。
    - 責任共有モデルとデータ暗号化・アクセス制御のベストプラクティスを把握する。
4. **Step 4: 模擬問題演習と復習**
    - Skill Builderの公式練習問題セット（20問）を解く。
    - Udemy等の模擬試験を解き、間違えた問題の解説と関連ドキュメントを読み込んで知識の穴を埋める。

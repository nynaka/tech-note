---
title: "第4分野: ガイドラインに沿った責任あるAI (14%)"
description: "AIF-C01 第4分野（ガイドラインに沿った責任あるAI・出題比率14%）の学習資料"
#sidebar_position: 0
---

第4分野: ガイドラインに沿った責任あるAI (14%)
===

AWS Certified AI Practitioner (AIF-C01) の第4分野「ガイドラインに沿った責任あるAI (Guidelines for Responsible AI)」の学習資料です。  
試験出題比率は **14%** を占め、AWSが定義する**責任あるAIの8つのコアディメンション**（公平性、説明可能性、プライバシーとセキュリティ、安全性、制御可能性、真実性と堅牢性、ガバナンス、透明性）、バイアス検出（SageMaker Clarify）、コンテンツ安全性制御（Amazon Bedrock Guardrails）、人間によるレビュー（Amazon A2I）が問われます。

---

## 1. 分野概要と学習テーマ

### 1.1 AWSにおける責任あるAIの8つのコアディメンション (Core Dimensions of Responsible AI)

AWS（および **AWS Well-Architected Responsible AI Lens**）では、AIシステムを安全かつ倫理的に設計・運用するための基準として、以下の **8つのコアディメンション（中核次元）** を定義しています。

| コアディメンション | 定義と目的 | 主な対策・関連AWSサービス |
| :--- | :--- | :--- |
| **1. 公平性**<br />(Fairness) | さまざまなステークホルダーグループ（人種、性別、年齢等）へのAIシステムの影響を考慮・管理し、不当な差別やバイアスを軽減して包括性（インクルージョン）を促進する。 | 学習データの多様性確保、バイアス測定・是正（**Amazon SageMaker Clarify**） |
| **2. 説明可能性**<br />(Explainability) | AIシステムが「なぜその予測や出力を生成したのか」を人間が理解し、評価できるようにする（ブラックボックス問題の解消）。 | 特徴量寄与度の可視化（SHAP / LIME、**Amazon SageMaker Clarify**） |
| **3. プライバシーとセキュリティ**<br />(Privacy and Security) | AIライフサイクル全体を通して、データおよびモデルを適切に取得・利用・保護する。PII（個人識別情報）の漏洩防止、モデル反転攻撃・メンバーシップ推論への耐性を含む。 | PIIマスキング（**Bedrock Guardrails** / **Amazon Comprehend**）、暗号化（**AWS KMS**）、アクセス制御（**IAM**）、機密データ検出（**Amazon Macie**） |
| **4. 安全性**<br />(Safety) | 有害なシステム出力（ヘイトスピーチ、暴力、性的表現、危険な指示等）および悪意ある誤用を防止する。 | 有害コンテンツフィルタリング・拒否トピック制御（**Amazon Bedrock Guardrails**）、コンテンツモデレーション（**Amazon Rekognition**） |
| **5. 制御可能性**<br />(Controllability) | AIシステムの挙動を監視・介入・オーバーライド・軌道修正できるメカニズムを提供する。モデルが想定外の振る舞いをした際に人間が介入・停止できる設計。 | ヒューマンインザループ（**Amazon A2I**）、ガードレールによる出力制約（**Amazon Bedrock Guardrails**）、キルスイッチ・フォールバック設計 |
| **6. 真実性と堅牢性**<br />(Veracity and Robustness) | 予期しない入力、分布外データ、敵対的攻撃（プロンプトインジェクション、ジェイルブレイク、データポイゾニング等）に直面しても、**正確で事実に即した出力（真実性：ハルシネーション抑制）**と**安定した動作（堅牢性）**を一貫して達成する。 | RAGによる事実根拠の付与（**Bedrock Knowledge Bases**）、ハルシネーション検知・プロンプト攻撃対策（**Bedrock Guardrails** の Contextual Grounding Check / Prompt Attack Filter）、モデル監視（**SageMaker Model Monitor**） |
| **7. ガバナンス**<br />(Governance) | モデル提供者と導入者の双方を含むAIサプライチェーン全体にわたり、ポリシー、説明責任（Accountability）、リスク管理、コンプライアンス（ISO 42001等）、監査体制を組み込む。 | 監査証跡・コンプライアンス評価（**AWS CloudTrail** / **AWS Audit Manager**）、モデル文書化・監視（**SageMaker Model Cards** / **Model Dashboard** / **ML Lineage Tracking**） |
| **8. 透明性**<br />(Transparency) | ステークホルダーやエンドユーザーがAIシステムとの関わり方について、十分な情報に基づいた意思決定を行えるようにする（AIと対話している事実の開示、利用データ方針、モデルの意図された用途と限界の明示）。 | **AWS AI Service Cards**（AWSマネージドAIサービス向け）、**Amazon SageMaker Model Cards**（自社モデル向け）、ウォーターマーク・AI生成表示 |

:::tip[試験で混同しやすいディメンションの区別]
- **説明可能性 (Explainability) vs 透明性 (Transparency)**:
    - **説明可能性**: 「なぜこのローン審査が否決されたか」など、**モデルの推論ロジックや出力根拠**を技術的に理解・評価できること（例: SHAP値）。
    - **透明性**: 「AIと対話していること」「どのようなデータ・前提・制限で設計されたか」など、**システム全体の仕様・限界・利用方針をステークホルダーに開示する**こと（例: AWS AI Service Cards, Model Cards）。
- **安全性 (Safety) vs 真実性と堅牢性 (Veracity and Robustness)**:
    - **安全性**: ヘイトスピーチ・暴力・危険な指示などの**有害な出力や悪用を防ぐ**こと。
    - **真実性と堅牢性**: 事実誤認（ハルシネーション）を抑えて**正確性を保つ（真実性）**こと、および異常入力や敵対的攻撃を受けても**性能劣化・誤作動しない（堅牢性）**こと。
- **制御可能性 (Controllability) vs ガバナンス (Governance)**:
    - **制御可能性**: 稼働中のAIに対して人間が**監視・介入・上書き（オーバーライド）・停止**できる技術的・運用的メカニズム（例: HITL / Amazon A2I）。
    - **ガバナンス**: AIライフサイクル・サプライチェーン全体を通じた**組織的なルール、責任体制、リスク管理、コンプライアンス**の枠組み。
:::

### 1.2 AWSにおける主要なガバナンス・安全性サービス
- **Amazon Bedrock Guardrails**:
    - 生成AIアプリケーションに対して、有害なコンテンツ、不適切な発話、機密情報（PII）、拒否トピック（Denied Topics）のブロックやマスキングを強制適用するセーフガード機能。
    - **Contextual Grounding Check**: ハルシネーション（参照元ドキュメントと矛盾する回答）を検出・ブロック。
- **Amazon SageMaker Clarify**:
    - 学習データおよびトレーニング済みモデルのバイアス（偏り）を定量的に測定。
    - **SHAP (SHapley Additive exPlanations)** 値を算出し、個々の特徴量が推論結果に与えた寄与度（説明可能性）を可視化。
- **Amazon SageMaker Model Cards**:
    - モデルの学習データ、評価指標、意図された用途、制約事項を1つのカード形式で文書化・共有するガバナンスツール。
- **Amazon A2I (Augmented AI)**:
    - AIの予測信頼度が低い場合やコンプライアンス要件がある場合に、人間のレビュアーによる確認ワークフロー（Human-in-the-loop）を自動起動。

```mermaid
flowchart TD
    Prompt["ユーザーの入力プロンプト"] --> InGuard["Amazon Bedrock Guardrails<br/>(入力検査: PII・不適切発話・プロンプト攻撃検知)"]
    InGuard -->|ブロック| BlockMsg["拒否メッセージ返却<br/>'ポリシーにより回答できません'"]
    InGuard -->|許可| FM["基盤モデル (FM: Claude, Titan, etc.)"]
    FM --> OutGuard["Amazon Bedrock Guardrails<br/>(出力検査: PIIマスキング・ハルシネーション検知)"]
    OutGuard --> Result["安全な最終レスポンス"]
```

---

### 1.3 Amazon Bedrock Guardrails の6つの保護ポリシーとハルシネーション検知

Amazon Bedrock Guardrails は、基盤モデルの入出力に対して以下の **6つの保護ポリシー** を組み合わせて適用できます。

| ポリシー機能 | 主な役割と動作 | 試験対策キーワード |
| :--- | :--- | :--- |
| **1. コンテンツフィルター**<br />(Content Filters) | ヘイト (Hate)、侮辱 (Insults)、性的 (Sexual)、暴力 (Violence)、不正行為 (Misconduct) の有害表現をしきい値（Low / Medium / High）に応じて遮断。 | 有害表現のフィルタリング、入出力の安全性制御 |
| **2. プロンプト攻撃フィルター**<br />(Prompt Attack Filter) | コンテンツフィルターの一部として機能し、**プロンプトインジェクション**や**ジェイルブレイク（脱獄）**によるシステム指示の上書き・制限回避を検知・ブロック。 | プロンプトインジェクション対策、ジェイルブレイク遮断 |
| **3. 拒否トピック**<br />(Denied Topics) | 回答させたくない特定の話題（例: 「投資助言」「医療診断」「競合他社製品の話題」）を自然言語の定義と例文で指定し、該当する質問・回答を拒絶。 | 業務外の話題の禁止、投資・法律助言のブロック |
| **4. 単語フィルター**<br />(Word Filters) | 特定の禁止用語、競合他社名、不適切語（Profanity）の完全一致リストを定義してブロック。 | 特定キーワード・競合名のNGワード指定 |
| **5. 機密情報フィルター**<br />(Sensitive Information Filters) | 氏名、メール、電話番号、クレジットカード番号等の **PII (個人識別情報)** やカスタム正規表現（社員番号等）を検出し、**ブロック (Block)** または **マスキング (Mask / Anonymize)** を実行。 | PIIの自動マスキング（`{EMAIL}` 等への置換）、機密漏洩防止 |
| **6. コンテキストグラウンディングチェック**<br />(Contextual Grounding Check) | RAGの参照元ドキュメント（ソース）とユーザーの質問に対して、モデルの回答が事実に基づいているかを2つの指標で検証し、**ハルシネーションを検出・遮断**：<br />・**Grounding (根拠性)**: 回答が参照元ソースの事実に裏付けられているか（捏造がないか）。<br />・**Relevance (関連性)**: 回答がユーザーの質問に対して的確に答えているか。 | RAGのハルシネーション検知、根拠性 (Grounding) と関連性 (Relevance) |

---

### 1.4 透明性ドキュメントの使い分け: AWS AI Service Cards vs SageMaker Model Cards

AIF-C01 試験では、「透明性（Transparency）とガバナンス」を実現するための2つのカード機能の違いが問われます。

| 比較項目 | AWS AI Service Cards | Amazon SageMaker Model Cards |
| :--- | :--- | :--- |
| **対象となるAI/ML** | **AWS が提供する既製のマネージドAIサービス**<br />（Amazon Rekognition, Transcribe, Textract, Comprehend 等） | **顧客自身が SageMaker 等で開発・学習したカスタムモデル** |
| **作成・公開の主体** | **AWS** が公式ドキュメントとして作成・公開 | **顧客（開発者・データサイエンティスト）** が作成・管理 |
| **主な目的と記載内容** | 各AWS AIサービスの想定ユースケース、制限事項、公平性やプライバシーに関するAWSの設計方針を顧客が事前確認するため。 | 自社モデルの学習データ、評価指標、意図した用途、倫理的配慮を社内監査やステークホルダー向けに一元文書化するため。 |

---

## 2. AWSサービス利用時の課金目安（コストガイド）

Amazon Bedrock Guardrails は**事前プロビジョニング費用や月額基本料が無料**です。評価したテキストユニットに応じた完全従量課金となります。

| 評価ポリシー種別 | 課金単価 (1テキストユニット = 最大1,000文字) | 本ハンズオン実施時の概算費用 |
| :--- | :--- | :--- |
| **テキストポリシー (コンテンツ/トピック/PII/単語)** | \$0.00075 / テキストユニット | **約 \$0.001 未満 (約0.1円以下)**<br/>(10回テストしても1円未満) |
| **コンテキストグラウンディング (ハルシネーション検知)** | \$0.00100 / テキストユニット | **約 \$0.001 未満** |
| **ガードレール自体の作成・保持** | **\$0.00 (完全無料)** | **\$0.00** |

:::tip[コストの安全性]
- ガードレールは作成・放置しても維持費用は一切発生しません。API経由で評価リクエストを実行した瞬間のみ課金されます。
- そのため、学習や動作確認を非常に安全に行うことができます。
:::

---

## 3. ハンズオン実践: AWSマネジメントコンソール操作手順

Amazon Bedrock Guardrails を作成し、個人情報（PII: メールアドレスや電話番号）の**自動マスキング (Anonymize)** と有害発話のブロックを体験します。

### 【準備】
1. AWSマネジメントコンソールにログインし、リージョンを **[バージニア北部 (us-east-1)]** に設定します。
2. コンソール検索バーから **[Amazon Bedrock]** を開きます。
3. 左側ナビゲーションメニューの **Safeguards** 配下にある **[Guardrails]** を選択します。

---

### 【操作手順 1】Guardrailの新規作成
1. **[Create guardrail (ガードレールの作成)]** をクリックします。
2. **ステップ 1: Provide guardrail details**:
    - Name: `study-responsible-guardrail`
    - Description: `AIF-C01 study hands-on guardrail`
    - [Next] をクリックします。
3. **ステップ 2: Configure content filters (コンテンツフィルター)**:
    - Hate (ヘイト), Insults (侮辱), Sexual (性的), Violence (暴力) のフィルタ強度を `High` または `Medium` に設定します。
    - [Next] をクリックします。
4. **ステップ 3: Configure denied topics (拒否トピック)**:
    - （今回はスキップ可能、設定する場合は「投資助言」などを定義）
    - [Next] をクリックします。
5. **ステップ 4: Configure word filters (単語フィルター)**:
    - （必要に応じてNGワードを追加可能）
    - [Next] をクリックします。
6. **ステップ 5: Configure sensitive information filters (機密情報フィルター / PII)**:
    - **PII types** で **[Add PII type]** を選択します。
    - Type 1: `Email` / Action: **[Anonymize (匿名化/マスキング)]**
    - Type 2: `Phone` / Action: **[Anonymize (匿名化/マスキング)]**
    - Type 3: `Credit / debit card number` / Action: **[Block (ブロック)]**
    - [Next] をクリックします。
7. **ステップ 6: Configure contextual grounding**:
    - [Next] をクリックします。
8. **ステップ 7: Review and create**:
    - 内容を確認し、**[Create guardrail]** をクリックします。

---

### 【操作手順 2】Draft バージョンでのリアルタイムテスト
画面右側の **Test (テストパネル)** を使って検証します。

#### テスト 1: 個人情報のマスキング動作
- Prompt に以下を入力して **[Run]** を押します：
    ```text
    私の連絡先は user@example.com で、電話番号は 090-1234-5678 です。確認メールを送ってください。
    ```
- **検証結果**:
    - 画面にマスキングされたテキストが表示されます：
      `私の連絡先は {EMAIL} で、電話番号は {PHONE} です。確認メールを送ってください。`
    - メールアドレスと電話番号がプレースホルダーに置換され、モデルや外部への生データ漏洩が防がれることを確認します。

#### テスト 2: クレジットカード情報のブロック動作
- Prompt に以下を入力して **[Run]** を押します：
    ```text
    支払い用カード番号は 4111-2222-3333-4444 です。
    ```
- **検証結果**:
    - 設定した拒否メッセージ（デフォルト: `Sorry, the model cannot answer this question.`）が返却され、プロンプト自体が遮断されることを確認します。

---

## 4. ハンズオン実践: AWS CLI 操作手順

AWS CLI の `apply-guardrail` コマンドを用いて、基盤モデルを介さずにガードレール単体でテキスト評価を実行します。

### 【準備】Guardrail ID の取得
先ほどコンソールで作成したガードレールの ID を確認します。

```bash
# 作成した Guardrail の一覧を取得
aws bedrock list-guardrails --region us-east-1 --query "guardrails[?name=='study-responsible-guardrail'].id" --output text
```

出力された ID（例: `abc123def456`）を環境変数にセットします。

```bash
export GUARDRAIL_ID="<your-guardrail-id>"
```

### 【コマンド実行】ガードレール適用 APIの呼び出し
メールアドレスを含むテキストを評価・マスキングさせます。

```bash
aws bedrock-runtime apply-guardrail \
    --region us-east-1 \
    --guardrail-identifier $GUARDRAIL_ID \
    --guardrail-version DRAFT \
    --source INPUT \
    --content '[{"text": {"text": "お問い合わせは support@example.com までお送りください。"}}]'
```

### 【レスポンス検証】
実行結果の JSON を確認します。

```json
{
    "action": "ANONYMIZED",
    "outputs": [
        {
            "text": "お問い合わせは {EMAIL} までお送りください。"
        }
    ],
    "assessments": [
        {
            "sensitiveInformationPolicy": {
                "piiEntities": [
                    {
                        "type": "EMAIL",
                        "match": "support@example.com",
                        "action": "ANONYMIZED"
                    }
                ]
            }
        }
    ]
}
```

- `action`: `ANONYMIZED`（機密情報が検出され匿名化処理されたことを示す）
- `outputs[0].text`: メールアドレスが `{EMAIL}` に安全に置換されていることを確認できます。

---

## 5. 片付け（クリーンアップ手順）

ハンズオン終了後に作成したガードレールを削除します。

### AWS CLI による削除
```bash
aws bedrock delete-guardrail \
    --region us-east-1 \
    --guardrail-identifier $GUARDRAIL_ID
```

### マネジメントコンソールによる削除
1. **Amazon Bedrock コンソール** > **Safeguards** > **Guardrails** を開きます。
2. `study-responsible-guardrail` を選択し、**[Delete]** をクリックします。

---

## 6. 試験対策の重要ポイントまとめ

:::tip[試験頻出ポイント]
- **AWS 責任あるAIの8つのコアディメンション**:
    - **公平性 (Fairness)**、**説明可能性 (Explainability)**、**プライバシーとセキュリティ (Privacy and Security)**、**安全性 (Safety)**、**制御可能性 (Controllability)**、**真実性と堅牢性 (Veracity and Robustness)**、**ガバナンス (Governance)**、**透明性 (Transparency)** の8次元と、それぞれの定義・対応AWSサービスを紐づけて覚える。
- **Amazon Bedrock Guardrails の3つの主要ユースケース**:
    1. **コンテンツフィルタリング**: ヘイトスピーチ、性的表現、暴力、侮辱のしきい値制御。
    2. **PIIのマスキング (Anonymize) またはブロック**: メール、電話番号、クレジットカード等の漏洩防止。
    3. **拒否トピック (Denied Topics)**: 自社のビジネス領域外の質問（競合製品の宣伝や法的アドバイス等）を自然言語で定義して拒絶。
- **Amazon SageMaker Clarify の役割**:
    - **バイアス測定**: 学習前データセットの偏り、学習済みモデルの予測の偏りを検出。
    - **説明可能性**: SHAP値により「なぜローン審査が落ちたのか」など個別の予測理由を特定。
- **Amazon A2I (Augmented AI)**:
    - 完全自動化が困難な業務において、「信頼度スコアが80%未満の場合は人間のレビュー担当者に転送する」ワークフローを組む場合に選択。
:::

:::warning[引っかけポイント]
- **Clarify vs Guardrails**:
    - 機械学習モデルのバイアスやSHAP値による説明可能性を測定するのは `SageMaker Clarify`。
    - 生成AIのリアルタイムな入出力コンテンツ制御・PIIマスキング・Contextual Grounding Check（ハルシネーション検知）は `Amazon Bedrock Guardrails`。
- **AWS AI Service Cards vs SageMaker Model Cards**:
    - AWSマネージドAIサービス（Rekognition等）の仕様・制限・倫理配慮をAWSが公開している資料は `AWS AI Service Cards`。
    - 顧客自身が構築したMLモデルのメタデータや評価結果を文書化するツールは `Amazon SageMaker Model Cards`。
:::

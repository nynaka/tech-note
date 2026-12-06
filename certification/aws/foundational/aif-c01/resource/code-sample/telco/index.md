---
title: "Telco Customer Churn 顧客解約予測ノートブック一覧"
description: "Telco Customer Churn を題材にロジスティック回帰・FE・GBDT・Optuna 最適化までを検証したノートブック集"
#sidebar_position: 0
---

Telco Customer Churn 顧客解約予測ノートブック一覧
===

通信事業者の顧客データ（**Telco Customer Churn**：7,043 顧客 × 21 カラム、解約率 26.54%）を題材に、ロジスティック回帰のベースライン構築から、特徴量エンジニアリング・不均衡対策・勾配ブースティング木比較・Optuna によるハイパーパラメータ＆アンサンブル最適化までを段階的に比較・検証した Jupyter Notebook 集です。

すべてのノートブックで **同一の層化データ分割（学習 5,634 件 / テスト 1,409 件、`SEED = 42`）・同一の 5-Fold 層化交差検証・同一のビジネス損益基準（施策コスト \$50 / 解約阻止の期待価値 \$300 → `TP = +$250`, `FP = -$50`）** を使用し、厳密な公平比較を行っています。

---

## 結果サマリー比較（テストデータ 1,409 件）

| No. | ノートブック | 代表モデル / 設定 | 閾値 | Test ROC-AUC | Test PR-AUC | Test F1 | Test Brier (↓良) | 期待利益 ($) |
| :-: | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| 01 | [01_logistic_regression.ipynb](./01_logistic_regression.nb.md) | Logistic Regression（ベースライン・L2） | 0.500 | 0.8422 | 0.6349 | 0.6049 | 0.1380 | \$46,850 |
| 02 | [02_logistic_regression.ipynb](./02_logistic_regression.nb.md) | Phase 1：L1 正則化 (`C=0.3`) + 利益最適閾値 | 0.150 | 0.8423 | 0.6364 | 0.5929 | 0.1378 | **\$63,750** |
| 02 | [02_logistic_regression.ipynb](./02_logistic_regression.nb.md) | Phase 2：FE + L1 (`C=0.2`) + F1/利益最適閾値 | 0.370 / 0.195 | 0.8483 | 0.6651 | 0.6286 | 0.1345 | \$62,750 |
| 03 | [03_boost_model.ipynb](./03_boost_model.nb.md) | Random Forest (`d=8, leaf=10`) | 0.340 / 0.165 | 0.8471 | 0.6598 | 0.6272 | 0.1354 | \$63,150 |
| 03 | [03_boost_model.ipynb](./03_boost_model.nb.md) | XGBoost (`d=2, lr=0.03`) | 0.340 / 0.150 | 0.8449 | 0.6611 | 0.6278 | 0.1357 | \$62,800 |
| 03 | [03_boost_model.ipynb](./03_boost_model.nb.md) | LightGBM (`leaves=7, d=3`) | 0.300 / 0.175 | 0.8475 | 0.6650 | 0.6324 | 0.1349 | \$62,200 |
| 03 | [03_boost_model.ipynb](./03_boost_model.nb.md) | CatBoost（ネイティブカテゴリ処理、`d=4`） | 0.350 / 0.170 | 0.8475 | 0.6662 | 0.6307 | 0.1349 | \$63,550 |
| 03 | [03_boost_model.ipynb](./03_boost_model.nb.md) | **Blend：`02 LR (0.5) + CatBoost (0.5)`** | 0.350 / 0.180 | **0.8491** | **0.6678** | **0.6343** | **0.1343** | \$63,700 |
| 04 | [04_boost_optuna.ipynb](./04_boost_optuna.nb.md) | Optuna：CatBoost (`d=3, l2=18.3`) | 0.290 / 0.145 | 0.8470 | 0.6670 | 0.6267 | 0.1350 | **\$63,750** |
| 04 | [04_boost_optuna.ipynb](./04_boost_optuna.nb.md) | Optuna：Blend3 (`LR 0.74 + CB 0.05 + LGB 0.21`) | 0.360 / 0.175 | 0.8488 | 0.6657 | 0.6322 | 0.1344 | \$63,500 |
| 参考 | [02_logistic_regression.ipynb](./02_logistic_regression.nb.md) | Phase 5：行動ログ・外部データ統合（シミュレーション） | 0.345 / 0.165 | *0.9235* | *0.8392* | *0.7456* | *0.0944* | *\$71,750* |

> ※「閾値」列に 2 つ記載している行は、左が **F1 最適閾値**（Test F1 算出に使用）、右が **期待利益最適閾値**（期待利益算出に使用）です。いずれも学習データの Out-Of-Fold 予測のみで決定しています。

---

## 各ノートブックの概要

1. **[01_logistic_regression.ipynb](./01_logistic_regression.nb.md) — ベースライン構築・詳細 EDA・精度向上策の設計**
   - データセット説明、基本統計量、`TotalCharges` の隠れ欠損（空白 11 件 = 全件 `tenure == 0` の新規顧客）の発見と対処、分布・カテゴリ別解約率・相関行列の可視化を実施。
   - リーク防止の `ColumnTransformer` + `Pipeline` でロジスティック回帰を学習・保存（`models/logistic_regression_telco.joblib`）・ロード検証し、混同行列・ROC/PR 曲線・回帰係数（オッズ比）・誤分類（FN/FP）を詳細解析。
   - **結果**: Accuracy **80.62%**、ROC-AUC **0.8422**、PR-AUC **0.6349**、Recall **55.88%**（解約客 374 名中 165 名を見逃し）。最後に 5 段階の優先度付き改善アクションプランを策定。

2. **[02_logistic_regression.ipynb](./02_logistic_regression.nb.md) — ロジスティック回帰のままでの精度向上（Phase 1, 2, 4, 5）**
   - 高い説明性を維持したまま、`01` の改善プランから GBDT（Phase 3）を除く 4 フェーズを実装・検証。
   - **Phase 1（運用最適化）**: 正則化チューニング＋ OOF 予測に基づくコスト基準の閾値最適化により、期待利益を **\$46,850 → \$63,750（+36.1%）** へ大幅改善。
   - **Phase 2（特徴量エンジニアリング）**: `log_tenure`、`charge_diff` / `charge_ratio`、`num_protection` / `num_streaming`、`fiber_no_support` 等を `TelcoFeatureEngineer` として組み込み、L1 正則化（`C=0.2`）で 47 次元 → **22 次元へ自動絞り込み**。**Test PR-AUC が `0.6349 → 0.6651`（+0.0302）**、**ROC-AUC `0.8483`**、**F1 `0.6286`** へ向上（`01` の見逃し客 165 名のうち **50 名を新規救済**）。個別顧客の対数オッズ寄与度分解も実装（`models/logistic_regression_telco_v2.joblib`）。
   - **Phase 4（不均衡対策・較正）**: 5-Fold CV 内で `標準` / `class_weight="balanced"` / `SMOTENC` / `Platt較正` / `Isotonic較正` を比較し、SMOTENC や `balanced` は PR-AUC を伸ばせず Brier Score を悪化させることを実証。**標準学習 + OOF 閾値最適化**を採用。
   - **Phase 5（データ拡充デモ）**: 行動ログ（問い合わせ回数・通信量変化・障害回数・契約更新残月数）と外部エリアデータを **Point-in-Time 結合** で統合するテンプレートを実装し、静的データの天井（AUC ≈ 0.85）を突破できることを検証。

3. **[03_boost_model.ipynb](./03_boost_model.nb.md) — 木系・勾配ブースティングモデルの比較検証（Phase 3）**
   - `02` の特徴量エンジニアリング済みデータをそのまま使い、**Random Forest / XGBoost / LightGBM / CatBoost（ネイティブカテゴリ処理）** を 5-Fold CV でチューニングし、`02 LogisticRegression (L1)` と横並び比較。
   - **結果**:
     - 単体では **CatBoost** が木系トップ（Test PR-AUC **0.6662**、期待利益 **\$63,550**、推論 **4.6 ms**、`models/best_boost_model_telco.joblib`）、**LightGBM** が Test F1 トップ（**0.6324**）、**`02 LR`** が OOF 全指標・Test ROC-AUC（**0.8483**）・Brier Score（**0.1345**）でトップと拮抗。
     - 4 モデルの特徴量重要度比較に加え、CatBoost 組み込み **TreeSHAP** による個別顧客説明を実装。
     - 線形 × 対称木の均等ブレンド **`02 LR (0.5) + CatBoost (0.5)`** が **Test ROC-AUC `0.8491`・PR-AUC `0.6678`・F1 `0.6343`・Brier `0.1343`** と全単体モデルを上回る最高汎化性能を記録。

4. **[04_boost_optuna.ipynb](./04_boost_optuna.nb.md) — Optuna によるハイパーパラメータ＆アンサンブル重み最適化**
   - `03` 上位の **Logistic Regression・LightGBM・CatBoost** および **2/3 モデルブレンド重み** を Optuna（TPE サンプラー・OOF PR-AUC 最大化）で体系的に探索し、OOF 改善がテストデータでも再現するか（CV 過適合の有無）を検証。
   - **結果**:
     - 単体では **CatBoost** が強正則化（`depth=3, l2_leaf_reg=18.3`）により **Test PR-AUC `0.6670`・期待利益 `$63,750`（全モデル中 1 位タイ）** へ向上し、**LightGBM** も OOF PR-AUC を `+0.0032` 改善。
     - **`Optuna Blend3 (LR 0.74 + CB 0.05 + LGB 0.21)`** は **OOF ROC-AUC `0.8501`（初の 0.85 超え）・OOF PR-AUC `0.6695`** を達成（`models/optuna_best_ensemble_telco.joblib`）。
     - 一方、テストでは均等ブレンド `LR(0.5)+CB(0.5)` の方がわずかに上回り、中規模データでは **OOF への過度な重み最適化より多様性を保つ均等ブレンドの方が汎化に有利** という実務的知見が得られた。

---

## シリーズ全体から得られた知見

### 効く施策インパクトランキング（Telco 静的データ 7,043 件）
1. **🥇 特徴量エンジニアリング（`02`）**: Test PR-AUC **+0.030**（`0.6349 → 0.6651`）— 精度向上への最大寄与。
2. **🥈 ビジネスコスト基準の閾値最適化（`02`）**: 期待利益 **+\$16,900（+36%）** — 運用価値への最大寄与。
3. **🥉 異種モデルの均等ブレンド（`03`）**: `LR(0.5) + CatBoost(0.5)` で Test PR-AUC **0.6678**・ROC-AUC **0.8491**・F1 **0.6343**。
4. **4 位：Optuna 精密 HPO（`04`）**: OOF ROC-AUC **0.8501** 到達・CatBoost 単体の期待利益 **\$63,750** 達成（仕上げの微改善）。

### 実務でのモデル選定ガイド
- **説明性・運用シンプルさを最優先**: [`02` Logistic Regression (L1)](./02_logistic_regression.nb.md)（22 係数・オッズ比で完全説明でき、精度も GBDT と互角）。
- **静的データでの最高汎化精度を追求**: [`03` Blend `02 LR (0.5) + CatBoost (0.5)`](./03_boost_model.nb.md)（Test ROC-AUC `0.8491` / PR-AUC `0.6678` / F1 `0.6343`）。
- **さらなる大幅精度向上を狙う次の一手**: ハイパーパラメータ微調整ではなく、[`02` Phase 5](./02_logistic_regression.nb.md) で示した **行動ログ・サポート履歴・契約更新残月数・外部エリアデータ** の Point-in-Time 統合。

---

## ディレクトリ構成・実行環境

```text
telco/
├── index.md                                    # 本ドキュメント
├── 01_logistic_regression.ipynb                # ベースライン・EDA・改善方針検討
├── 02_logistic_regression.ipynb                # ロジスティック回帰改善（Phase 1, 2, 4, 5）
├── 03_boost_model.ipynb                        # RF / XGBoost / LightGBM / CatBoost 比較
├── 04_boost_optuna.ipynb                       # Optuna HPO & アンサンブル重み最適化
├── data/
│   └── Telco-Customer-Churn.csv                # IBM Telco Customer Churn データセット
└── models/
    ├── logistic_regression_telco.joblib        # 01 ベースラインモデル
    ├── logistic_regression_telco_v2.joblib     # 02 改善版ロジスティック回帰（FE + L1）
    ├── best_boost_model_telco.joblib           # 03 最良木系モデル（CatBoost）
    └── optuna_best_ensemble_telco.joblib       # 04 Optuna 最良アンサンブル
```

```bash
source venv/bin/activate
jupyter notebook
```

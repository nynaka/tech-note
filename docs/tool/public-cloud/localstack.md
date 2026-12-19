---
title: LocalStack
description: ローカル環境で AWS や Azure のクラウドサービスをエミュレートできる LocalStack の概要、準備（無料版・有料版の違い）、AWS / Azure での使い方をまとめたガイド
#sidebar_position: 0
---

LocalStack
===

## 概要

**LocalStack** は、ローカルマシン上でクラウドサービスをエミュレートできる開発・テスト用プラットフォームです。実際のクラウド環境に接続せずにアプリケーションの開発、結合テスト、IaC（Terraform / Bicep / CloudFormation 等）の検証を行えます。

主な特徴は以下のとおりです。

- **コスト削減**: 開発・テスト時のクラウド利用料を抑えられる
- **高速なフィードバック**: ローカル完結のためリソース作成・削除が速く、オフラインでも動作する
- **安全な検証**: 本番・検証環境を汚さずに何度でも環境を作り直せる
- **マルチクラウド対応**: 主力の **AWS** に加え、**LocalStack for Azure** による Azure サービスのエミュレーションも提供されている

```mermaid
flowchart LR
    subgraph Local["ローカル開発環境"]
        CLI["AWS CLI / Azure CLI"]
        SDK["Python SDK (boto3 / Azure SDK)"]
        IAC["IaC (Terraform 等)"]
        LS["LocalStack コンテナ\n(localhost:4566)"]
        CLI --> LS
        SDK --> LS
        IAC --> LS
    end
```

## 環境構築

### 前提条件

- **Docker**（Docker Desktop または Docker Engine）がインストールされ、起動していること
- **LocalStack アカウント**を作成していること

<details>
<summary>ここでの前提環境</summary>
- WSL Debian 環境の用意

    ```powershell
    wsl --install Debian --name Localstack
    ```

    | 項目        | 設定値 |
    | :---------- | :----- |
    | ログイン ID | debian |

    ※ ちゃんと運用する時は、ちゃんとした ID / パスワードも検討しましょう。

- Docker のインストール
    - Docker の GPG 鍵とリポジトリを追加

        ```bash
        # Docker の公式 GPG 鍵を追加
        sudo apt update
        sudo apt install -y ca-certificates curl
        sudo install -m 0755 -d /etc/apt/keyrings
        sudo curl \
            -fsSL https://download.docker.com/linux/debian/gpg \
            -o /etc/apt/keyrings/docker.asc
        sudo chmod a+r /etc/apt/keyrings/docker.asc

        # apt リポジトリを追加
        sudo tee /etc/apt/sources.list.d/docker.sources <<EOF
        Types: deb
        URIs: https://download.docker.com/linux/debian
        Suites: $(. /etc/os-release && echo "$VERSION_CODENAME")
        Components: stable
        Architectures: $(dpkg --print-architecture)
        Signed-By: /etc/apt/keyrings/docker.asc
        EOF

        sudo apt update
        ```

    - Docker パッケージのインストール

        ```bash
        sudo apt install -y \
            docker-ce docker-ce-cli \
            containerd.io docker-buildx-plugin \
            docker-compose-plugin
        ```

    - 自動起動設定

        ```bash
        sudo systemctl enable docker.service containerd.service
        ```

    - インストール後の設定

        ```bash
        # 現在のユーザーを docker グループに追加
        sudo usermod -aG docker $USER
        # グループの変更を即時反映（または一度ログアウト・ログイン）
        newgrp docker
        ```

- Nodejs のインストール

    ```bash
    # nvm のインストール
    curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.42.0/install.sh | bash

    # .bashrc の再読み込み
    source $HOME/.bashrc

    # Node.js の最新安定板のインストール
    nvm install --lts
    ```

- その他にインストールが必要なパッケージ

    ```bash
    sudo apt install -y libatomic1
    ```
</details>

### 無料版と有料版の違い

:::caution[認証トークン（Auth Token）の必須化]
従来の匿名で利用できたオープンソース版（Community Edition）の運用は終了し、現在は統一イメージモデルへ移行しています。**無料版・有料版を問わず、LocalStack アカウントの登録と Auth Token（`LOCALSTACK_AUTH_TOKEN`）の設定が必須**です。トークン未設定でコンテナを起動するとエラー（Exit Code 55 等）で終了します。
:::

無料版（Hobby プラン）と有料版（Base / Ultimate / Enterprise プラン）の主な違いは以下のとおりです。

| 項目 | 無料版（Hobby プラン） | 有料版（Base / Ultimate / Enterprise） |
| :--- | :--- | :--- |
| **料金** | 無料 | 有料（月額制 / 年額制） |
| **アカウント・Auth Token** | **必須** | **必須** |
| **商用利用** | **不可**（個人学習・非商用用途のみ） | **可能**（業務開発・商用 CI/CD 等） |
| **利用可能な AWS サービス** | コアサービス中心（S3, SQS, DynamoDB, Lambda 等） | より多くの AWS サービス・高度なエミュレーション機能 |
| **高度な機能** | 非対応 | Cloud Pods（状態共有）、エフェメラル環境、高度な IAM 制御 等 |
| **LocalStack for Azure** | 対象プラン・ライセンス要件に依存 | 対象ライセンスに応じて利用可能 |
| **利用イメージの違い** | 共通イメージを使用 | 共通イメージを使用（Auth Token に紐づくライセンスで機能が自動解放） |

:::note[学生・OSS 向け特典]
GitHub Student Developer Pack を利用している学生や、条件を満たすオープンソースプロジェクト（OSS）向けには、無償または優遇ライセンスが提供されています。
:::

**準備手順上の違い**として、使用する Docker イメージ自体は共通（AWS は `localstack/localstack`、Azure は `localstack/localstack-azure`）ですが、設定する `LOCALSTACK_AUTH_TOKEN` に紐づくワークスペースのプランによって利用可能なサービスや機能が切り替わります。チームや CI/CD で有料版を利用する場合は、開発者個人の **Developer Auth Token** とは別に、CI 用の **CI Auth Token** を発行して使い分けます。

### アカウント登録と Auth Token の取得

1. [LocalStack Console](https://app.localstack.cloud/) にアクセスし、アカウントを作成・ログインします。
2. 管理画面の **Auth Tokens**（または **Workspace**）メニューから **Auth Token** を取得します。
3. シェルの環境変数にトークンを設定します（Docker Compose 等で利用する場合）。

    ```bash
    export LOCALSTACK_AUTH_TOKEN="ls-xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
    ```

### `lstk` CLI のインストール

LocalStack では、AWS・Azure の両方に対応した次世代 CLI ツール **`lstk`** が提供されています。ログイン認証やコンテナ起動、CLI プロキシ設定をまとめて行えるため、導入しておくと便利です。

- Homebrew (macOS / Linux)

    ```bash
    brew install localstack/tap/lstk
    ```

- npm (Node.js 環境)

    ```bash
    npm install -g @localstack/lstk
    ```

初回実行時にブラウザ経由で認証を行うか、`LOCALSTACK_AUTH_TOKEN` を設定することでログイン状態になります。

- 実行環境チェック

    ```bash
    lstk doctor
    ```

    `✔︎ All checks passed` が表示されれば Locakstack 環境の準備終了です。

---

## 各種操作

### AWS の場合

**LocalStack for AWS の起動**

`docker compose` を用いる方法と `lstk` CLI を用いる方法があります。

- 方法 1: Docker Compose で起動する

    - docker-compose.yaml
    
        ```yaml
        services:
          localstack:
            container_name: "${LOCALSTACK_DOCKER_NAME:-localstack-main}"
            image: localstack/localstack
            ports:
              - "127.0.0.1:4566:4566"            # LocalStack Gateway (メインエンドポイント)
              - "127.0.0.1:4510-4559:4510-4559"  # 外部サービス用ポート範囲
            environment:
              - LOCALSTACK_AUTH_TOKEN=${LOCALSTACK_AUTH_TOKEN:?}
              - DEBUG=${DEBUG:-0}
            volumes:
              - "/var/run/docker.sock:/var/run/docker.sock"
        ```
    
    コンテナを起動し、ヘルスチェックで稼働を確認します。
    
    ```bash
    # コンテナ起動
    docker compose up -d
    
    # 動作確認
    curl -s http://localhost:4566/_localstack/health
    ```

- 方法 2: `lstk` CLI で起動する

    - 起動

        ```bash
        # 起動（初回は対話形式でエミュレータ種別に AWS を選択）
        lstk start
        ```
    
    - lstk 対話処理

        ```text
           ▟████▖   lstk (2.1.3)
          ▟██▙█▙█▟  LocalStack ...
            ▀▛▀▛▀   .config/lstk/config.toml
        
        ? Which emulator would you like to use?
        ● [A] AWS
        ○ [S] Snowflake
        ○ [Z] Azure
        ```

        `AWS` を選択すると、AWS 用の環境を用意してくれます。

        ```text
        ? Set up a LocalStack profile for AWS CLI and SDKs in ~/.aws? [Y/n]
        ```

        `Y` もしくはエンタキーで、Localstack 用のプロファイルを用意してくれます。

    - 停止

        ```
        lstk stop
        ```

#### AWS CLI を使用する場合

AWS CLI から LocalStack へ接続するには、**標準の `aws` コマンドに `--endpoint-url` を指定する方法**と、ラッパーツールの **`awslocal`（または `lstk aws`）を使用する方法**があります。

- 公式の AWS CLI を使う場合

    LocalStack はダミーの認証情報で動作するため、まず環境変数（または `aws configure`）でダミー値を設定します。  
    lstk コマンドで Localstack を起動し、初回起動時にプロファイル作成した場合は不要です。

    <details>
    <summary>AWS CLI のインストール</summary>

    [公式サイトのインストール手順](https://docs.aws.amazon.com/ja_jp/cli/latest/userguide/getting-started-install.html) に従ってインストールします。  
    unzip コマンド、gpg コマンドがないとエラーになります。

    ```bash
    # unzip コマンド、gpg コマンドのインストール
    sudo apt install -y unzip gpg
    # AWS CLI のインストール
    curl -fsSL https://awscli.amazonaws.com/v2/install.sh | bash
    ```

    ```bash
    # PATH設定
    echo 'export PATH=$HOME/.local/bin:$PATH' >> $HOME/.bashrc
    # AWS CLI サブコマンドタブ補完設定
    echo 'complete -C $HOME/.local/bin/aws_completer aws' >> $HOME/.bashrc
    # 設定反映
    source $HOME/.bashrc
    ```
    </details>

    - profile を使用する場合

        ```bash
        # S3 バケットの作成
        aws s3 mb s3://my-local-bucket --profile localstack

        # ファイルのアップロード
        echo "hello localstack" > sample.txt
        aws s3 cp sample.txt s3://my-local-bucket/ --profile localstack

        # バケット内オブジェクトの一覧表示
        aws s3 ls s3://my-local-bucket/ --profile localstack
        ```

    - 環境変数を使用する場合

        ```bash title="terminal"
        export AWS_ACCESS_KEY_ID="test"
        export AWS_SECRET_ACCESS_KEY="test"
        export AWS_DEFAULT_REGION="ap-northeast-1"
        export AWS_ENDPOINT_URL="http://localhost:4566"

        # S3 バケットの作成
        aws s3 mb s3://my-local-bucket

        # ファイルのアップロード
        echo "hello localstack" > sample.txt
        aws s3 cp sample.txt s3://my-local-bucket/

        # バケット内オブジェクトの一覧表示
        aws s3 ls s3://my-local-bucket/
        ```

- `awslocal` / `lstk aws` を使う場合

    `awscli-local` パッケージをインストールすると、`--endpoint-url` を自動で付与する `awslocal` コマンドが利用できます。

    ```bash
    # インストール
    pip install awscli-local

    # 実行例
    awslocal s3 mb s3://my-local-bucket
    awslocal s3 ls
    ```

    また、`lstk` を導入している場合は `lstk aws` でも同様に実行できます。

    ```bash
    lstk aws s3 ls
    ```

#### AWS SDK を使用する場合（Python の例）

Python から AWS を操作する標準 SDK である **`boto3`** を使用します。

```bash
pip install boto3
```

クライアント初期化時に `endpoint_url` へ `http://localhost:4566` を指定し、認証情報にはダミー値を渡します。

- aws_s3_example.py

    ```python
    import boto3

    ENDPOINT_URL = "http://localhost:4566"
    BUCKET_NAME = "my-python-bucket"

    # S3 クライアントの作成（LocalStack 向け設定）
    s3 = boto3.client(
        "s3",
        endpoint_url=ENDPOINT_URL,
        region_name="ap-northeast-1",
        aws_access_key_id="test",
        aws_secret_access_key="test",
    )

    # バケットの作成
    s3.create_bucket(
        Bucket=BUCKET_NAME,
        CreateBucketConfiguration={"LocationConstraint": "ap-northeast-1"},
    )
    print(f"Created bucket: {BUCKET_NAME}")

    # オブジェクトのアップロード
    s3.put_object(
        Bucket=BUCKET_NAME,
        Key="hello.txt",
        Body=b"Hello from boto3 on LocalStack!",
    )

    # バケット一覧の取得
    buckets = s3.list_buckets().get("Buckets", [])
    print("Buckets:", [b["Name"] for b in buckets])

    # オブジェクト内容の取得
    obj = s3.get_object(Bucket=BUCKET_NAME, Key="hello.txt")
    print("Content:", obj["Body"].read().decode("utf-8"))
    ```

- サンプルコードの実行

    ```bash
    python aws_s3_example.py
    ```

:::tip[本番コードとの切り替え]
`endpoint_url` をコードにハードコードする代わりに環境変数 `AWS_ENDPOINT_URL=http://localhost:4566` を設定すると、`boto3.client("s3")` のコードを変更せずに接続先を LocalStack へ切り替えられます。
:::

---

### Azure の場合

LocalStack for Azure は、Azure のコントロールプレーン（ARM）およびデータプレーン（Blob Storage 等）をローカルでエミュレートします。公式では **`lstk` CLI** を用いた起動と環境設定が推奨されています。

:::note[ライセンスについて]
LocalStack for Azure を利用するには、Azure エミュレータに対応したアカウントおよび Auth Token が必要です。自身のライセンス状況は [LocalStack Console](https://app.localstack.cloud/) の **My License** から確認できます。
:::

- lstk で Azure エミュレータを起動

    ```bash
    # 初回起動時にブラウザでログインし、エミュレータ種別で Azure を選択
    lstk start
    ```

    <details>
    <summary>Docker Compose で LocalStack for Azure を起動する場合</summary>
    
    `lstk` を使わず Docker Compose で直接コンテナを管理する場合は、`localstack/localstack-azure` イメージを指定します。
    
    - docker-compose.azure.yaml

        ```yaml
        services:
          localstack-azure:
            container_name: "localstack-azure"
            image: localstack/localstack-azure
            ports:
              - "127.0.0.1:4566:4566"
            environment:
              - LOCALSTACK_AUTH_TOKEN=${LOCALSTACK_AUTH_TOKEN:?}
              - DEBUG=${DEBUG:-0}
            volumes:
              - "/var/run/docker.sock:/var/run/docker.sock"
        ```
    
    - コンテナの起動

        ```bash
        docker compose -f docker-compose.azure.yaml up -d
        ```
    </details>

#### Azure CLI を使用する場合

事前に **Azure CLI (`az`)** がインストールされている必要があります。

`lstk` のインターセプション機能（またはプロキシコマンド）を使うと、標準の `az` コマンドの通信先を実際の Azure ではなく LocalStack へリダイレクトできます。

- インターセプションを有効化して az コマンドを実行

    ```bash
    # Azure CLI の通信先を LocalStack に切り替え
    lstk az start-interception

    # リソースグループの作成
    az group create --name myResourceGroup --location japaneast

    # リソースグループの一覧確認
    az group list --output table
    ```

- インターセプションの終了・解除

    作業が終わったら、インターセプションを解除して通常の Azure 接続へ戻します。

    ```bash
    # インターセプション解除
    lstk az stop-interception

    # エミュレータ停止
    lstk stop
    ```

:::tip[`lstk az` による単発実行]
インターセプションを常時有効にせず、`lstk az group list` のように `lstk az` 経由でコマンドを実行する方法も利用できます。
:::

#### Azure SDK を使用する場合（Python の例）

Python から Azure を操作する **Azure SDK for Python** を使う場合、LocalStack はダミーの認証情報・サブスクリプション ID を受け付けるため、エンドポイント URL を LocalStack へ向けることで動作します。

- Azure SDK for Python のインストール

    ```bash
    pip install azure-identity azure-mgmt-resource azure-storage-blob
    ```

- 例 1: リソース管理（コントロールプレーン / ARM）（azure_resource_example.py）

    `ResourceManagementClient` の `base_url` に LocalStack の管理エンドポイントを指定します。

    ```python
    import os
    from azure.identity import DefaultAzureCredential
    from azure.mgmt.resource import ResourceManagementClient

    # LocalStack 向けのダミー認証情報
    os.environ.setdefault("AZURE_CLIENT_ID", "dummy")
    os.environ.setdefault("AZURE_TENANT_ID", "dummy")
    os.environ.setdefault("AZURE_CLIENT_SECRET", "dummy")

    SUBSCRIPTION_ID = "00000000-0000-0000-0000-000000000000"
    LOCALSTACK_ARM_ENDPOINT = "https://management.azure.localhost.localstack.cloud:4566"

    credential = DefaultAzureCredential()
    resource_client = ResourceManagementClient(
        credential=credential,
        subscription_id=SUBSCRIPTION_ID,
        base_url=LOCALSTACK_ARM_ENDPOINT,
    )

    # リソースグループの作成
    rg_result = resource_client.resource_groups.create_or_update(
        "my-python-rg",
        {"location": "japaneast"},
    )
    print(f"Created Resource Group: {rg_result.name} ({rg_result.location})")

    # リソースグループ一覧の取得
    for rg in resource_client.resource_groups.list():
        print(f"- {rg.name} ({rg.location})")
    ```

- 例 2: Blob Storage（データプレーン）（azure_blob_example.py）

    `BlobServiceClient` の接続先（`BlobEndpoint` または `account_url`）に LocalStack のエンドポイント（ポート `4566`）を指定します。

    ```python
    from azure.storage.blob import BlobServiceClient

    # LocalStack の Blob Storage エンドポイントを指定した接続文字列
    CONNECTION_STRING = (
        "DefaultEndpointsProtocol=http;"
        "AccountName=devstoreaccount1;"
        "AccountKey=Eby8vdM02xNOcqFlqUwJPLlmEtlCDXJ1OUzFT50uSRZ6IFsuFq2UVErCz4I6tq/K1SZFPTOtr/KBHBeksoGMGw==;"
        "BlobEndpoint=http://localhost:4566/devstoreaccount1;"
    )

    CONTAINER_NAME = "my-local-container"

    blob_service_client = BlobServiceClient.from_connection_string(CONNECTION_STRING)

    # コンテナの作成
    container_client = blob_service_client.create_container(CONTAINER_NAME)
    print(f"Created container: {CONTAINER_NAME}")

    # Blob のアップロード
    blob_client = container_client.get_blob_client("hello.txt")
    blob_client.upload_blob(b"Hello from Azure SDK on LocalStack!", overwrite=True)

    # Blob 一覧の取得
    for blob in container_client.list_blobs():
        print(f"- {blob.name}")
    ```

- サンプルコードの実行

    ```bash
    python azure_resource_example.py
    python azure_blob_example.py
    ```

:::note[エンドポイント形式について]
使用する Azure SDK のバージョンやサービスによっては、`http://localhost:4566` ではなく `https://<account>.blob.azure.localhost.localstack.cloud:4566/<account>` のようなサブドメイン形式のエンドポイントが求められる場合があります。接続エラーが発生する場合は、公式の LocalStack for Azure ドキュメントで対象サービスのエンドポイント仕様を確認してください。
:::

## 参考

- [LocalStack 公式サイト](https://www.localstack.cloud/)
- [LocalStack 公式ドキュメント](https://docs.localstack.cloud/)
- [LocalStack 料金プラン (Pricing)](https://www.localstack.cloud/pricing)
- [LocalStack Console (Auth Token 取得)](https://app.localstack.cloud/)
- [LocalStack for Azure ドキュメント](https://docs.localstack.cloud/azure/)

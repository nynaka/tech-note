---
title: GPUモニタリングツール
description: Linux上でGPUの可動状態の確認するコマンドのまとめです。nVidia系GPUは持っていないので省略しています。
#sidebar_position: 2
---

GPUモニタリングツール
===

---

## AMD Radeon

### インストール

#### Debian / Ubuntu

- 標準リポジトリからインストールする場合（Debian 13 / Ubuntu 24.04 等）

    ```bash
    sudo apt update
    sudo apt install -y rocm-smi
    ```

- AMD 公式 ROCm リポジトリからインストールする場合

    :::note
    標準リポジトリに `rocm-smi` が含まれない環境（Debian 12 等）や、最新版の ROCm パッケージを利用したい場合はこちらを使用します。
    リポジトリ行の `noble`（Ubuntu 24.04）は環境に合わせて変更してください（例: Ubuntu 22.04 / Debian 12 の場合は `jammy`）。
    :::

    1. GPG キーの登録

        ```bash
        sudo mkdir --parents --mode=0755 /etc/apt/keyrings
        wget -qO - https://repo.radeon.com/rocm/rocm.gpg.key | gpg --dearmor | sudo tee /etc/apt/keyrings/rocm.gpg > /dev/null
        ```

    2. ROCm リポジトリの登録

        ```bash
        echo "deb [arch=amd64 signed-by=/etc/apt/keyrings/rocm.gpg] https://repo.radeon.com/rocm/apt/latest $(lsb_release -cs) main" \
        | sudo tee /etc/apt/sources.list.d/rocm.list
        ```

    3. パッケージ優先度（Pinning）の設定

        ```bash
        sudo tee /etc/apt/preferences.d/rocm-pin-600 << 'EOF'
        Package: *
        Pin: release o=repo.radeon.com
        Pin-Priority: 600
        EOF
        ```

    4. パッケージキャッシュの更新と `rocm-smi` のインストール

        ```bash
        sudo apt update
        sudo apt install -y rocm-smi
        ```

#### RHEL / Alma / Rocky 等

1. ROCm リポジトリの登録

    ```bash
    sudo tee /etc/yum.repos.d/rocm.repo << 'EOF'
    [ROCm]
    name=ROCm
    baseurl=https://repo.radeon.com/rocm/el$releasever/latest/main
    enabled=1
    priority=50
    gpgcheck=1
    gpgkey=https://repo.radeon.com/rocm/rocm.gpg.key
    EOF
    ```

2. パッケージキャッシュの更新

    ```bash
    sudo dnf clean all && sudo dnf makecache
    ```

3. `rocm-smi-lib` のインストール

    ```bash
    sudo dnf install -y rocm-smi-lib
    ```

### 実行

```bash
rocm-smi
```

```text
WARNING: AMD GPU device(s) is/are in a low-power state. Check power control/runtime_status

Exception caught: map::at
========================================= ROCm System Management Interface =========================================
=================================================== Concise Info ===================================================
Device  Node  IDs              Temp    Power     Partitions          SCLK  MCLK    Fan  Perf  PwrCap  VRAM%  GPU%  
            (DID,     GUID)  (Edge)  (Socket)  (Mem, Compute, ID)                                                
====================================================================================================================
0       1     0x1681,   58561  55.0°C  31.061W   N/A, N/A, 0         N/A   800Mhz  0%   auto  N/A     32%    7%    
====================================================================================================================
=============================================== End of ROCm SMI Log ================================================
```

---

## AMD Radeon / nVidia 共通

### インストール

- Debian / Ubuntu

    ```bash
    sudo apt install -y nvtop
    ```

- RHEL / Alma / Rocky 等

    ```bash
    # EPEL リポジトリを有効化
    sudo dnf install -y epel-release
    # nvtop インストール
    sudo dnf install -y nvtop
    ```

### 実行

```bash
nvtop
```

![nvtop実行画面](gpu_monitoring_tool/gpu_monitoring_tool_nvtop.png)

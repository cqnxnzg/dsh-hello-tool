# dsh-hello-tool

最小可用的 DeepSeek Harness (dsh) 插件示例：注册一个 `greet` 工具，演示 bundle 的配置注入与分层覆盖。

- 工具：`greet` — 用配置的 `prefix` + 名字打招呼（未指定名字时用 `defaultName`）
- 配置：`prefix`（默认 `Hello`）、`defaultName`（默认 `World`）
- 构建：TypeScript → tsdown，`prepare` 脚本在 git 安装时自动转译 `src/` 到 `dist/`

## 安装

```sh
# 本地开发
dsh plugin --profile web add ./dsh-hello-tool

# 从 GitHub 安装（需要先在 profile 的 pnpm-workspace.yaml 里 allowBuilds）
dsh plugin --profile web add github:<user>/dsh-hello-tool
```

## 配置覆盖

```yaml
# --patch overlay 或 profile 的 cordis.patch.yml
- id: hello-tool
  config:
    prefix: '哈喽'
    defaultName: '老铁'
```

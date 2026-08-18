// 独立 tsdown 配置：只转译 src/，不依赖 monorepo（官方 turtle-ui 的写法）。
// `prepare` 脚本在 git 安装时由 pnpm 触发，产物 dist/index.js 是包的 main 入口。
import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  dts: false,
  clean: true,
  sourcemap: false,
})

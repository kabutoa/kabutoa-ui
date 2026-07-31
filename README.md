# Kabutoa UI

基于 React 的轻量 UI 组件库，用于快速构建用户界面。

## 特性

- 基于 React 19
- TypeScript 支持，自带类型声明
- 同时提供 ESM / CJS 双格式产物
- 使用 Vite 构建，体积轻、构建快

## 环境要求

- Node.js 18+
- React `^19.1.1`
- React DOM `^19.1.1`

## 安装

```bash
pnpm add kabutoa-ui
# 或
npm install kabutoa-ui
# 或
yarn add kabutoa-ui
```

请确保项目中已安装 `react` 与 `react-dom`（peerDependencies）。

## 使用

```tsx
import { Button } from "kabutoa-ui";

function App() {
  return (
    <Button onClick={() => console.log("clicked")}>
      点击我
    </Button>
  );
}
```

### Button

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | `React.ReactNode` | — | 按钮内容（必填） |
| `onClick` | `() => void` | — | 点击回调 |
| `disabled` | `boolean` | `false` | 是否禁用 |

## 本地开发

```bash
# 安装依赖
pnpm install

# 构建产物（输出到 dist/）
pnpm build
```

构建产物包括：

| 文件 | 说明 |
| --- | --- |
| `dist/index.mjs` | ESM |
| `dist/index.js` | CJS |
| `dist/types/` | TypeScript 类型声明 |

## 项目结构

```
kabutoa-ui/
├── src/
│   ├── components/
│   │   └── Button.tsx    # Button 组件
│   └── index.ts          # 库入口
├── dist/                 # 构建产物
├── vite.config.ts
├── tsconfig.json
└── package.json
```

## License

[MIT](./LICENSE) © Kabutoa

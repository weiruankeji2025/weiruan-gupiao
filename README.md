# 微软股票 - 全球股市实时追踪系统

一个现代化的股票走势追踪网站，支持A股、港股、美股等全球主要市场的实时数据展示。

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18.2.0-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.2.2-blue)
![Vite](https://img.shields.io/badge/Vite-5.0.8-purple)

## ✨ 核心功能

### 📊 多市场支持
- **A股市场**: 上证指数、深证成指、创业板指等主要指数及热门个股
- **港股市场**: 恒生指数、国企指数及港股通标的
- **美股市场**: 道琼斯、纳斯达克、S&P 500等指数及科技龙头股

### 📈 专业图表
- 基于 Lightweight Charts 的高性能K线图
- 支持日线、周线、月线多时间周期切换
- 清晰的涨跌色彩区分（红涨绿跌）

### 🎯 个股详情
- 实时股价及涨跌幅
- 详细的交易数据（开盘价、收盘价、最高价、最低价、成交量等）
- 公司基本信息（行业、市值、市盈率、股息率等）
- 公司简介及经营信息

### ⭐ 自选股管理
- 一键添加/移除自选股
- 本地存储，数据持久化
- 自选股列表实时更新

### 🔄 实时更新
- 股价数据每30秒自动刷新
- 无需手动刷新，保持数据时效性

### 🎨 现代化UI
- 高端大气的渐变色设计
- 响应式布局，完美支持移动端
- 流畅的动画效果和交互体验
- Ant Design 5.0 组件库

## 🚀 快速开始

### 环境要求

- Node.js >= 16.0.0
- npm >= 8.0.0 或 yarn >= 1.22.0

### 安装依赖

```bash
npm install
```

或使用 yarn:

```bash
yarn install
```

### 开发模式

```bash
npm run dev
```

项目将在 `http://localhost:3000` 启动，支持热更新。

### 生产构建

```bash
npm run build
```

构建产物将输出到 `dist` 目录。

### 预览生产版本

```bash
npm run preview
```

## 📁 项目结构

```
weiruan-gupiao/
├── src/
│   ├── components/          # 可复用组件
│   │   ├── Layout.tsx       # 主布局组件
│   │   ├── StockCard.tsx    # 股票卡片组件
│   │   ├── IndexCard.tsx    # 指数卡片组件
│   │   └── StockChart.tsx   # K线图组件
│   ├── pages/               # 页面组件
│   │   ├── HomePage.tsx     # 首页
│   │   ├── MarketPage.tsx   # 市场页面
│   │   ├── StockDetailPage.tsx  # 个股详情页
│   │   └── WatchlistPage.tsx    # 自选股页面
│   ├── services/            # API服务
│   │   └── stockApi.ts      # 股票数据API
│   ├── store/               # 状态管理
│   │   └── useWatchlistStore.ts  # 自选股状态
│   ├── types/               # TypeScript类型定义
│   │   └── index.ts
│   ├── App.tsx              # 根组件
│   ├── main.tsx             # 入口文件
│   └── index.css            # 全局样式
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 🛠️ 技术栈

### 前端框架
- **React 18.2** - 用户界面库
- **TypeScript 5.2** - 类型安全的JavaScript超集
- **Vite 5.0** - 下一代前端构建工具

### UI组件
- **Ant Design 5.12** - 企业级UI组件库
- **Lightweight Charts 4.1** - 专业的金融图表库

### 状态管理
- **Zustand 4.4** - 轻量级状态管理库
- **LocalStorage** - 自选股本地持久化

### 路由
- **React Router 6.21** - 客户端路由

### HTTP客户端
- **Axios 1.6** - Promise based HTTP客户端

## 📊 数据说明

### 当前数据源
项目目前使用**模拟数据**进行演示。实际部署时，可以替换为以下真实数据源：

#### 推荐的免费API
1. **Alpha Vantage** - 提供全球股市数据
   - 网址: https://www.alphavantage.co/
   - 免费额度: 5次/分钟

2. **Yahoo Finance API** - 雅虎财经数据
   - 非官方API，需要第三方封装
   - 免费使用

3. **新浪财经API** - 适合A股和港股
   - 实时数据，免费使用
   - 需要处理跨域问题

4. **腾讯财经API** - 国内股市数据
   - 免费使用
   - 响应速度快

### 数据接入指南

在 `src/services/stockApi.ts` 中替换模拟数据：

```typescript
// 示例：使用真实API
import axios from 'axios'

const API_KEY = 'your_api_key'
const BASE_URL = 'https://api.example.com'

export const getStockDetail = async (symbol: string) => {
  const response = await axios.get(`${BASE_URL}/stock/${symbol}`, {
    params: { apikey: API_KEY }
  })
  return response.data
}
```

## 🚀 部署指南

### 1. Vercel部署（推荐）

```bash
# 安装Vercel CLI
npm install -g vercel

# 部署
vercel
```

或直接通过Vercel网站导入GitHub仓库。

### 2. Netlify部署

```bash
# 构建项目
npm run build

# 部署dist目录到Netlify
```

构建设置：
- Build command: `npm run build`
- Publish directory: `dist`

### 3. GitHub Pages部署

在 `vite.config.ts` 中设置base路径：

```typescript
export default defineConfig({
  base: '/repository-name/',
  // ... 其他配置
})
```

然后使用GitHub Actions自动部署或手动部署dist目录。

### 4. Docker部署

创建 `Dockerfile`:

```dockerfile
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

构建并运行：

```bash
docker build -t weiruan-gupiao .
docker run -p 80:80 weiruan-gupiao
```

### 5. 传统服务器部署

```bash
# 构建
npm run build

# 将dist目录上传到服务器
# 使用nginx或apache作为web服务器
```

Nginx配置示例：

```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/weiruan-gupiao/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

## 🎨 自定义配置

### 修改主题色

在 `src/main.tsx` 中修改Ant Design主题：

```typescript
<ConfigProvider
  theme={{
    token: {
      colorPrimary: '#1890ff',  // 修改主色调
      borderRadius: 8,           // 修改圆角大小
    },
  }}
>
```

### 修改刷新频率

在各页面组件中修改interval时间（单位：毫秒）：

```typescript
const interval = setInterval(loadData, 30000) // 30秒刷新
```

## 📝 开发计划

- [ ] 接入真实股票数据API
- [ ] 添加股票搜索功能优化
- [ ] 支持更多技术指标（MACD、KDJ、RSI等）
- [ ] 添加股票对比功能
- [ ] 支持股票预警功能
- [ ] 添加深色模式
- [ ] 支持国际化（多语言）
- [ ] 移动端App开发

## 🤝 贡献指南

欢迎提交Issue和Pull Request！

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 📧 联系方式

如有问题或建议，欢迎提交Issue或联系开发者。

---

**注意**: 本项目仅用于学习和演示目的，股票投资有风险，入市需谨慎。项目提供的数据和信息不构成任何投资建议。
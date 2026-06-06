# 中药材种植企业官网

这是一个专业的中药材种植企业官方网站，展示企业形象、产品、种植基地、新闻资讯等内容。

## 技术栈

- React 18
- TypeScript
- Vite
- Tailwind CSS
- React Router DOM
- Zustand (状态管理)
- Lucide React (图标库)

## 功能模块

### 核心基础功能
- 响应式设计，适配电脑、手机、平板
- 导航与跳转
- 搜索功能

### 品牌展示
- 企业概况
- 种植基地
- 企业文化

### 核心业务
- 产品中心
- 种植技术
- 合作洽谈
- 质量管控

### 用户服务
- 在线咨询
- 联系方式

### 资讯中心
- 行业资讯
- 企业新闻

## 项目结构

```
herbal-medicine-website/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   └── Footer.tsx
│   │   ├── common/
│   │   │   ├── Button.tsx
│   │   │   └── Input.tsx
│   │   └── home/
│   │       └── Hero.tsx
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── About.tsx
│   │   ├── Bases.tsx
│   │   ├── Products.tsx
│   │   ├── Technology.tsx
│   │   ├── Cooperation.tsx
│   │   ├── Quality.tsx
│   │   ├── News.tsx
│   │   └── Contact.tsx
│   ├── store/
│   │   └── index.ts
│   ├── types/
│   │   └── index.ts
│   ├── utils/
│   │   └── mockData.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── postcss.config.js
```

## 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 设计特点

- 主色调：深绿色 (#2E7D32，体现自然、健康、专业
- 辅助色：米色 (#F5F0E6，营造温暖、质朴的氛围
- 响应式布局：适配多种设备
- 优雅动画：提升用户体验

## 主要页面

1. **首页** - 企业概览、产品展示、基地介绍、新闻资讯
2. **关于我们** - 企业介绍、发展历程、荣誉资质
3. **种植基地** - 各基地详情介绍
4. **产品中心** - 产品展示与详情
5. **联系我们** - 联系信息与在线留言

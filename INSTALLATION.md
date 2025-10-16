# 🎉 黄金价格监控悬浮窗 - 安装和使用指南

欢迎使用黄金价格监控悬浮窗！这是一个基于 Electron + Vue 3 + TypeScript 开发的桌面应用。

## 📋 安装前准备

### 系统要求
- **操作系统**：Windows 10/11 (64位)
- **Node.js**：版本 16.x 或更高
- **npm**：版本 7.x 或更高

### 检查 Node.js 安装

打开 PowerShell 或命令提示符，运行：

```powershell
node --version
npm --version
```

如果未安装 Node.js，请访问 [https://nodejs.org/](https://nodejs.org/) 下载并安装。

## 🚀 快速开始

### 步骤 1：安装依赖

在项目根目录下打开 PowerShell，运行：

```powershell
npm install
```

等待所有依赖安装完成（可能需要几分钟）。

### 步骤 2：创建图标文件

**重要**：在运行应用之前，您需要创建 PNG 格式的图标文件。

有以下几种方法：

#### 方法 A：使用在线转换工具（推荐）

1. 访问 [https://cloudconvert.com/svg-to-png](https://cloudconvert.com/svg-to-png)
2. 上传 `public/icon.svg` 文件
3. 设置输出尺寸为 256x256
4. 下载转换后的 PNG 文件
5. 将文件重命名为 `icon.png`
6. 保存到 `public/` 目录

#### 方法 B：使用现成的图标

访问 [https://www.flaticon.com](https://www.flaticon.com)，搜索 "gold" 或 "金币"，下载一个 256x256 的 PNG 图标，重命名为 `icon.png` 并放入 `public/` 目录。

#### 方法 C：临时跳过（不推荐）

如果暂时无法创建图标，可以先运行应用，但系统托盘图标可能不显示或显示为默认样式。

### 步骤 3：运行开发模式

```powershell
npm run dev
```

应用将自动启动，您会看到一个悬浮窗显示在桌面上。

### 步骤 4：打包应用（可选）

如果您想创建独立的安装程序：

```powershell
npm run dist
```

打包完成后，安装程序位于 `release/` 目录。

## 🎮 使用说明

### 基本操作

1. **移动窗口**：鼠标点击窗口并拖动
2. **隐藏窗口**：右键点击系统托盘图标 → 隐藏
3. **显示窗口**：单击系统托盘图标，或右键 → 显示
4. **退出应用**：右键系统托盘图标 → 退出

### 高级功能

- **开机自启**：右键托盘图标 → 勾选"开机自启"
- **调试模式**：编辑 `src/main/main.ts`，取消注释开发者工具那行代码

## 🔧 常见问题

### Q1: 运行 `npm install` 时报错

**解决方案**：
- 清除 npm 缓存：`npm cache clean --force`
- 删除 `node_modules` 文件夹和 `package-lock.json`
- 重新运行 `npm install`

### Q2: 窗口不显示或闪退

**解决方案**：
- 确保 `public/icon.png` 文件存在
- 检查终端是否有错误信息
- 尝试清除构建缓存：删除 `dist` 和 `dist-electron` 文件夹，重新运行

### Q3: 托盘图标不显示

**解决方案**：
- 确保 `public/icon.png` 文件存在且格式正确
- 图标尺寸应为 256x256 像素
- 尝试使用不同的图标文件

### Q4: 无法拖动窗口

**解决方案**：
- 这是正常的，窗口支持拖动功能已内置在代码中
- 确保鼠标点击在窗口内容区域

### Q5: 数据不更新

**解决方案**：
- 当前使用模拟数据，会自动随机波动
- 如需接入真实 API，请参考 `DEVELOPMENT.md` 文档

## 📝 自定义配置

### 修改窗口大小

编辑 `src/main/main.ts`：

```typescript
const mainWindow = new BrowserWindow({
  width: 120,   // 修改此值
  height: 80,   // 修改此值
  // ...
})
```

### 修改更新频率

编辑 `src/renderer/App.vue`：

```typescript
// 将 1000 改为其他毫秒数
intervalId = window.setInterval(updatePrice, 1000)
```

### 接入真实金价 API

编辑 `src/api/gold.ts`，替换模拟数据逻辑为真实 API 调用。

## 📚 更多文档

- **README.md** - 项目介绍和功能说明
- **DEVELOPMENT.md** - 开发者指南
- **public/ICON_README.md** - 图标创建详细说明

## 🆘 获取帮助

如果遇到问题：

1. 查看终端的错误信息
2. 检查 `DEVELOPMENT.md` 中的调试技巧
3. 确保所有文件都已正确创建
4. 检查 Node.js 和 npm 版本是否符合要求

## 🎯 下一步

1. ✅ 安装依赖
2. ✅ 创建图标文件
3. ✅ 运行开发模式
4. 🎨 自定义样式和配置
5. 🔌 接入真实金价 API
6. 📦 打包并分发应用

祝您使用愉快！💰✨

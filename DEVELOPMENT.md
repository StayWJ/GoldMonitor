# 开发指南

## 🎯 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发模式

```bash
npm run dev
```

这将启动 Vite 开发服务器和 Electron 应用，支持热重载。

## 🔧 开发工具

### 打开开发者工具

在 `src/main/main.ts` 中取消注释以下行：

```typescript
// mainWindow.webContents.openDevTools({ mode: 'detach' })
```

### 查看控制台日志

- 渲染进程日志：在开发者工具的 Console 面板
- 主进程日志：在运行 `npm run dev` 的终端窗口

## 📝 常见开发任务

### 修改窗口大小

在 `src/main/main.ts` 中修改：

```typescript
const mainWindow = new BrowserWindow({
  width: 120,   // 修改宽度
  height: 80,   // 修改高度
  // ...
})
```

### 修改更新频率

在 `src/renderer/App.vue` 中修改：

```typescript
// 从 1000ms 改为其他值
intervalId = window.setInterval(updatePrice, 1000)
```

### 接入真实 API

编辑 `src/api/gold.ts`：

```typescript
export async function fetchGoldPrice(): Promise<GoldPriceData> {
  const response = await fetch('YOUR_API_URL')
  const data = await response.json()
  return {
    price: data.price,
    change: data.change,
    changePercent: data.changePercent
  }
}
```

### 自定义样式

编辑 `src/renderer/App.vue` 的 `<style>` 部分。

## 🏗️ 构建和打包

### 构建项目

```bash
npm run build
```

生成的文件位于：
- `dist-electron/` - 主进程和预加载脚本
- `dist/` - 渲染进程（Vue 应用）

### 打包为可执行文件

```bash
npm run dist
```

生成的安装程序位于 `release/` 目录。

### 仅打包不压缩（快速测试）

```bash
npm run pack
```

## 🐛 调试技巧

### 调试主进程

1. 在 VS Code 中创建 `.vscode/launch.json`：

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Debug Main Process",
      "type": "node",
      "request": "launch",
      "cwd": "${workspaceFolder}",
      "runtimeExecutable": "${workspaceFolder}/node_modules/.bin/electron-vite",
      "windows": {
        "runtimeExecutable": "${workspaceFolder}/node_modules/.bin/electron-vite.cmd"
      },
      "runtimeArgs": ["--sourcemap"],
      "env": {
        "VITE_DEV_SERVER_URL": "http://localhost:5173"
      }
    }
  ]
}
```

2. 按 F5 启动调试

### 调试渲染进程

使用 Chrome DevTools：
- 右键窗口 → 检查元素
- 或者在代码中打开：`mainWindow.webContents.openDevTools()`

## 📦 项目文件说明

### 配置文件

- `package.json` - 项目依赖和脚本
- `tsconfig.json` - TypeScript 配置
- `electron.vite.config.ts` - Electron Vite 构建配置
- `.gitignore` - Git 忽略文件

### 源代码

- `src/main/main.ts` - Electron 主进程入口
- `src/preload/index.ts` - 预加载脚本（主进程与渲染进程桥接）
- `src/renderer/` - Vue 3 前端应用
- `src/api/gold.ts` - 金价数据 API

### 静态资源

- `public/icon.svg` - SVG 图标源文件
- `public/icon.png` - PNG 图标（需要创建）
- `index.html` - HTML 入口文件

## 🎨 自定义开发

### 添加新的窗口

在 `src/main/main.ts` 中：

```typescript
function createSettingsWindow() {
  const settingsWindow = new BrowserWindow({
    width: 400,
    height: 300,
    parent: mainWindow,
    modal: true,
    webPreferences: {
      preload: join(__dirname, '../preload/index.js')
    }
  })
  settingsWindow.loadURL('...')
}
```

### 添加主进程与渲染进程通信

1. 在 `src/preload/index.ts` 中暴露 API：

```typescript
contextBridge.exposeInMainWorld('electronAPI', {
  sendMessage: (message: string) => ipcRenderer.send('message', message)
})
```

2. 在主进程中监听：

```typescript
ipcMain.on('message', (event, message) => {
  console.log(message)
})
```

3. 在渲染进程中调用：

```typescript
window.electronAPI.sendMessage('Hello from renderer')
```

## 🚀 性能优化

1. **减少更新频率**：如果不需要每秒更新，可以改为 5 秒或更长
2. **使用 Vite 的代码分割**：大型应用可以按需加载组件
3. **优化图标大小**：确保图标文件不超过 100KB

## 📚 相关文档

- [Electron 文档](https://www.electronjs.org/docs)
- [Vue 3 文档](https://cn.vuejs.org/)
- [Vite 文档](https://cn.vitejs.dev/)
- [electron-vite 文档](https://electron-vite.org/)

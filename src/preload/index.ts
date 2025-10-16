import { contextBridge } from 'electron'

// 暴露 API 到渲染进程
contextBridge.exposeInMainWorld('electronAPI', {
    // 可以在这里添加需要暴露给渲染进程的 API
    platform: process.platform
})

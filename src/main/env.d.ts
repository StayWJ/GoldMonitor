// Electron 主进程类型声明
declare namespace Electron {
    interface App {
        isQuitting?: boolean
    }
}

// 环境变量类型声明
declare namespace NodeJS {
    interface ProcessEnv {
        VITE_DEV_SERVER_URL?: string
    }
}

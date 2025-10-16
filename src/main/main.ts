import { app, BrowserWindow, Tray, Menu, nativeImage } from 'electron'
import { join } from 'path'

let mainWindow: BrowserWindow | null = null
let tray: Tray | null = null
let isQuitting = false

/** 创建主窗口 */
function createWindow() {
    mainWindow = new BrowserWindow({
        width: 120,
        height: 80,
        frame: false,
        transparent: true,
        alwaysOnTop: true,
        resizable: false,
        skipTaskbar: true,
        show: true, // 明确显示窗口
        webPreferences: {
            preload: join(__dirname, '../preload/index.js'),
            nodeIntegration: false,
            contextIsolation: true,
            // 开发模式下允许不安全的内容
            // webSecurity: process.env.NODE_ENV === 'production'
        }
    })

    // 开发模式下禁用 CSP
    // if (process.env['ELECTRON_RENDERER_URL']) {
    //     mainWindow.webContents.session.webRequest.onHeadersReceived((details, callback) => {
    //         const headers = { ...details.responseHeaders }
    //         delete headers['content-security-policy']
    //         delete headers['Content-Security-Policy']
    //         callback({ responseHeaders: headers })
    //     })
    // }

    // 开发模式下加载 Vite 开发服务器
    if (process.env['ELECTRON_RENDERER_URL']) {
        mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
        // 开发模式打开开发者工具
        mainWindow.webContents.openDevTools({ mode: 'detach' })
    } else {
        mainWindow.loadFile(join(__dirname, '../../dist/index.html'))
    }

    // 监听加载错误
    mainWindow.webContents.on('did-fail-load', (event, errorCode, errorDescription) => {
        console.error('Failed to load:', errorCode, errorDescription)
    })

    // 窗口关闭时隐藏而不是退出
    mainWindow.on('close', (event) => {
        if (!isQuitting) {
            event.preventDefault()
            mainWindow?.hide()
            isQuitting = true
            app.quit()
        }
    })
}

/** 创建系统托盘 */
function createTray() {
    // 创建托盘图标
    const iconPath = join(__dirname, '../../public/icon.png')
    const trayIcon = nativeImage.createFromPath(iconPath)

    tray = new Tray(trayIcon.resize({ width: 16, height: 16 }))
    tray.setToolTip('民生金监控')

    // 创建右键菜单
    const contextMenu = Menu.buildFromTemplate([
        {
            label: '显示',
            click: () => {
                mainWindow?.show()
            }
        },
        {
            label: '隐藏',
            click: () => {
                mainWindow?.hide()
            }
        },
        {
            type: 'separator'
        },
        {
            label: '开机自启',
            type: 'checkbox',
            checked: app.getLoginItemSettings().openAtLogin,
            click: (menuItem) => {
                app.setLoginItemSettings({
                    openAtLogin: menuItem.checked
                })
            }
        },
        {
            type: 'separator'
        },
        {
            label: '退出',
            click: () => {
                isQuitting = true
                app.quit()
            }
        }
    ])

    tray.setContextMenu(contextMenu)

    // 单击托盘图标显示/隐藏窗口
    tray.on('click', () => {
        if (mainWindow?.isVisible()) {
            mainWindow.hide()
        } else {
            mainWindow?.show()
        }
    })
}

// 应用准备就绪时
app.whenReady().then(() => {
    createWindow()
    // createTray()

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow()
        }
    })
})

// 所有窗口关闭时
app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit()
    }
})

// 退出前清理
app.on('before-quit', () => {
    isQuitting = true
})

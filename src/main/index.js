import { app, shell, BrowserWindow, ipcMain } from 'electron'
import { join } from 'node:path'
import { is } from '@electron-toolkit/utils'
import dbModule from './db/connection.js'
import schemasModule from '../shared/schemas.js'

const { openDatabase } = dbModule
const { SettingWrite } = schemasModule

let db = null

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1024,
    minHeight: 640,
    show: false,
    autoHideMenuBar: true,
    webPreferences: {
      preload: join(import.meta.dirname, '../preload/index.js'),
      contextIsolation: true,
      sandbox: true,
      nodeIntegration: false
    }
  })

  mainWindow.on('ready-to-show', () => {
    mainWindow.show()
  })

  // Deny unexpected navigation and new windows: this is a local-only app.
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https:')) shell.openExternal(url)
    return { action: 'deny' }
  })

  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(import.meta.dirname, '../renderer/index.html'))
  }
}

// Narrow IPC surface: one channel per operation, defined here only.
// Payloads are validated with Zod before touching the database.
ipcMain.handle('app:getVersion', () => app.getVersion())

ipcMain.handle('settings:get', (_e, key) => {
  if (typeof key !== 'string' || key.length > 100) return null
  const row = db.prepare('SELECT value FROM settings WHERE key = ?').get(key)
  return row ? JSON.parse(row.value) : null
})

ipcMain.handle('settings:set', (_e, payload) => {
  const parsed = SettingWrite.safeParse(payload)
  if (!parsed.success) return { ok: false, errors: parsed.error.issues }
  const { key, value } = parsed.data
  db.prepare('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)').run(
    key,
    JSON.stringify(value)
  )
  return { ok: true }
})

app.whenReady().then(() => {
  db = openDatabase(join(app.getPath('userData'), 'jj-supportdesk.db'), {
    seedDev: is.dev
  })
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (db) db.close()
  if (process.platform !== 'darwin') app.quit()
})

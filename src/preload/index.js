import { contextBridge, ipcRenderer } from 'electron'

// Small explicit API: the renderer can only call these invoke methods.
// No arbitrary channel names, no ipcRenderer passthrough (ADR-004).
const api = {
  getVersion: () => ipcRenderer.invoke('app:getVersion'),
  getSetting: (key) => ipcRenderer.invoke('settings:get', key),
  setSetting: (payload) => ipcRenderer.invoke('settings:set', payload)
}

contextBridge.exposeInMainWorld('api', api)

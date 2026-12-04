const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("fotovel", {
  print: () => ipcRenderer.invoke("fotovel:print"),
  savePdf: (data, name) => ipcRenderer.invoke("fotovel:savePdf", data, name),
});

const { app, BrowserWindow, ipcMain, dialog, Menu, shell } = require("electron");
const path = require("path");
const fs = require("fs");

let win;

function createWindow() {
  win = new BrowserWindow({
    width: 1240,
    height: 900,
    minWidth: 420,
    minHeight: 500,
    title: "Fotovel A4",
    icon: path.join(__dirname, "app", "icon.png"),
    backgroundColor: "#eceff3",
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  Menu.setApplicationMenu(null);
  win.loadFile(path.join(__dirname, "app", "index.html"));

  // Geen externe pagina's in het venster openen
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:/.test(url)) shell.openExternal(url);
    return { action: "deny" };
  });
  win.webContents.on("will-navigate", (e, url) => {
    if (!url.startsWith("file:")) e.preventDefault();
  });
}

ipcMain.handle("fotovel:print", () =>
  new Promise((resolve) => {
    win.webContents.print(
      { silent: false, printBackground: true, pageSize: "A4", margins: { marginType: "none" } },
      (ok, reason) => resolve({ ok, reason: ok ? null : reason })
    );
  })
);

ipcMain.handle("fotovel:savePdf", async (_e, data, name) => {
  const { canceled, filePath } = await dialog.showSaveDialog(win, {
    title: "PDF opslaan",
    defaultPath: path.join(app.getPath("documents"), name || "fotovel-a4.pdf"),
    filters: [{ name: "PDF", extensions: ["pdf"] }],
  });
  if (canceled || !filePath) return { ok: false };
  try {
    fs.writeFileSync(filePath, Buffer.from(data));
    return { ok: true, path: filePath };
  } catch (err) {
    return { ok: false, reason: err.message };
  }
});

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on("second-instance", () => {
    if (win) { if (win.isMinimized()) win.restore(); win.focus(); }
  });
  app.whenReady().then(createWindow);
  app.on("window-all-closed", () => app.quit());
}

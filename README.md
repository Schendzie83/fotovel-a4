# Fotovel A4

Windows-programma dat foto's gelijk verdeeld op een A4 zet (standaard 8 per vel) en ze direct afdrukt of als PDF opslaat. Werkt zonder internet.

## Downloaden

**[Fotovel-A4-Setup-1.0.0.exe downloaden](https://github.com/Schendzie83/fotovel-a4/raw/main/download/Fotovel-A4-Setup-1.0.0.exe)** (77 MB) en dubbelklik erop. Geen beheerdersrechten nodig.

Windows kan waarschuwen met "Windows heeft uw pc beschermd", omdat het programma niet ondertekend is. Klik dan op **Meer info** en daarna op **Toch uitvoeren**.

## Zelf bouwen

```
npm install
npx electron-builder --win dir --x64
makensis build/installer.nsi
```

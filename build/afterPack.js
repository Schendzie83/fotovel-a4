// Zet het Fotovel-icoon en de versie-info in de .exe (zonder Wine/rcedit).
const fs = require("fs");
const path = require("path");
const ResEdit = require("resedit");

exports.default = async function (context) {
  if (context.electronPlatformName !== "win32") return;
  const name = context.packager.appInfo.productFilename;
  const exePath = path.join(context.appOutDir, name + ".exe");
  const exe = ResEdit.NtExecutable.from(fs.readFileSync(exePath), { ignoreCert: true });
  const res = ResEdit.NtExecutableResource.from(exe);

  const ico = ResEdit.Data.IconFile.from(fs.readFileSync(path.join(__dirname, "icon.ico")));
  const groups = ResEdit.Resource.IconGroupEntry.fromEntries(res.entries);
  const groupId = groups.length ? groups[0].id : 1;
  const lang = groups.length ? groups[0].lang : 1033;
  ResEdit.Resource.IconGroupEntry.replaceIconsForResource(res.entries, groupId, lang, ico.icons.map((i) => i.data));

  const version = context.packager.appInfo.version;
  const vi = ResEdit.Resource.VersionInfo.fromEntries(res.entries)[0];
  const [a, b, c] = version.split(".").map(Number);
  vi.setFileVersion(a, b, c, 0, 1033);
  vi.setProductVersion(a, b, c, 0, 1033);
  const strings = {
    FileDescription: "Fotovel A4",
    ProductName: "Fotovel A4",
    CompanyName: "Teun",
    OriginalFilename: name + ".exe",
    InternalName: "Fotovel A4",
    LegalCopyright: "",
    FileVersion: version,
    ProductVersion: version,
  };
  for (const lng of vi.getAllLanguagesForStringValues()) vi.setStringValues(lng, strings);
  vi.outputToResourceEntries(res.entries);

  res.outputResource(exe);
  fs.writeFileSync(exePath, Buffer.from(exe.generate()));
  console.log("  • icoon en versie-info gezet in", path.basename(exePath));
};

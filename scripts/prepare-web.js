// Monta www/ para o Capacitor a partir de application/release/index.html,
// que é a versão em arquivo único (bibliotecas e fontes embutidas, funciona offline).
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const release = path.join(root, "application", "release", "index.html");
const out = path.join(root, "www");

if (!fs.existsSync(release)) throw new Error("Não encontrei " + release);
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
fs.copyFileSync(release, path.join(out, "index.html"));
console.log("www/ pronto");

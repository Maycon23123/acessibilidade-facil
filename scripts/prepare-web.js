// Copia application/ para www/ e troca as bibliotecas de CDN por cópias locais,
// para o app funcionar offline no celular. A pasta application/ não é alterada.
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const src = path.join(root, "application");
const out = path.join(root, "www");
const vendor = path.join(out, "vendor");

fs.rmSync(out, { recursive: true, force: true });
fs.cpSync(src, out, { recursive: true });
fs.mkdirSync(vendor, { recursive: true });

const copy = (from, to) => {
  if (!fs.existsSync(from)) throw new Error("Arquivo não encontrado: " + from);
  fs.copyFileSync(from, path.join(vendor, to));
};
const pdf = path.join(root, "node_modules/pdfjs-dist/build");
copy(path.join(pdf, "pdf.min.js"), "pdf.min.js");
copy(path.join(pdf, "pdf.worker.min.js"), "pdf.worker.min.js");
copy(path.join(root, "node_modules/mammoth/mammoth.browser.min.js"), "mammoth.browser.min.js");

const indexPath = path.join(out, "index.html");
let html = fs.readFileSync(indexPath, "utf8");
const before = html;
html = html
  .replace(/https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/pdf\.js\/[\d.]+\/pdf\.min\.js/, "./vendor/pdf.min.js")
  .replace(/https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/mammoth\/[\d.]+\/mammoth\.browser\.min\.js/, "./vendor/mammoth.browser.min.js")
  .replace(/\s*<link rel="preconnect"[^>]*>/g, "")
  .replace(/\s*<link\s+href="https:\/\/fonts\.googleapis\.com[^>]*>/, "")
  .replace(
    "</head>",
    '  <script>if (window.pdfjsLib) pdfjsLib.GlobalWorkerOptions.workerSrc = "./vendor/pdf.worker.min.js";</script>\n  </head>'
  );
if (html === before || html.includes("cdnjs.cloudflare.com")) {
  throw new Error("Não consegui trocar as bibliotecas de CDN no index.html");
}
fs.writeFileSync(indexPath, html);
console.log("www/ pronto");

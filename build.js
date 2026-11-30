// Crea index.html (pagina completa per GitHub Pages) da src/scheda.html (usata anche per la pagina su claude.ai).
const fs = require("fs");
const body = fs.readFileSync(__dirname + "/src/scheda.html", "utf8");
const head = '<!doctype html><html lang="it"><head><meta charset="utf-8">' +
  '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">' +
  '<meta name="theme-color" content="#16201C">' +
  '<style>:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}img{max-width:100%}[hidden]{display:none!important}</style>' +
  '</head><body>\n';
fs.writeFileSync(__dirname + "/index.html", head + body + "\n</body></html>\n");
console.log("index.html creato");

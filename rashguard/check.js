// Falha o build se sobrar algum {{PLACEHOLDER}} no index.html.
// Assim a LP nunca vai ao ar com "{{PRECO}}" visível.
const fs = require("fs");
const html = fs.readFileSync(__dirname + "/index.html", "utf8");
const left = [...new Set(html.match(/\{\{[A-Z_]+\}\}/g) || [])];
if (left.length) {
  console.error("Campos pendentes no index.html: " + left.join(", "));
  process.exit(1);
}
console.log("OK: nenhum campo pendente.");

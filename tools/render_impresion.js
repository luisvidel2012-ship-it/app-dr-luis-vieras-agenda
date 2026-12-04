// node tools/render_impresion.js  (requiere playwright)
const { chromium } = require("playwright"); const path = require("path");
(async () => {
  const b = await chromium.launch(); const q = path.resolve(__dirname, "../qr");
  for (const [n, w, h] of [["tarjeta-9x5", 340, 189], ["afiche-A4", 794, 1123]]) {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: n === "afiche-A4" ? 3 : 8 });
    await p.goto("file://" + q + "/" + n + ".html"); await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: q + "/" + n + ".png" });
    await p.pdf({ path: q + "/" + n + ".pdf", preferCSSPageSize: true, printBackground: true });
  }
  await b.close();
})();

// Rendert das Lehrbuch als PDF: node render.js <html> <pdf>
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const [src, out] = process.argv.slice(2);
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + path.resolve(src), { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true, displayHeaderFooter: true,
    headerTemplate: '<span></span>',
    footerTemplate: '<div style="width:100%;font:8px sans-serif;color:#5a6270;padding:0 17mm;display:flex;justify-content:space-between"><span>Segelprofi · Lehrbuch Funk (SRC)</span><span class="pageNumber"></span></div>' });
  await b.close();
})();

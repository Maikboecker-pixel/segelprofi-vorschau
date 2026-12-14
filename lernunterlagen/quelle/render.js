// Rendert ein Lehrbuch als PDF: node render.js <html> <pdf> [Fußzeilentext]
// Seite 1 (Cover) ohne Fußzeile, ab Seite 2 mit Fußzeile und Seitenzahl. Zusammenführen macht build.sh.
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const [src, out, fuss = 'Segelprofi · Lehrbuch Funk (SRC)'] = process.argv.slice(2);
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + path.resolve(src), { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const base = { format: 'A4', printBackground: true, preferCSSPageSize: true };
  await p.pdf({ ...base, path: out.replace(/\.pdf$/, '.cover.pdf'), pageRanges: '1' });
  await p.pdf({ ...base, path: out, displayHeaderFooter: true, headerTemplate: '<span></span>',
    footerTemplate: '<div style="width:100%;font:8px sans-serif;color:#5a6270;padding:0 17mm;display:flex;justify-content:space-between"><span>' + fuss + '</span><span class="pageNumber"></span></div>' });
  await b.close();
})();

import puppeteer from '/Users/chiragpatnaik/.npm/_npx/8003d8991b0d346b/node_modules/puppeteer-core/lib/esm/puppeteer/puppeteer-core.js';
const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: false,
  userDataDir: '/private/tmp/claude-501/flymate-shots-profile', args: ['--enable-unsafe-webgpu', '--window-size=1180,1000', '--hide-scrollbars'], defaultViewport: { width: 1180, height: 1000, deviceScaleFactor: 2 } });
const page = await browser.newPage();
await page.goto('http://localhost:8791/go.html?weights=local', { waitUntil: 'load' });
await page.waitForFunction(() => window.flymate && window.flymate.brain(), { timeout: 180000 });
const click = p => page.evaluate(p => document.querySelector(`#board [data-p="${p}"]`).dispatchEvent(new MouseEvent('click', { bubbles: true })), p);
const wait = () => page.waitForFunction(() => document.getElementById('status').innerText.startsWith('Your move'), { timeout: 60000 });
for (const p of [40, 20, 60, 24, 56, 30]) { await click(p); await wait(); }
console.log(await page.evaluate(() => document.getElementById('moves').innerText));
await page.screenshot({ path: 'shots/5-go.png', clip: { x: 0, y: 0, width: 1180, height: 990 } });
await browser.close();

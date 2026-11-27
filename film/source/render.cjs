// Renders film.html. Modes:
//   node render.cjs stills 1.0 5.2 ...   → stills/t-<time>.jpg (one frame per beat, for review)
//   node render.cjs audio                → audio.wav + narration.txt
//   node render.cjs full                 → build-ish-story.mp4 (60fps, 3 subframes blended with tmix, audio muxed)
// Uses puppeteer-core with the installed Chrome (stands in for Playwright, which isn't installed here).
const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const puppeteer = require(path.join(__dirname, '../vid/node_modules/puppeteer-core'));
const FFMPEG = process.env.FFMPEG;
const DIR = __dirname;
const [mode, ...args] = process.argv.slice(2);
const FPS = 60, SUB = 3, DUR = 45;

const types = { '.html': 'text/html', '.js': 'text/javascript', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  const f = path.join(DIR, decodeURIComponent(req.url.split('?')[0]));
  if (!f.startsWith(DIR) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});

const fmt = (s) => { const m = Math.floor(s / 60); return `${String(m).padStart(2, '0')}:${(s - m * 60).toFixed(2).padStart(5, '0')}`; };

(async () => {
  await new Promise((r) => server.listen(4599, r));
  const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--autoplay-policy=no-user-gesture-required'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080 });
  page.on('pageerror', (e) => console.error('PAGE ERROR', e.message));
  await page.goto('http://localhost:4599/film.html', { waitUntil: 'load' });
  await page.evaluate(() => window.ready);
  const grab = (t, q = 0.92) => page.evaluate((t, q) => { window.seek(t); return document.getElementById('c').toDataURL('image/jpeg', q).slice(23); }, t, q);

  if (mode === 'stills') {
    fs.mkdirSync(path.join(DIR, 'stills'), { recursive: true });
    for (const a of args) fs.writeFileSync(path.join(DIR, 'stills', `t-${a}.jpg`), Buffer.from(await grab(parseFloat(a), 0.85), 'base64'));
    console.log('stills', args.length);
  }

  if (mode === 'audio' || mode === 'full') {
    const wav = await page.evaluate(() => window.renderAudio());
    fs.writeFileSync(path.join(DIR, 'audio.wav'), Buffer.from(wav, 'base64'));
    const lines = await page.evaluate(() => window.LINES);
    const words = lines.reduce((n, l) => n + l[2].split(/\s+/).length, 0);
    fs.writeFileSync(path.join(DIR, 'narration.txt'),
      `build.ish — 45s short · narration (first person, as build.ish)\n${words} words. Times are start → end in mm:ss.ss.\n\n` +
      lines.map(([a, b, s, end], i) => `${String(i + 1).padStart(2, '0')}  ${fmt(a)} → ${fmt(b)}  ${s}${end ? '   (over the end card)' : ''}`).join('\n') + '\n');
    console.log('audio.wav + narration.txt', words, 'words');
  }

  if (mode === 'full') {
    // Every output frame = 3 subframes across its 1/60s, blended by tmix (motion blur that follows speed and direction).
    const ff = spawn(FFMPEG, ['-y', '-hide_banner', '-loglevel', 'error',
      '-f', 'image2pipe', '-framerate', String(FPS * SUB), '-c:v', 'mjpeg', '-i', '-',
      '-i', path.join(DIR, 'audio.wav'),
      '-filter_complex', `[0:v]tmix=frames=${SUB},select='eq(mod(n\\,${SUB})\\,${SUB - 1})',setpts=N/${FPS}/TB,format=yuv420p[v]`,
      '-map', '[v]', '-map', '1:a', '-r', String(FPS), '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart',
      path.join(DIR, 'build-ish-story.mp4')], { stdio: ['pipe', 'inherit', 'inherit'] });
    const total = DUR * FPS;
    const t0 = Date.now();
    for (let f = 0; f < total; f++) {
      for (let s = 0; s < SUB; s++) {
        const buf = Buffer.from(await grab((f + s / SUB) / FPS), 'base64');
        if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
      }
      if (f % 300 === 0) console.log(`frame ${f}/${total}  ${((Date.now() - t0) / 1000).toFixed(0)}s`);
    }
    ff.stdin.end();
    await new Promise((r) => ff.on('close', r));
    console.log('done', ((Date.now() - t0) / 1000).toFixed(0), 's');
  }
  await browser.close();
  server.close();
})().catch((e) => { console.error(e); process.exit(1); });

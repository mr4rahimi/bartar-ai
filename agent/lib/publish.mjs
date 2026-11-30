/** گام‌های بعد از نوشتن خبر: گیت ← بیلد ← دیپلوی ← IndexNow */
import { execSync, execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { CONFIG, ROOT } from './config.mjs';
import { log } from './log.mjs';

const sh = (cmd, opts = {}) => execSync(cmd, { cwd: ROOT, stdio: 'pipe', encoding: 'utf8', timeout: 15 * 60_000, ...opts });

export function gitPull() {
  if (!CONFIG.gitPush) return;
  try { sh('git pull --rebase --autostash'); } catch (e) { log('git pull خطا:', e.stderr || e.message); }
}

/** کامیت محلی همیشه؛ شکست پوش فقط هشدار (کامیت می‌ماند و اجرای بعد پوش می‌شود) — نباید جلوی انتشار را بگیرد */
export function gitCommit(message, paths) {
  if (!CONFIG.gitPush) return;
  try {
    // execFileSync بدون شل: پیام چندخطی و نام فایل‌ها بی‌نیاز از نقل‌قول
    const git = (...a) => execFileSync('git', a, { cwd: ROOT, stdio: 'pipe', encoding: 'utf8' });
    git('add', '--', ...paths);
    git('-c', 'user.name=Bartar AI Agent', '-c', 'user.email=agent@ai.bartar-repairer.com', 'commit', '-q', '-m', message);
  } catch (e) { log('git commit خطا:', (e.stderr || e.message).slice(0, 300)); return; }
  gitPush();
}

export function gitPush() {
  if (!CONFIG.gitPush) return;
  try {
    try { sh('git push -q'); } catch { sh('git pull --rebase -q'); sh('git push -q'); }
    log('گیت: پوش شد');
  } catch (e) { log('⚠ git push ناموفق (کامیت محلی ماند):', (e.stderr || e.message).slice(0, 300)); }
}

const NEWS_DIR = 'src/content/news';
const PENDING_DIRS = [NEWS_DIR, 'src/content/weekly'];
const git = (...a) => execFileSync('git', a, { cwd: ROOT, stdio: 'pipe', encoding: 'utf8' });

/**
 * بیلد با خودترمیمی: اگر گارد postbuild صفحه‌ی یک خبر مشخص را رد کند، فقط همان خبر draft: true می‌شود
 * و دوباره بیلد می‌شود؛ یک خبر خراب دیگر جلوی انتشار بقیه را نمی‌گیرد (۲۰۲۶-۱۱-۲۴ تا ۳۰: ۶ روز توقف).
 * خبرهای قرنطینه‌شده برگردانده می‌شوند تا در گزارش بیایند. خطای غیرخبری همچنان پرتاب می‌شود.
 */
export function build() {
  const quarantined = [];
  for (let attempt = 0; ; attempt++) {
    log('بیلد…');
    try {
      const out = sh('npm run build');
      log(out.split('\n').filter((l) => /postbuild|page\(s\) built|error/i.test(l)).join(' | '));
      return quarantined;
    } catch (e) {
      const text = `${e.stdout ?? ''}\n${e.stderr ?? ''}\n${e.message ?? ''}`;
      const bad = [...new Set([...text.matchAll(/^\s*- \/news\/([a-z0-9-]+)\/index\.html: (.+)$/gm)].map((m) => `${m[1]}\t${m[2]}`))];
      const slugs = [...new Set(bad.map((b) => b.split('\t')[0]))].filter((s) => !quarantined.some((q) => q.slug === s));
      if (attempt >= 3 || !slugs.length) throw e;
      for (const slug of slugs) {
        const file = join(ROOT, NEWS_DIR, `${slug}.md`);
        if (!existsSync(file)) throw e;
        const md = readFileSync(file, 'utf8');
        const fixed = /^draft:.*$/m.test(md) ? md.replace(/^draft:.*$/m, 'draft: true') : md.replace(/^---\n/, '---\ndraft: true\n');
        writeFileSync(file, fixed);
        const why = bad.filter((b) => b.startsWith(slug + '\t')).map((b) => b.split('\t')[1]).join('؛ ');
        quarantined.push({ slug, why });
        log(`⚠ قرنطینه (draft: true): ${slug} — ${why}`);
      }
    }
  }
}

/** همه‌ی خبرها و جمع‌بندی‌های هفتگی کامیت‌نشده (تازه، ویرایش‌شده، قرنطینه‌شده یا مانده از اجرای شکست‌خورده) را کامیت می‌کند */
export function commitPendingNews(message) {
  if (!CONFIG.gitPush) return;
  try {
    if (!git('status', '--porcelain', '--', ...PENDING_DIRS).trim()) return;
    git('add', '--', ...PENDING_DIRS);
    git('-c', 'user.name=Bartar AI Agent', '-c', 'user.email=agent@ai.bartar-repairer.com', 'commit', '-q', '-m', message);
    log('گیت: خبرهای مانده کامیت شد');
  } catch (e) { log('git commit خطا:', (e.stderr || e.message).slice(0, 300)); }
}

export function deploy() {
  if (!CONFIG.deployCmd) { log('DEPLOY_CMD خالی است؛ دیپلوی رد شد'); return; }
  log('دیپلوی…');
  sh(CONFIG.deployCmd, { stdio: 'inherit' });
}

/** IndexNow: Bing، Yandex، Seznam و … را فوری خبر می‌کند (گوگل از سایت‌مپ خبری می‌خواند) */
export async function indexNow(paths) {
  if (!CONFIG.indexNowKey || !paths.length) return;
  const host = new URL(CONFIG.siteUrl).host;
  const body = {
    host, key: CONFIG.indexNowKey, keyLocation: `${CONFIG.siteUrl}/${CONFIG.indexNowKey}.txt`,
    urlList: [...paths.map((p) => CONFIG.siteUrl + p), `${CONFIG.siteUrl}/`, `${CONFIG.siteUrl}/news-sitemap.xml`],
  };
  try {
    const res = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify(body) });
    log(`IndexNow → ${res.status}`);
  } catch (e) { log('IndexNow خطا:', e.message); }
}

(function () {
  'use strict';
  const compiledVersion = '4df05994ebd359b54f4e3800';

  // Packaging hook: node dist/site-update.js --stamp
  // Hash the files users receive. Normalizing this stamp keeps repeat builds stable.
  if (typeof window === 'undefined') {
    if (typeof process === 'undefined' || process.argv[2] !== '--stamp') return;
    const fs = require('node:fs');
    const path = require('node:path');
    const crypto = require('node:crypto');
    const root = __dirname;
    const marker = /const compiledVersion = '[a-f0-9]{24}';/;
    const placeholder = "const compiledVersion = 'BUILD';";
    const script = fs.readFileSync(__filename, 'utf8');

    function filesIn(directory) {
      return fs.readdirSync(directory, {withFileTypes: true}).flatMap(function (entry) {
        if (entry.name.startsWith('.')) return [];
        const full = path.join(directory, entry.name);
        if (entry.isDirectory()) return filesIn(full);
        return entry.isFile() ? [full] : [];
      });
    }

    // Keep the public entry URL stable, but never mix CSS/data/scripts from
    // different deployments. Exclude the generated query from the hash.
    const indexFile = path.join(root,'index.html');
    const html = fs.readFileSync(indexFile,'utf8');
    const assets = /((?:src|href)="[\w./-]+\.(?:js|css))(?:\?v=[a-f0-9]+)?"/g;
    const cleanHtml = html.replace(assets,'$1"');
    const bundle = crypto.createHash('sha256');
    for (const file of filesIn(root).sort()) {
      const relative = path.relative(root, file).split(path.sep).join('/');
      if (relative === 'site-version.json') continue;
      const content = file === __filename ? script.replace(marker, placeholder) : file === indexFile ? cleanHtml : fs.readFileSync(file);
      const digest = crypto.createHash('sha256').update(content).digest('hex');
      bundle.update(relative + '\0' + digest + '\0');
    }
    const version = bundle.digest('hex').slice(0, 24);
    const versionedHtml = cleanHtml.replace(assets, '$1?v=' + version + '"');
    if (html !== versionedHtml) fs.writeFileSync(indexFile, versionedHtml);
    const manifestFile = path.join(root, 'site-version.json');
    const manifest = JSON.stringify({version}) + '\n';
    if (!marker.test(script)) throw new Error('Build marker missing in site-update.js');
    if (compiledVersion !== version) {
      fs.writeFileSync(__filename, script.replace(marker, "const compiledVersion = '" + version + "';"));
    }
    if (!fs.existsSync(manifestFile) || fs.readFileSync(manifestFile, 'utf8') !== manifest) {
      fs.writeFileSync(manifestFile, manifest);
    }
    process.stdout.write('Site version ' + version + '\n');
    return;
  }

  if (!/^https?:$/.test(location.protocol) || typeof fetch !== 'function') return;
  const source = document.currentScript;
  const manifestUrl = new URL('site-version.json', source && source.src || location.href);
  let pending = false;
  let notice;
  let announcedVersion;
  let observer;

  function mountNotice() {
    const target = document.querySelector('dialog[open]') || document.body;
    if (notice && target && notice.parentElement !== target) target.appendChild(notice);
  }

  function clearNotice() {
    if (observer) { observer.disconnect(); observer = null; }
    if (notice) { notice.remove(); notice = null; }
  }

  function displayVersion(version) {
    if (version === compiledVersion) {
      clearNotice();
      announcedVersion = null;
      return;
    }
    if (announcedVersion === version) return;
    clearNotice();
    announcedVersion = version;
    notice = document.createElement('aside');
    notice.setAttribute('aria-label', '网站版本更新');
    notice.style.cssText = 'position:fixed;z-index:2147483646;right:max(12px,env(safe-area-inset-right));bottom:max(12px,env(safe-area-inset-bottom));max-width:calc(100vw - 24px);box-sizing:border-box;padding:10px 12px;display:flex;align-items:center;flex-wrap:wrap;gap:8px;border:1px solid #436856;border-radius:8px;background:#172b22;color:#fff;box-shadow:0 4px 16px #0003;font:15px/1.4 system-ui,sans-serif';
    const status = document.createElement('span');
    status.setAttribute('role', 'status');
    status.textContent = '图鉴已更新';
    const refresh = document.createElement('button');
    refresh.type = 'button';
    refresh.textContent = '刷新查看';
    refresh.style.cssText = 'font:inherit;font-weight:650;color:#172b22;background:#acea99;border:0;border-radius:4px;padding:5px 10px;cursor:pointer';
    refresh.addEventListener('click', function () {
      location.reload();
    });
    const close = document.createElement('button');
    close.type = 'button';
    close.textContent = '稍后';
    close.setAttribute('aria-label', '稍后刷新，关闭本次提示');
    close.style.cssText = 'font:inherit;color:#fff;background:transparent;border:0;padding:5px 6px;cursor:pointer';
    close.addEventListener('click', clearNotice);
    notice.append(status, refresh, close);
    mountNotice();
    // A modal dialog sits above fixed page elements. Keep the prompt reachable while browsing a model.
    if (typeof MutationObserver === 'function') {
      observer = new MutationObserver(mountNotice);
      observer.observe(document.body, {attributes:true, subtree:true, attributeFilter:['open']});
    }
  }

  async function checkVersion() {
    if (pending || document.hidden || navigator.onLine === false) return;
    pending = true;
    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    let timer;
    try {
      const url = new URL(manifestUrl.href);
      url.searchParams.set('_', String(Date.now()));
      const options = {cache:'no-store', credentials:'same-origin'};
      if (controller) options.signal = controller.signal;
      const read = fetch(url.href, options).then(function (response) {
        return response.ok ? response.json() : null;
      });
      const timeout = new Promise(function (resolve) {
        timer = setTimeout(function () {
          if (controller) controller.abort();
          resolve(null);
        }, 8000);
      });
      const result = await Promise.race([read, timeout]);
      if (result && typeof result.version === 'string' && /^[a-f0-9]{24}$/.test(result.version)) {
        displayVersion(result.version);
      }
    } catch (_) {
      // Offline, expired previews, and mid-deployment errors leave the current document readable.
    } finally {
      clearTimeout(timer);
      pending = false;
    }
  }

  document.addEventListener('visibilitychange', checkVersion);
  window.addEventListener('online', checkVersion);
  window.addEventListener('pageshow', checkVersion);
  window.setInterval(checkVersion, 60000);
  checkVersion();
})();

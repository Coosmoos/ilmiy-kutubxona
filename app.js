// Loader. Browsers keep this file for up to 10 minutes, so it stays unchanged and always fetches fresh code.
(() => {
  const base = document.currentScript.src.replace(/app\.js.*$/, ''), v = '?t=' + Date.now();
  const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = base + 'style.css' + v;
  const js = document.createElement('script'); js.src = base + 'main.js' + v;
  document.head.append(css, js);
})();

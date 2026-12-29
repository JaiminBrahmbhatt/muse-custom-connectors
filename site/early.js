// The copy on GitHub Pages sits in a subfolder, where the site's links don't work. Send visitors to the same page on the main site.
if (location.hostname.endsWith('.github.io')) location.replace('https://muse-custom-connectors.vercel.app' + location.pathname.replace(/^\/[^/]+/, '') + location.search + location.hash);
// Runs before anything is drawn, so a saved theme never flashes the wrong colors.
try {
  const root = document.documentElement, theme = localStorage.theme, mode = localStorage.mode;
  if (/^(neutral|stone|matcha|butter|chocolate|y2k|gothic)$/.test(theme)) {
    root.dataset.astryxTheme = theme;
    document.write('<link rel="stylesheet" data-look="' + theme + '" href="/themes/' + theme + '.css">');
  }
  if (theme === 'gothic') root.dataset.theme = 'dark';
  else if (mode === 'light' || mode === 'dark') root.dataset.theme = mode;
} catch {}

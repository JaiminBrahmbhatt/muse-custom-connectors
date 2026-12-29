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

import { useEffect, useMemo, useState } from 'react';
import { CssBaseline, GlobalStyles } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import { Outlet, useLocation } from 'react-router-dom';
import { buildMuiTheme, getTokens } from '../themes';
import { ColorModeContext, initialMode, saveMode } from '../themes/colorMode';

// Gère le défilement : ancre (#section) ou haut de page à chaque navigation.
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const timer = setTimeout(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0 });
    return undefined;
  }, [pathname, hash]);
  return null;
}

// Racine commune : thème MUI (clair / sombre), styles globaux et gestion du défilement.
// Enveloppe le site (SiteLayout) et les pages de connexion / inscription.
export default function ThemeShell() {
  const [mode, setMode] = useState(initialMode);
  const tokens = useMemo(() => getTokens(mode), [mode]);
  const muiTheme = useMemo(() => buildMuiTheme(tokens), [tokens]);
  const colorMode = useMemo(
    () => ({
      mode,
      toggle: () =>
        setMode((m) => {
          const next = m === 'dark' ? 'light' : 'dark';
          saveMode(next);
          return next;
        }),
    }),
    [mode],
  );
  const c = tokens.colors;

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={muiTheme}>
        <CssBaseline />
        <GlobalStyles
          styles={{
            ':root': {
              colorScheme: mode,
              '--femme-primary': c.primary,
              '--femme-bg': c.bg,
              '--femme-surface': c.surface,
              '--femme-text': c.text,
            },
            body: { backgroundColor: c.bg, color: c.text, transition: 'background-color .3s, color .3s' },
            '::selection': { background: c.primary, color: c.onPrimary },
            '*:focus-visible': { outline: `2px solid ${c.primary}`, outlineOffset: 2 },
            'section[id]': { scrollMarginTop: 96 },
          }}
        />
        <ScrollManager />
        <Outlet />
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}

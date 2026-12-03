import { useEffect } from 'react';
import { Box, CssBaseline, GlobalStyles } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { buildMuiTheme, tokens } from '../themes';
import Header from '../components/Header';
import Footer from '../components/Footer';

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

const muiTheme = buildMuiTheme(tokens);

export default function SiteLayout() {
  const { pathname } = useLocation();
  const c = tokens.colors;
  // Les pages de l'espace démo gardent la même transition pour toutes les sous-pages.
  const pageKey = pathname.startsWith('/app') ? 'app' : pathname;

  return (
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      <GlobalStyles
        styles={{
          ':root': {
            '--femme-primary': c.primary,
            '--femme-bg': c.bg,
            '--femme-surface': c.surface,
            '--femme-text': c.text,
          },
          body: { backgroundColor: c.bg, color: c.text },
          '::selection': { background: c.primary, color: c.onPrimary },
          '*:focus-visible': { outline: `2px solid ${c.primary}`, outlineOffset: 2 },
          'section[id]': { scrollMarginTop: 96 },
        }}
      />
      <ScrollManager />
      <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Header />
        <Box component="main" sx={{ flex: 1 }}>
          <motion.div key={pageKey} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
            <Outlet />
          </motion.div>
        </Box>
        <Footer />
      </Box>
    </ThemeProvider>
  );
}

import { Box } from '@mui/material';
import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';

// En-tête + contenu + pied de page. Le thème est fourni par ThemeShell.
export default function SiteLayout() {
  const { pathname } = useLocation();
  // Les pages de l'espace application gardent la même transition pour toutes les sous-pages.
  const pageKey = pathname.startsWith('/app') ? 'app' : pathname;

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <Box component="main" sx={{ flex: 1 }}>
        <motion.div key={pageKey} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
          <Outlet />
        </motion.div>
      </Box>
      <Footer />
    </Box>
  );
}

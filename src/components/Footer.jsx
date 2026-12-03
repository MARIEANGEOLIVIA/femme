import { Box, Container, Link } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { Link as RouterLink } from 'react-router-dom';
import Logo from './Logo';
import { brand } from '../data/content';

// Pied de page volontairement compact : deux lignes au maximum sur ordinateur.
export default function Footer() {
  const { femme: t } = useTheme();
  const c = t.colors;
  const dark = t.number !== 2;

  const nav = [
    { label: 'Accueil', to: `/` },
    { label: 'Fonctionnalités', to: `/fonctionnalites` },
    { label: 'Tableau de bord', to: `/app` },
    { label: 'Contact', to: `/contact` },
  ];
  const useful = [
    { label: 'Avantages', to: `/#avantages` },
    { label: 'Paramètres', to: `/app/parametres` },
  ];

  const linkSx = {
    color: 'inherit',
    opacity: 0.85,
    fontSize: 13.5,
    textDecoration: 'none',
    '&:hover': { opacity: 1, textDecoration: 'underline' },
  };

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: dark ? c.primary : c.surface,
        color: dark ? c.onPrimary : c.text,
        borderTop: dark ? 'none' : `4px solid ${c.primary}`,
      }}
    >
      <Container maxWidth="xl" sx={{ py: { xs: 3, md: 2.5 } }}>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: { xs: 2, md: 4 }, justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
            <Logo light={dark} size={20} />
            <Box sx={{ fontSize: 13.5, opacity: 0.8 }}>{brand.signature}</Box>
          </Box>
          <Box component="nav" aria-label="Pied de page" sx={{ display: 'flex', flexWrap: 'wrap', gap: { xs: 1.5, md: 2.5 } }}>
            {nav.map((l) => (
              <Link key={l.label} component={RouterLink} to={l.to} sx={linkSx}>{l.label}</Link>
            ))}
            <Box component="span" sx={{ opacity: 0.35, display: { xs: 'none', sm: 'inline' } }}>|</Box>
            {useful.map((l) => (
              <Link key={l.label} component={RouterLink} to={l.to} sx={linkSx}>{l.label}</Link>
            ))}
          </Box>
        </Box>
        <Box sx={{ mt: 1.5, pt: 1.5, borderTop: `1px solid ${dark ? 'rgba(255,255,255,0.15)' : c.border}`, fontSize: 12, opacity: 0.7, display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: 'space-between' }}>
          <span>© 2026 FEMME+ — Maquette de démonstration. Données fictives, aucune information n’est envoyée.</span>
          <span>{brand.motto.join(' • ')}</span>
        </Box>
      </Container>
    </Box>
  );
}

import { AppBar, Box, Button, Container, Toolbar } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { Link as RouterLink } from 'react-router-dom';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import { useFeedback } from '../api/feedback';
import { useAuth } from '../auth/context';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';

// Barre du haut de l'application, sans la navigation du site vitrine.
export default function AppHeader() {
  const { femme: t } = useTheme();
  const { logout } = useAuth();
  const attempt = useFeedback();
  const c = t.colors;
  return (
    <AppBar position="sticky" elevation={0} sx={{ top: 0, bgcolor: `${c.bg}EB`, backdropFilter: 'blur(12px)', borderBottom: `1px solid ${c.border}`, color: c.text }}>
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ minHeight: { xs: 60, md: 68 }, gap: 1.5 }}>
          <Box component={RouterLink} to="/app" aria-label="FEMME+ — tableau de bord" sx={{ textDecoration: 'none', display: 'flex', mr: 'auto' }}>
            <Logo />
          </Box>
          <ThemeToggle sx={{ color: c.primary, border: `1.5px solid ${c.border}` }} />
          <Button variant="outlined" startIcon={<LogoutRoundedIcon />} onClick={() => attempt(logout)}>
            Se déconnecter
          </Button>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

import { useState } from 'react';
import { AppBar, Box, Button, Container, Drawer, IconButton, List, ListItemButton, Toolbar, Tooltip, Divider } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { NavLink, Link as RouterLink } from 'react-router-dom';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import LoginRoundedIcon from '@mui/icons-material/LoginRounded';
import PersonAddAlt1RoundedIcon from '@mui/icons-material/PersonAddAlt1Rounded';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';

const navItems = [
  { label: 'Accueil', to: `/`, end: true },
  { label: 'Fonctionnalités', to: `/fonctionnalites` },
  { label: 'Tableau de bord', to: `/app` },
  { label: 'Contact', to: `/contact` },
];

export default function Header() {
  const { femme: t } = useTheme();
  const [open, setOpen] = useState(false);
  const c = t.colors;
  const items = navItems;

  const linkSx = {
    position: 'relative',
    color: c.text,
    textDecoration: 'none',
    fontSize: 15,
    fontWeight: t.number === 2 ? 600 : 500,
    letterSpacing: t.number === 1 ? '0.06em' : 0,
    py: 1,
    transition: 'color .2s',
    '&:hover': { color: c.primary },
    '&::after': {
      content: '""',
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 2,
      height: t.number === 2 ? 3 : 1.5,
      borderRadius: 2,
      bgcolor: t.number === 3 ? c.secondary : c.primary,
      transform: 'scaleX(0)',
      transformOrigin: 'left',
      transition: 'transform .25s',
    },
    '&.active': { color: c.primary },
    '&.active::after, &:hover::after': { transform: 'scaleX(1)' },
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        top: 0,
        bgcolor: `${c.bg}EB`,
        backdropFilter: 'blur(12px)',
        borderBottom: `1px solid ${c.border}`,
        color: c.text,
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ minHeight: { xs: 64, md: 76 }, gap: { xs: 1, sm: 1.5, md: 3 } }}>
          <Box component={RouterLink} to={`/`} aria-label="FEMME+ — accueil" sx={{ textDecoration: 'none', display: 'flex' }}>
            <Logo />
          </Box>

          <Box component="nav" aria-label="Navigation principale" sx={{ display: { xs: 'none', md: 'flex' }, gap: 4, mx: 'auto' }}>
            {items.map((it) => (
              <Box key={it.to} component={NavLink} to={it.to} end={it.end} sx={linkSx}>
                {it.label}
              </Box>
            ))}
          </Box>

          <ThemeToggle sx={{ ml: { xs: 'auto', md: 0 }, color: c.primary, border: `1.5px solid ${c.border}` }} />

          {/* Connexion / inscription : texte + icône dès 600 px, icônes seules en dessous */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.75, sm: 1.5 } }}>
            <Button
              component={RouterLink} to="/connexion" onClick={() => setOpen(false)}
              variant="outlined"
              color="primary"
              startIcon={<LoginRoundedIcon />}
              sx={{ display: { xs: 'none', sm: 'inline-flex' } }}
            >
              Se connecter
            </Button>
            <Button
              component={RouterLink} to="/inscription" onClick={() => setOpen(false)}
              variant="contained"
              color="primary"
              startIcon={<PersonAddAlt1RoundedIcon />}
              sx={{ display: { xs: 'none', sm: 'inline-flex' } }}
            >
              S’inscrire
            </Button>
            <Tooltip title="Se connecter">
              <IconButton
                component={RouterLink} to="/connexion" onClick={() => setOpen(false)}
                aria-label="Se connecter"
                sx={{ display: { xs: 'inline-flex', sm: 'none' }, color: c.primary, border: `1.5px solid ${c.primary}` }}
              >
                <LoginRoundedIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="S’inscrire">
              <IconButton
                component={RouterLink} to="/inscription" onClick={() => setOpen(false)}
                aria-label="S’inscrire"
                sx={{ display: { xs: 'inline-flex', sm: 'none' }, bgcolor: c.primary, color: c.onPrimary, '&:hover': { bgcolor: c.primaryDark } }}
              >
                <PersonAddAlt1RoundedIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>

          <IconButton onClick={() => setOpen(true)} sx={{ display: { md: 'none' }, color: c.primary }} aria-label="Ouvrir le menu">
            <MenuRoundedIcon />
          </IconButton>
        </Toolbar>
      </Container>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)} slotProps={{ paper: { sx: { width: 290, bgcolor: c.bg } } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: 2.5 }}>
          <Logo size={22} />
          <IconButton onClick={() => setOpen(false)} aria-label="Fermer le menu">
            <CloseRoundedIcon />
          </IconButton>
        </Box>
        <Divider />
        <List sx={{ px: 1 }}>
          {items.map((it) => (
            <ListItemButton
              key={it.to}
              component={NavLink}
              to={it.to}
              end={it.end}
              onClick={() => setOpen(false)}
              sx={{ borderRadius: 2, py: 1.5, fontWeight: 600, '&.active': { color: c.primary, bgcolor: c.surfaceAlt } }}
            >
              {it.label}
            </ListItemButton>
          ))}
        </List>
        <Box sx={{ p: 2, display: 'grid', gap: 1.5 }}>
          <Button variant="contained" startIcon={<PersonAddAlt1RoundedIcon />} component={RouterLink} to="/inscription" onClick={() => setOpen(false)}>
            S’inscrire
          </Button>
          <Button variant="outlined" startIcon={<LoginRoundedIcon />} component={RouterLink} to="/connexion" onClick={() => setOpen(false)}>
            Se connecter
          </Button>
        </Box>
      </Drawer>

    </AppBar>
  );
}

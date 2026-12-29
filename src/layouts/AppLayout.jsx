import { Badge, Box, Container } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded';
import NotificationsRoundedIcon from '@mui/icons-material/NotificationsRounded';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded';
import { modules } from '../data/content';
import FeedbackProvider from '../api/FeedbackProvider';
import useResource from '../api/useResource';
import { useAuth } from '../auth/context';

// Espace « application » : barre latérale (ordinateur)
// ou onglets défilants (mobile / tablette).
export default function AppLayout() {
  const { femme: t } = useTheme();
  const { pathname } = useLocation();
  const c = t.colors;
  const base = '/app';
  const { user } = useAuth();
  // Relu à chaque changement de page pour garder le compteur à jour.
  const notifications = useResource('/notifications', pathname);
  const unread = notifications.data?.unread ?? 0;

  const main = [
    { label: 'Tableau de bord', to: base, icon: DashboardRoundedIcon, end: true },
    ...modules.map((m) => ({ label: m.title, to: `${base}/${m.key}`, icon: m.icon })),
  ];
  const account = [
    { label: 'Notifications', to: `${base}/notifications`, icon: NotificationsRoundedIcon, badge: unread },
    { label: 'Profil', to: `${base}/profil`, icon: PersonRoundedIcon },
    { label: 'Paramètres', to: `${base}/parametres`, icon: SettingsRoundedIcon },
  ];

  const itemSx = {
    display: 'flex',
    alignItems: 'center',
    gap: 1.5,
    px: 1.75,
    py: 1.1,
    borderRadius: `${Math.min(t.radius, 14)}px`,
    color: c.muted,
    textDecoration: 'none',
    fontSize: 14.5,
    fontWeight: 500,
    whiteSpace: 'nowrap',
    transition: 'background .2s, color .2s',
    '&:hover': { bgcolor: c.surfaceAlt, color: c.text },
    '&.active': {
      bgcolor: c.primary,
      color: c.onPrimary,
      boxShadow: t.shadow,
    },
  };

  const renderItem = (it) => {
    const Icon = it.icon;
    return (
      <Box key={it.to} component={NavLink} to={it.to} end={it.end} sx={itemSx}>
        {it.badge ? (
          <Badge badgeContent={it.badge} color="secondary" sx={{ '& .MuiBadge-badge': { border: `2px solid ${c.surface}` } }}>
            <Icon fontSize="small" />
          </Badge>
        ) : (
          <Icon fontSize="small" />
        )}
        {it.label}
      </Box>
    );
  };

  return (
    <Container maxWidth="xl" sx={{ py: { xs: 2, md: 4 } }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '250px 1fr' }, gap: { xs: 2, lg: 4 }, alignItems: 'start' }}>
        {/* Barre latérale ordinateur */}
        <Box
          component="aside"
          aria-label="Modules"
          sx={{
            display: { xs: 'none', lg: 'flex' },
            flexDirection: 'column',
            gap: 0.5,
            position: 'sticky',
            top: 100,
            p: 1.5,
            bgcolor: c.surface,
            border: `1px solid ${c.border}`,
            borderRadius: `${t.cardRadius}px`,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, p: 1.5, mb: 1 }}>
            <Box sx={{ width: 40, height: 40, flexShrink: 0, borderRadius: '50%', bgcolor: c.primary, color: c.onPrimary, display: 'grid', placeItems: 'center', fontWeight: 700 }}>
              {user.firstName[0]}{user.lastName[0]}
            </Box>
            <Box sx={{ minWidth: 0 }}>
              <Box sx={{ fontWeight: 600, fontSize: 14.5 }}>{user.firstName} {user.lastName}</Box>
              <Box sx={{ fontSize: 12, color: c.muted, overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.email}</Box>
            </Box>
          </Box>
          {main.map(renderItem)}
          <Box sx={{ height: '1px', bgcolor: c.border, my: 1 }} />
          {account.map(renderItem)}
        </Box>

        {/* Onglets mobile / tablette */}
        <Box
          component="nav"
          aria-label="Modules"
          sx={{
            display: { xs: 'flex', lg: 'none' },
            gap: 0.75,
            overflowX: 'auto',
            pb: 1,
            mx: { xs: -2, sm: -3 },
            px: { xs: 2, sm: 3 },
            scrollbarWidth: 'none',
            '&::-webkit-scrollbar': { display: 'none' },
          }}
        >
          {[...main, ...account].map((it) => (
            <Box key={it.to} sx={{ flex: '0 0 auto', '& > a': { border: `1px solid ${c.border}`, bgcolor: c.surface } }}>
              {renderItem(it)}
            </Box>
          ))}
        </Box>

        <Box sx={{ minWidth: 0 }}>
          <motion.div key={pathname} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
            <FeedbackProvider>
              <Outlet context={{ notifications }} />
            </FeedbackProvider>
          </motion.div>
        </Box>
      </Box>
    </Container>
  );
}

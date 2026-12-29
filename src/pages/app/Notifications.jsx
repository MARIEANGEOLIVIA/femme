import { useState } from 'react';
import { Box, Button, IconButton, Tab, Tabs } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import ChecklistRoundedIcon from '@mui/icons-material/ChecklistRounded';
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded';
import AutorenewRoundedIcon from '@mui/icons-material/AutorenewRounded';
import AccountBalanceWalletRoundedIcon from '@mui/icons-material/AccountBalanceWalletRounded';
import FlagRoundedIcon from '@mui/icons-material/FlagRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import DoneAllRoundedIcon from '@mui/icons-material/DoneAllRounded';
import Panel, { PageTitle } from '../../components/widgets/Panel';
import Pending from '../../components/widgets/Pending';
import { api } from '../../api/client';
import { useFeedback } from '../../api/feedback';
import { useOutletContext } from 'react-router-dom';

const ICONS = {
  tache: ChecklistRoundedIcon,
  agenda: CalendarMonthRoundedIcon,
  habitude: AutorenewRoundedIcon,
  budget: AccountBalanceWalletRoundedIcon,
  objectif: FlagRoundedIcon,
};

export default function Notifications() {
  const { femme: t } = useTheme();
  const c = t.colors;
  const attempt = useFeedback();
  // Partagées avec AppLayout, qui affiche le compteur dans le menu.
  const { data, error, reload, update } = useOutletContext().notifications;
  const [tab, setTab] = useState('all');
  const change = (edit, action) => {
    update((d) => {
      const items = edit(d.items);
      return { items, unread: items.filter((n) => !n.read).length };
    });
    attempt(action, reload);
  };
  const markRead = (n) => {
    if (n.read) return;
    change((ns) => ns.map((x) => (x.id === n.id ? { ...x, read: true } : x)), () => api.patch(`/notifications/${n.id}/read`));
  };
  const markAllRead = () => change((ns) => ns.map((n) => ({ ...n, read: true })), () => api.post('/notifications/read-all'));
  const remove = (id) => change((ns) => ns.filter((x) => x.id !== id), () => api.delete(`/notifications/${id}`));

  if (!data) return <Pending error={error} reload={reload} />;
  const { items, unread } = data;
  const list = items.filter((n) => (tab === 'unread' ? !n.read : true));

  return (
    <>
      <PageTitle
        title="Notifications"
        text={`${unread} notification(s) non lue(s).`}
        action={<Button variant="outlined" startIcon={<DoneAllRoundedIcon />} disabled={!unread} onClick={markAllRead}>Tout marquer comme lu</Button>}
      />
      <Panel>
        <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 2 }}>
          <Tab value="all" label="Toutes" />
          <Tab value="unread" label={`Non lues (${unread})`} />
        </Tabs>
        {list.length === 0 && <Box sx={{ textAlign: 'center', py: 6, color: c.muted }}>Vous êtes à jour. Aucune notification.</Box>}
        <Box sx={{ display: 'grid', gap: 1 }}>
          {list.map((n) => {
            const Icon = ICONS[n.type];
            return (
              <Box
                key={n.id}
                onClick={() => markRead(n)}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  p: 1.75,
                  cursor: 'pointer',
                  borderRadius: `${Math.min(t.radius, 14)}px`,
                  bgcolor: n.read ? 'transparent' : c.surfaceAlt,
                  border: `1px solid ${n.read ? c.border : 'transparent'}`,
                }}
              >
                <Box sx={{ width: 42, height: 42, flexShrink: 0, display: 'grid', placeItems: 'center', borderRadius: t.number === 1 ? '3px' : '50%', bgcolor: n.read ? c.surfaceAlt : c.primary, color: n.read ? c.primary : c.onPrimary }}>
                  <Icon fontSize="small" />
                </Box>
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Box sx={{ fontWeight: n.read ? 500 : 700, fontSize: 14.5 }}>{n.title}</Box>
                  <Box sx={{ fontSize: 13, color: c.muted }}>{n.text} · {n.time}</Box>
                </Box>
                {!n.read && <Box sx={{ width: 9, height: 9, borderRadius: '50%', bgcolor: c.primary }} aria-label="Non lue" />}
                <IconButton
                  size="small"
                  aria-label={`Supprimer « ${n.title} »`}
                  onClick={(e) => {
                    e.stopPropagation();
                    remove(n.id);
                  }}
                >
                  <CloseRoundedIcon fontSize="small" />
                </IconButton>
              </Box>
            );
          })}
        </Box>
      </Panel>
    </>
  );
}

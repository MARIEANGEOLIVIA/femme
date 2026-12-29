import { useState } from 'react';
import { Alert, Box, Button, Snackbar, TextField, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import Panel, { PageTitle } from '../../components/widgets/Panel';
import { api } from '../../api/client';
import { useFeedback } from '../../api/feedback';
import useResource from '../../api/useResource';
import { useAuth } from '../../auth/context';

const FIELDS = ['firstName', 'lastName', 'email', 'city', 'bio'];

export default function Profile() {
  const { femme: t } = useTheme();
  const c = t.colors;
  const attempt = useFeedback();
  const { user, setUser } = useAuth();
  const { data: counts } = useResource('/users/me/stats');
  const [draft, setDraft] = useState({});
  const [editing, setEditing] = useState(false);
  const [toast, setToast] = useState(false);

  const save = async (e) => {
    e.preventDefault();
    if (!(await attempt(async () => setUser(await api.patch('/users/me', draft))))) return;
    setEditing(false);
    setToast(true);
  };

  const stats = [
    { label: 'Tâches terminées', value: counts?.tasksDone ?? '…' },
    { label: 'Objectifs suivis', value: counts?.goals ?? '…' },
    { label: 'Habitudes', value: counts?.habits ?? '…' },
  ];

  return (
    <>
      <PageTitle title="Profil" text="Vos informations personnelles." />
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '340px 1fr' }, gap: 2 }}>
        <Panel sx={{ textAlign: 'center', overflow: 'hidden', p: 0 }} padding={0}>
          <Box sx={{ height: 96, background: `linear-gradient(120deg, ${c.primaryDark}, ${c.primary} 60%, ${c.primaryLight})` }} />
          <Box sx={{ px: 3, pb: 3 }}>
            <Box sx={{ width: 96, height: 96, mx: 'auto', mt: '-48px', borderRadius: '50%', bgcolor: c.surfaceAlt, color: c.primary, border: `4px solid ${c.surface}`, display: 'grid', placeItems: 'center', fontFamily: t.fonts.heading, fontSize: 36, fontWeight: 700 }}>
              {user.firstName[0]}{user.lastName[0]}
            </Box>
            <Typography variant="h5" sx={{ mt: 1.5 }}>{user.firstName} {user.lastName}</Typography>
            <Box sx={{ color: c.muted, fontSize: 14 }}>{user.city ? `${user.city} · ` : ''}membre depuis {user.memberSince}</Box>
            <Typography sx={{ mt: 2, fontSize: 14.5, color: c.muted, lineHeight: 1.6 }}>{user.bio}</Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1, mt: 3 }}>
              {stats.map((s) => (
                <Box key={s.label} sx={{ p: 1.25, borderRadius: `${Math.min(t.radius, 12)}px`, bgcolor: c.bg }}>
                  <Box sx={{ fontFamily: t.fonts.heading, fontWeight: 700, fontSize: 22, color: c.primary }}>{s.value}</Box>
                  <Box sx={{ fontSize: 11.5, color: c.muted }}>{s.label}</Box>
                </Box>
              ))}
            </Box>
          </Box>
        </Panel>
        <Panel
          title="Informations"
          action={!editing && <Button startIcon={<EditRoundedIcon />} onClick={() => { setDraft(Object.fromEntries(FIELDS.map((k) => [k, user[k] ?? '']))); setEditing(true); }}>Modifier</Button>}
        >
          <Box component="form" onSubmit={save} sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
            {[
              ['firstName', 'Prénom'],
              ['lastName', 'Nom'],
              ['email', 'E-mail'],
              ['city', 'Ville'],
            ].map(([k, l]) => (
              <TextField key={k} label={l} value={editing ? draft[k] : user[k] ?? ''} onChange={(e) => setDraft({ ...draft, [k]: e.target.value })} disabled={!editing} />
            ))}
            <TextField label="À propos" multiline minRows={3} value={editing ? draft.bio : user.bio ?? ''} onChange={(e) => setDraft({ ...draft, bio: e.target.value })} disabled={!editing} sx={{ gridColumn: { sm: '1 / -1' } }} />
            {editing && (
              <Box sx={{ display: 'flex', gap: 1.5, gridColumn: { sm: '1 / -1' } }}>
                <Button type="submit" variant="contained">Enregistrer</Button>
                <Button onClick={() => setEditing(false)}>Annuler</Button>
              </Box>
            )}
          </Box>
        </Panel>
      </Box>
      <Snackbar open={toast} autoHideDuration={3000} onClose={() => setToast(false)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert severity="success" variant="filled" sx={{ bgcolor: c.primary, color: c.onPrimary }}>Profil mis à jour.</Alert>
      </Snackbar>
    </>
  );
}

import { useState } from 'react';
import { Alert, Box, Button, MenuItem, Snackbar, Switch, TextField } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import Panel, { PageTitle } from '../../components/widgets/Panel';
import Pending from '../../components/widgets/Pending';
import { api } from '../../api/client';
import { useFeedback } from '../../api/feedback';
import useResource from '../../api/useResource';

const TOGGLES = [
  ['reminders', 'Rappels de tâches', 'Une notification avant chaque échéance.'],
  ['events', 'Rappels d’événements', 'La veille et une heure avant.'],
  ['habits', 'Encouragements habitudes', 'Un message doux en fin de journée.'],
  ['weekly', 'Bilan hebdomadaire', 'Chaque dimanche soir.'],
];

export default function Settings() {
  const { femme: t } = useTheme();
  const c = t.colors;
  const attempt = useFeedback();
  const { data: prefs, error, reload, update } = useResource('/users/me/settings');
  const [toast, setToast] = useState(false);
  const setPrefs = (next) => update(() => next);
  const save = async () => {
    if (await attempt(() => api.patch('/users/me/settings', prefs))) setToast(true);
  };

  if (!prefs) return <Pending error={error} reload={reload} />;

  return (
    <>
      <PageTitle title="Paramètres" text="Vos rappels et vos préférences." action={<Button variant="contained" onClick={save}>Enregistrer</Button>} />
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' }, gap: 2 }}>
        <Panel title="Notifications">
          {TOGGLES.map(([k, label, hint]) => (
            <Box key={k} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, py: 1.25, borderBottom: `1px solid ${c.border}`, '&:last-of-type': { borderBottom: 'none' } }}>
              <Box>
                <Box sx={{ fontWeight: 500 }}>{label}</Box>
                <Box sx={{ fontSize: 13, color: c.muted }}>{hint}</Box>
              </Box>
              <Switch checked={prefs[k]} onChange={(e) => setPrefs({ ...prefs, [k]: e.target.checked })} slotProps={{ input: { 'aria-label': label } }} />
            </Box>
          ))}
        </Panel>
        <Panel title="Préférences">
          <Box sx={{ display: 'grid', gap: 2.5 }}>
            <TextField select label="Langue" value={prefs.lang} onChange={(e) => setPrefs({ ...prefs, lang: e.target.value })}>
              <MenuItem value="fr">Français</MenuItem>
              <MenuItem value="en">English</MenuItem>
            </TextField>
            <TextField select label="Devise" value={prefs.currency} onChange={(e) => setPrefs({ ...prefs, currency: e.target.value })}>
              <MenuItem value="FCFA">Franc CFA (FCFA)</MenuItem>
              <MenuItem value="EUR">Euro (€)</MenuItem>
            </TextField>
            <TextField select label="Début de semaine" value={prefs.week} onChange={(e) => setPrefs({ ...prefs, week: e.target.value })}>
              <MenuItem value="lundi">Lundi</MenuItem>
              <MenuItem value="dimanche">Dimanche</MenuItem>
            </TextField>
          </Box>
        </Panel>
      </Box>
      <Snackbar open={toast} autoHideDuration={3000} onClose={() => setToast(false)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert severity="success" variant="filled" sx={{ bgcolor: c.primary, color: c.onPrimary }}>Préférences enregistrées.</Alert>
      </Snackbar>
    </>
  );
}

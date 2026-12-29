import { Box, Checkbox, Chip, FormControlLabel, LinearProgress, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import EventRoundedIcon from '@mui/icons-material/EventRounded';
import Panel, { PageTitle } from '../../components/widgets/Panel';
import Pending from '../../components/widgets/Pending';
import AddDialog from '../../components/widgets/AddDialog';
import DeleteButton from '../../components/widgets/DeleteButton';
import { api } from '../../api/client';
import { useFeedback } from '../../api/feedback';
import useResource from '../../api/useResource';
import { goalProgress } from '../../data/mock';
import { addDays, todayIso } from '../../utils/dates';

function Ring({ value }) {
  const { femme: t } = useTheme();
  const r = 30;
  const len = 2 * Math.PI * r;
  return (
    <Box sx={{ position: 'relative', width: 76, height: 76, flexShrink: 0 }}>
      <svg width="76" height="76" viewBox="0 0 76 76" aria-hidden="true">
        <circle cx="38" cy="38" r={r} fill="none" stroke={t.colors.surfaceAlt} strokeWidth="7" />
        <circle
          cx="38" cy="38" r={r} fill="none" stroke={t.colors.primary} strokeWidth="7" strokeLinecap="round"
          strokeDasharray={len} strokeDashoffset={len * (1 - value / 100)} transform="rotate(-90 38 38)"
          style={{ transition: 'stroke-dashoffset .5s ease' }}
        />
      </svg>
      <Box sx={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', fontWeight: 700, fontSize: 16 }}>{value}%</Box>
    </Box>
  );
}

export default function Goals() {
  const { femme: t } = useTheme();
  const c = t.colors;
  const attempt = useFeedback();
  const { data: goals, error, reload, update } = useResource('/goals');
  const toggleStep = (gid, step) => {
    const done = !step.done;
    update((gs) => gs.map((g) => (g.id === gid ? { ...g, steps: g.steps.map((s) => (s.id === step.id ? { ...s, done } : s)) } : g)));
    attempt(() => api.patch(`/goals/${gid}/steps/${step.id}`, { done }), reload);
  };
  const add = async ({ steps, ...values }) => {
    const goal = await api.post('/goals', { ...values, steps: steps.split('\n').map((s) => s.trim()).filter(Boolean) });
    update((gs) => [...gs, goal]);
  };
  const remove = (id) => {
    update((gs) => gs.filter((g) => g.id !== id));
    attempt(() => api.delete(`/goals/${id}`), reload);
  };

  if (!goals) return <Pending error={error} reload={reload} />;
  const avg = Math.round(goals.reduce((s, g) => s + goalProgress(g), 0) / (goals.length || 1));

  return (
    <>
      <PageTitle
        title="Objectifs"
        text={goals.length ? 'Cochez une étape pour voir la progression évoluer.' : 'Ajoutez votre premier objectif pour commencer.'}
        action={
          <AddDialog
            label="Ajouter un objectif"
            onSubmit={add}
            fields={[
              { name: 'title', label: 'Titre', required: true },
              { name: 'category', label: 'Catégorie', required: true, initial: 'Personnel', options: ['Personnel', 'Finances', 'Santé', 'Projet', 'Famille'].map((x) => [x, x]) },
              { name: 'targetDate', label: 'Date cible', type: 'date', required: true, initial: addDays(todayIso(), 90) },
              { name: 'steps', label: 'Étapes', required: true, props: { multiline: true, minRows: 3, helperText: 'Une étape par ligne.' } },
            ]}
          />
        }
      />
      <Panel sx={{ mb: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1, fontWeight: 600 }}>
          <span>Progression globale</span>
          <Box component="span" sx={{ color: c.primary }}>{avg} %</Box>
        </Box>
        <LinearProgress variant="determinate" value={avg} sx={{ height: 12 }} aria-label="Progression globale" />
      </Panel>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2 }}>
        {goals.map((g) => {
          const p = goalProgress(g);
          return (
            <Panel key={g.id}>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 2 }}>
                <Ring value={p} />
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Chip size="small" label={g.category} sx={{ height: 22, fontSize: 11.5, bgcolor: c.surfaceAlt, color: t.number === 3 ? c.secondary : c.primary, mb: 0.75 }} />
                  <Typography variant="h6" sx={{ fontSize: 20, lineHeight: 1.25 }}>{g.title}</Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, fontSize: 12.5, color: c.muted, mt: 0.5 }}>
                    <EventRoundedIcon sx={{ fontSize: 14 }} /> Objectif : {g.target}
                  </Box>
                </Box>
                <DeleteButton name={g.title} onDelete={() => remove(g.id)} confirm={`Supprimer l’objectif « ${g.title} » et ses étapes ?`} />
              </Box>
              <Box sx={{ display: 'grid' }}>
                {g.steps.map((s) => (
                  <FormControlLabel
                    key={s.id}
                    control={<Checkbox size="small" checked={s.done} onChange={() => toggleStep(g.id, s)} />}
                    label={s.label}
                    sx={{ '& .MuiFormControlLabel-label': { fontSize: 14, textDecoration: s.done ? 'line-through' : 'none', color: s.done ? c.muted : c.text } }}
                  />
                ))}
              </Box>
            </Panel>
          );
        })}
      </Box>
    </>
  );
}

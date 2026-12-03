import { useState } from 'react';
import { Box, Checkbox, Chip, FormControlLabel, LinearProgress, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import EventRoundedIcon from '@mui/icons-material/EventRounded';
import Panel, { PageTitle } from '../../components/widgets/Panel';
import { goalProgress, goals as initial } from '../../data/mock';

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
  const [goals, setGoals] = useState(initial);
  const toggleStep = (gid, idx) =>
    setGoals((gs) => gs.map((g) => (g.id === gid ? { ...g, steps: g.steps.map((s, i) => (i === idx ? { ...s, done: !s.done } : s)) } : g)));
  const avg = Math.round(goals.reduce((s, g) => s + goalProgress(g), 0) / goals.length);

  return (
    <>
      <PageTitle title="Objectifs" text="Cochez une étape pour voir la progression évoluer." />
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
                <Box sx={{ minWidth: 0 }}>
                  <Chip size="small" label={g.category} sx={{ height: 22, fontSize: 11.5, bgcolor: c.surfaceAlt, color: t.number === 3 ? c.secondary : c.primary, mb: 0.75 }} />
                  <Typography variant="h6" sx={{ fontSize: 20, lineHeight: 1.25 }}>{g.title}</Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, fontSize: 12.5, color: c.muted, mt: 0.5 }}>
                    <EventRoundedIcon sx={{ fontSize: 14 }} /> Objectif : {g.target}
                  </Box>
                </Box>
              </Box>
              <Box sx={{ display: 'grid' }}>
                {g.steps.map((s, i) => (
                  <FormControlLabel
                    key={s.label}
                    control={<Checkbox size="small" checked={s.done} onChange={() => toggleStep(g.id, i)} />}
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

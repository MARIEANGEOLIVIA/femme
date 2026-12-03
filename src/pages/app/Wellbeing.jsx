import { useState } from 'react';
import { Box, Button, Slider, TextField, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { AnimatePresence, motion } from 'framer-motion';
import SentimentVeryDissatisfiedRoundedIcon from '@mui/icons-material/SentimentVeryDissatisfiedRounded';
import SentimentDissatisfiedRoundedIcon from '@mui/icons-material/SentimentDissatisfiedRounded';
import SentimentNeutralRoundedIcon from '@mui/icons-material/SentimentNeutralRounded';
import SentimentSatisfiedRoundedIcon from '@mui/icons-material/SentimentSatisfiedRounded';
import SentimentVerySatisfiedRoundedIcon from '@mui/icons-material/SentimentVerySatisfiedRounded';
import LockRoundedIcon from '@mui/icons-material/LockRounded';
import Panel, { PageTitle } from '../../components/widgets/Panel';
import { MoodLineChart } from '../../components/widgets/Charts';
import { journal as initialJournal, moodWeek } from '../../data/mock';

const MOODS = [
  { icon: SentimentVeryDissatisfiedRoundedIcon, label: 'Difficile' },
  { icon: SentimentDissatisfiedRoundedIcon, label: 'Fatiguée' },
  { icon: SentimentNeutralRoundedIcon, label: 'Neutre' },
  { icon: SentimentSatisfiedRoundedIcon, label: 'Bien' },
  { icon: SentimentVerySatisfiedRoundedIcon, label: 'Rayonnante' },
];

export default function Wellbeing() {
  const { femme: t } = useTheme();
  const c = t.colors;
  const [mood, setMood] = useState(3);
  const [sleep, setSleep] = useState(7);
  const [water, setWater] = useState(5);
  const [note, setNote] = useState('');
  const [journal, setJournal] = useState(initialJournal);

  const addNote = (e) => {
    e.preventDefault();
    if (!note.trim()) return;
    setJournal((j) => [{ id: Date.now(), date: '3 déc.', text: note.trim() }, ...j]);
    setNote('');
  };

  return (
    <>
      <PageTitle title="Bien-être" text="Un espace calme, rien que pour vous. Prenez une minute pour faire le point." />
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' }, gap: 2 }}>
        <Panel title="Comment vous sentez-vous aujourd’hui ?">
          <Box role="radiogroup" aria-label="Humeur du jour" sx={{ display: 'flex', justifyContent: 'space-between', gap: 1, mb: 3 }}>
            {MOODS.map((m, i) => {
              const Icon = m.icon;
              const active = mood === i;
              return (
                <Box
                  key={m.label}
                  component="button"
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setMood(i)}
                  sx={{
                    all: 'unset',
                    cursor: 'pointer',
                    flex: 1,
                    textAlign: 'center',
                    py: 1.5,
                    borderRadius: `${Math.min(t.radius, 14)}px`,
                    bgcolor: active ? c.primary : c.surfaceAlt,
                    color: active ? c.onPrimary : c.muted,
                    transition: 'all .2s',
                    '&:hover': { transform: 'translateY(-2px)' },
                    '&:focus-visible': { outline: `2px solid ${c.primary}`, outlineOffset: 2 },
                  }}
                >
                  <Icon sx={{ fontSize: { xs: 26, sm: 32 } }} />
                  <Box sx={{ fontSize: 11.5, fontWeight: 600, display: { xs: 'none', sm: 'block' } }}>{m.label}</Box>
                </Box>
              );
            })}
          </Box>
          <Box sx={{ display: 'grid', gap: 2 }}>
            <Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, fontWeight: 500 }}>
                <span>Sommeil</span><Box component="span" sx={{ color: c.primary, fontWeight: 700 }}>{sleep} h</Box>
              </Box>
              <Slider value={sleep} min={3} max={12} step={0.5} onChange={(_, v) => setSleep(v)} aria-label="Heures de sommeil" />
            </Box>
            <Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, fontWeight: 500 }}>
                <span>Hydratation</span><Box component="span" sx={{ color: c.primary, fontWeight: 700 }}>{water} / 8 verres</Box>
              </Box>
              <Slider value={water} min={0} max={8} step={1} marks onChange={(_, v) => setWater(v)} aria-label="Verres d’eau" />
            </Box>
          </Box>
          <Typography sx={{ mt: 1, fontSize: 14, color: c.muted }}>
            {mood <= 1
              ? 'Les jours difficiles font partie du chemin. Accordez-vous un moment de douceur.'
              : 'Merci d’avoir pris ce moment pour vous. À demain !'}
          </Typography>
        </Panel>

        <Panel title="Ma semaine">
          <MoodLineChart data={moodWeek} height={240} />
          <Box sx={{ display: 'flex', gap: 2, fontSize: 12.5, color: c.muted, mt: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}><Box sx={{ width: 14, height: 3, bgcolor: t.chart[0] }} />Humeur (/10)</Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}><Box sx={{ width: 14, height: 3, bgcolor: t.chart[2] }} />Sommeil (h)</Box>
          </Box>
        </Panel>

        <Box sx={{ gridColumn: { lg: '1 / -1' } }}>
          <Panel
            title="Journal personnel"
            action={<Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, fontSize: 12.5, color: c.muted }}><LockRoundedIcon sx={{ fontSize: 15 }} />Privé</Box>}
          >
            <Box component="form" onSubmit={addNote} sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 1.5, mb: 2.5 }}>
              <TextField fullWidth multiline minRows={2} label="Une pensée, une gratitude, une intention…" value={note} onChange={(e) => setNote(e.target.value)} />
              <Button type="submit" variant="contained" disabled={!note.trim()} sx={{ alignSelf: { sm: 'flex-start' }, flexShrink: 0 }}>Enregistrer</Button>
            </Box>
            <Box sx={{ display: 'grid', gap: 1.5 }}>
              <AnimatePresence initial={false}>
                {journal.map((j) => (
                  <motion.div key={j.id} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                    <Box sx={{ p: 2, borderRadius: `${Math.min(t.radius, 14)}px`, bgcolor: c.bg, borderLeft: `3px solid ${t.number === 3 ? c.secondary : c.primary}` }}>
                      <Box sx={{ fontSize: 12, color: c.muted, mb: 0.5 }}>{j.date}</Box>
                      <Box sx={{ fontSize: 15, lineHeight: 1.6, fontStyle: t.number === 2 ? 'normal' : 'italic' }}>{j.text}</Box>
                    </Box>
                  </motion.div>
                ))}
              </AnimatePresence>
            </Box>
          </Panel>
        </Box>
      </Box>
    </>
  );
}

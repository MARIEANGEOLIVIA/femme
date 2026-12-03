import { useState } from 'react';
import { Box } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import LocalFireDepartmentRoundedIcon from '@mui/icons-material/LocalFireDepartmentRounded';
import EmojiEventsRoundedIcon from '@mui/icons-material/EmojiEventsRounded';
import TaskAltRoundedIcon from '@mui/icons-material/TaskAltRounded';
import Panel, { PageTitle } from '../../components/widgets/Panel';
import StatCard from '../../components/widgets/StatCard';
import HabitGrid from '../../components/widgets/HabitGrid';
import { habits as initial } from '../../data/mock';

// Calendrier de régularité sur 5 semaines (valeurs fictives fixes).
const HEAT = [3, 4, 2, 5, 4, 1, 2, 4, 5, 5, 3, 2, 0, 3, 5, 4, 4, 5, 3, 2, 4, 5, 5, 4, 3, 1, 4, 4, 3, 4, 5, 0, 0, 0, 0];

const TODAY_INDEX = 3; // jeudi 3 décembre 2026

// Jours consécutifs validés jusqu'à aujourd'hui inclus.
const trailing = (week) => {
  let n = 0;
  for (let i = TODAY_INDEX; i >= 0 && week[i]; i -= 1) n += 1;
  return n;
};

export default function Habits() {
  const { femme: t } = useTheme();
  const c = t.colors;
  // `carry` = jours de série accumulés avant cette semaine.
  const [habits, setHabits] = useState(() => initial.map((h) => ({ ...h, carry: Math.max(h.streak - trailing(h.week), 0) })));
  const toggle = (id, day) =>
    setHabits((hs) =>
      hs.map((h) => {
        if (h.id !== id) return h;
        const week = h.week.map((v, i) => (i === day ? (v ? 0 : 1) : v));
        const run = trailing(week);
        const streak = run + (run === TODAY_INDEX + 1 ? h.carry : 0);
        return { ...h, week, streak, best: Math.max(h.best, streak) };
      }),
    );
  const doneThisWeek = habits.reduce((s, h) => s + h.week.filter(Boolean).length, 0);
  const best = Math.max(...habits.map((h) => h.best));
  const active = Math.max(...habits.map((h) => h.streak));

  return (
    <>
      <PageTitle title="Habitudes" text="Touchez une case pour valider un jour. La régularité compte plus que la perfection." />
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 2, mb: 2 }}>
        <StatCard highlight icon={LocalFireDepartmentRoundedIcon} label="Série en cours" value={`${active} jours`} hint="Votre meilleure série active" />
        <StatCard icon={TaskAltRoundedIcon} label="Validées cette semaine" value={`${doneThisWeek} / ${habits.length * 7}`} hint="Du lundi au dimanche" />
        <StatCard icon={EmojiEventsRoundedIcon} label="Record" value={`${best} jours`} hint={habits.find((h) => h.best === best)?.title} />
      </Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1.6fr 1fr' }, gap: 2 }}>
        <Panel title="Cette semaine">
          <HabitGrid habits={habits} onToggle={toggle} showBest />
        </Panel>
        <Panel title="Régularité — 5 semaines">
          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 0.75 }}>
            {HEAT.map((v, i) => (
              <Box
                key={i}
                title={`${v} habitude(s) validée(s)`}
                sx={{ aspectRatio: '1', borderRadius: t.number === 1 ? '2px' : '6px', bgcolor: v ? c.primary : c.surfaceAlt, opacity: v ? 0.25 + v * 0.15 : 1 }}
              />
            ))}
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, justifyContent: 'flex-end', mt: 1.5, fontSize: 12, color: c.muted }}>
            Moins
            {[0, 2, 3, 5].map((v) => <Box key={v} sx={{ width: 12, height: 12, borderRadius: '3px', bgcolor: v ? c.primary : c.surfaceAlt, opacity: v ? 0.25 + v * 0.15 : 1 }} />)}
            Plus
          </Box>
        </Panel>
      </Box>
    </>
  );
}

import { Box } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import LocalFireDepartmentRoundedIcon from '@mui/icons-material/LocalFireDepartmentRounded';
import EmojiEventsRoundedIcon from '@mui/icons-material/EmojiEventsRounded';
import TaskAltRoundedIcon from '@mui/icons-material/TaskAltRounded';
import Panel, { PageTitle } from '../../components/widgets/Panel';
import StatCard from '../../components/widgets/StatCard';
import HabitGrid from '../../components/widgets/HabitGrid';
import Pending from '../../components/widgets/Pending';
import AddDialog from '../../components/widgets/AddDialog';
import { api } from '../../api/client';
import { useFeedback } from '../../api/feedback';
import useResource from '../../api/useResource';
import { addDays } from '../../utils/dates';

export default function Habits() {
  const { femme: t } = useTheme();
  const c = t.colors;
  const attempt = useFeedback();
  const { data, error, reload, update } = useResource('/habits');
  const add = async (values) => {
    await api.post('/habits', values);
    reload();
  };
  const remove = (id) => {
    update((d) => ({ ...d, habits: d.habits.filter((h) => h.id !== id) }));
    attempt(() => api.delete(`/habits/${id}`)).then(reload);
  };
  // La case change tout de suite ; séries et régularité viennent du serveur.
  const toggle = (id, day) => {
    const done = !data.habits.find((h) => h.id === id).week[day];
    update((d) => ({
      ...d,
      habits: d.habits.map((h) => (h.id === id ? { ...h, week: h.week.map((v, i) => (i === day ? Number(done) : v)) } : h)),
    }));
    attempt(() => api.put(`/habits/${id}/checks/${addDays(data.weekStart, day)}`, { done })).then(reload);
  };

  if (!data) return <Pending error={error} reload={reload} />;
  const { habits, heatmap, todayIndex } = data;
  const doneThisWeek = habits.reduce((s, h) => s + h.week.filter(Boolean).length, 0);
  const best = Math.max(0, ...habits.map((h) => h.best));
  const active = Math.max(0, ...habits.map((h) => h.streak));

  return (
    <>
      <PageTitle
        title="Habitudes"
        text="Touchez une case pour valider un jour. La régularité compte plus que la perfection."
        action={<AddDialog label="Ajouter une habitude" onSubmit={add} fields={[{ name: 'title', label: 'Habitude', required: true }]} />}
      />
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 2, mb: 2 }}>
        <StatCard highlight icon={LocalFireDepartmentRoundedIcon} label="Série en cours" value={`${active} jours`} hint="Votre meilleure série active" />
        <StatCard icon={TaskAltRoundedIcon} label="Validées cette semaine" value={`${doneThisWeek} / ${habits.length * 7}`} hint="Du lundi au dimanche" />
        <StatCard icon={EmojiEventsRoundedIcon} label="Record" value={`${best} jours`} hint={best ? habits.find((h) => h.best === best).title : 'À vous de jouer'} />
      </Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1.6fr 1fr' }, gap: 2 }}>
        <Panel title="Cette semaine">
          <HabitGrid habits={habits} onToggle={toggle} onDelete={remove} lastDay={todayIndex} showBest />
        </Panel>
        <Panel title="Régularité — 5 semaines">
          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 0.75 }}>
            {heatmap.map((v, i) => (
              <Box
                key={i}
                title={`${v} habitude(s) validée(s)`}
                sx={{ aspectRatio: '1', borderRadius: t.number === 1 ? '2px' : '6px', bgcolor: v ? c.primary : c.surfaceAlt, opacity: v ? Math.min(0.25 + v * 0.15, 1) : 1 }}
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

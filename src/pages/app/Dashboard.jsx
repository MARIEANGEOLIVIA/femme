import { Box, Button } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { Link as RouterLink } from 'react-router-dom';
import ChecklistRoundedIcon from '@mui/icons-material/ChecklistRounded';
import AccountBalanceWalletRoundedIcon from '@mui/icons-material/AccountBalanceWalletRounded';
import FlagRoundedIcon from '@mui/icons-material/FlagRounded';
import LocalFireDepartmentRoundedIcon from '@mui/icons-material/LocalFireDepartmentRounded';
import { PageTitle } from '../../components/widgets/Panel';
import Panel from '../../components/widgets/Panel';
import StatCard from '../../components/widgets/StatCard';
import TaskList from '../../components/widgets/TaskList';
import EventList from '../../components/widgets/EventList';
import GoalProgress from '../../components/widgets/GoalProgress';
import { CategoryDonut, SpendingAreaChart } from '../../components/widgets/Charts';
import Pending from '../../components/widgets/Pending';
import { api } from '../../api/client';
import { useFeedback } from '../../api/feedback';
import useResource from '../../api/useResource';
import { useAuth } from '../../auth/context';
import { formatFCFA } from '../../data/mock';
import { fromIso } from '../../utils/dates';

export default function Dashboard() {
  const { femme: t } = useTheme();
  const { user } = useAuth();
  const attempt = useFeedback();
  const { data, error, reload, update } = useResource('/dashboard');
  if (!data) return <Pending error={error} reload={reload} />;

  const { tasks, budget, goals, bestStreak } = data;
  const toggle = (id) => {
    const checked = !tasks.find((x) => x.id === id).done;
    update((d) => ({ ...d, tasks: d.tasks.map((x) => (x.id === id ? { ...x, done: checked } : x)) }));
    attempt(() => api.patch(`/tasks/${id}`, { done: checked }), reload);
  };
  const done = tasks.filter((x) => x.done).length;
  const half = Math.ceil(goals.length / 2);
  const empty = (text) => <Box sx={{ color: t.colors.muted, fontSize: 14, py: 2 }}>{text}</Box>;
  const link = (k) => (
    <Button component={RouterLink} to={`/app/${k}`} size="small">Tout voir</Button>
  );

  return (
    <>
      <PageTitle
        title={`Bonjour ${user.firstName}`}
        text={`${fromIso(data.today).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} — voici votre journée.`}
        action={<Button component={RouterLink} to={`/app/taches`} variant="contained">Ajouter une tâche</Button>}
      />
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(4, 1fr)' }, gap: 2, mb: 2 }}>
        <StatCard highlight icon={ChecklistRoundedIcon} label="Tâches du jour" value={`${done} / ${tasks.length}`} hint={`${tasks.length - done} restante(s)`} />
        <StatCard icon={AccountBalanceWalletRoundedIcon} label="Solde du mois" value={`${budget.solde < 0 ? '− ' : ''}${formatFCFA(budget.solde)}`} hint={`Dépenses : ${formatFCFA(budget.depenses)}`} />
        <StatCard icon={FlagRoundedIcon} label="Objectifs" value={`${data.averageProgress} %`} hint={`${goals.length} objectif(s) en cours`} />
        <StatCard icon={LocalFireDepartmentRoundedIcon} label="Meilleure série" value={`${bestStreak?.days ?? 0} jour${bestStreak?.days > 1 ? 's' : ''}`} hint={bestStreak?.title ?? 'Validez une habitude aujourd’hui'} />
      </Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1.4fr 1fr' }, gap: 2 }}>
        <Panel title="Tâches du jour" action={link('taches')}>
          {tasks.length ? <TaskList tasks={tasks} onToggle={toggle} /> : empty('Aucune tâche prévue aujourd’hui.')}
        </Panel>
        <Panel title="Prochains événements" action={link('calendrier')}>
          <EventList events={data.upcomingEvents} empty="Rien de prévu pour l’instant." />
        </Panel>
        <Panel title="Entrées et dépenses (FCFA)" action={link('budget')}>
          <SpendingAreaChart data={budget.months} height={250} />
        </Panel>
        <Panel title="Dépenses par catégorie">
          <CategoryDonut data={budget.categories} height={200} />
        </Panel>
        <Box sx={{ gridColumn: { lg: '1 / -1' } }}>
          <Panel title="Progression des objectifs" action={link('objectifs')}>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: { xs: 2, md: 6 } }}>
              <GoalProgress goals={goals.slice(0, half)} />
              <GoalProgress goals={goals.slice(half)} />
            </Box>
            {!goals.length && empty('Aucun objectif pour l’instant.')}
          </Panel>
        </Box>
      </Box>
    </>
  );
}

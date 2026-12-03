import { useState } from 'react';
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
import { budgetCategories, budgetMonths, events, goalProgress, goals, tasks as allTasks, TODAY, user, formatFCFA } from '../../data/mock';

export default function Dashboard() {
  const { femme: t } = useTheme();
  const [tasks, setTasks] = useState(allTasks.filter((x) => x.due === '2026-12-03'));
  const toggle = (id) => setTasks((ts) => ts.map((x) => (x.id === id ? { ...x, done: !x.done } : x)));
  const done = tasks.filter((x) => x.done).length;
  const current = budgetMonths[budgetMonths.length - 1];
  const avgGoals = Math.round(goals.reduce((s, g) => s + goalProgress(g), 0) / goals.length);
  const upcoming = events.filter((e) => e.date >= '2026-12-03').slice(0, 4);
  const link = (k) => (
    <Button component={RouterLink} to={`/app/${k}`} size="small">Tout voir</Button>
  );

  return (
    <>
      <PageTitle
        title={`Bonjour ${user.firstName}`}
        text={`${TODAY.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} — voici votre journée.`}
        action={<Button component={RouterLink} to={`/app/taches`} variant="contained">Ajouter une tâche</Button>}
      />
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(4, 1fr)' }, gap: 2, mb: 2 }}>
        <StatCard highlight icon={ChecklistRoundedIcon} label="Tâches du jour" value={`${done} / ${tasks.length}`} hint={`${tasks.length - done} restante(s)`} />
        <StatCard icon={AccountBalanceWalletRoundedIcon} label="Solde du mois" value={formatFCFA(current.entrees - current.depenses)} hint={`Dépenses : ${formatFCFA(current.depenses)}`} />
        <StatCard icon={FlagRoundedIcon} label="Objectifs" value={`${avgGoals} %`} hint={`${goals.length} objectifs en cours`} />
        <StatCard icon={LocalFireDepartmentRoundedIcon} label="Meilleure série" value="9 jours" hint="Marcher 30 minutes" />
      </Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1.4fr 1fr' }, gap: 2 }}>
        <Panel title="Tâches du jour" action={link('taches')}>
          <TaskList tasks={tasks} onToggle={toggle} />
        </Panel>
        <Panel title="Prochains événements" action={link('calendrier')}>
          <EventList events={upcoming} />
        </Panel>
        <Panel title="Entrées et dépenses (FCFA)" action={link('budget')}>
          <SpendingAreaChart data={budgetMonths} height={250} />
        </Panel>
        <Panel title="Dépenses par catégorie">
          <CategoryDonut data={budgetCategories} height={200} />
        </Panel>
        <Box sx={{ gridColumn: { lg: '1 / -1' } }}>
          <Panel title="Progression des objectifs" action={link('objectifs')}>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: { xs: 2, md: 6 } }}>
              <GoalProgress goals={goals.slice(0, 2)} />
              <GoalProgress goals={goals.slice(2)} />
            </Box>
          </Panel>
        </Box>
      </Box>
      <Box sx={{ mt: 2, fontSize: 12.5, color: t.colors.muted }}>Données fictives à des fins de démonstration.</Box>
    </>
  );
}

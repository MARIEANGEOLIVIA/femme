import { useState } from 'react';
import { Box } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import ChecklistRoundedIcon from '@mui/icons-material/ChecklistRounded';
import AccountBalanceWalletRoundedIcon from '@mui/icons-material/AccountBalanceWalletRounded';
import LocalFireDepartmentRoundedIcon from '@mui/icons-material/LocalFireDepartmentRounded';
import Panel from './widgets/Panel';
import StatCard from './widgets/StatCard';
import TaskList from './widgets/TaskList';
import GoalProgress from './widgets/GoalProgress';
import { SpendingAreaChart } from './widgets/Charts';
import { budgetMonths, goals, tasks as allTasks, TODAY } from '../data/mock';

// Aperçu du tableau de bord pour la page d'accueil, présenté dans un cadre d'écran.
export default function DashboardPreview() {
  const { femme: t } = useTheme();
  const c = t.colors;
  const [tasks, setTasks] = useState(allTasks.slice(0, 4));
  const toggle = (id) => setTasks((ts) => ts.map((x) => (x.id === id ? { ...x, done: !x.done } : x)));
  const done = tasks.filter((x) => x.done).length;

  return (
    <Box sx={{ borderRadius: `${t.cardRadius + 6}px`, border: `1px solid ${c.border}`, bgcolor: c.surfaceAlt, p: { xs: 1, md: 1.5 }, boxShadow: t.shadow }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, px: 1, pb: 1 }}>
        {[0, 1, 2].map((i) => <Box key={i} sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: c.primary, opacity: 0.25 + i * 0.25 }} />)}
        <Box sx={{ ml: 2, fontSize: 12, color: c.muted }}>
          femmeplus.demo — {TODAY.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
        </Box>
      </Box>
      <Box sx={{ bgcolor: c.bg, borderRadius: `${t.cardRadius}px`, p: { xs: 1.5, md: 2.5 }, display: 'grid', gap: 2 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' }, gap: 2 }}>
          <StatCard highlight icon={ChecklistRoundedIcon} label="Tâches du jour" value={`${done} / ${tasks.length}`} hint="Cochez une tâche pour tester" />
          <StatCard icon={AccountBalanceWalletRoundedIcon} label="Solde de décembre" value="237 500 FCFA" hint="Dépenses : 63 % des entrées" />
          <StatCard icon={LocalFireDepartmentRoundedIcon} label="Meilleure série" value="9 jours" hint="Marcher 30 minutes" />
        </Box>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.3fr 1fr' }, gap: 2 }}>
          <Panel title="Entrées et dépenses">
            <SpendingAreaChart data={budgetMonths} height={210} />
          </Panel>
          <Panel title="Aujourd’hui">
            <TaskList tasks={tasks} onToggle={toggle} dense />
          </Panel>
        </Box>
        <Panel title="Objectifs en cours">
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, columnGap: 4 }}>
            <GoalProgress goals={goals.slice(0, 2)} />
            <Box sx={{ mt: { xs: 2, md: 0 } }}><GoalProgress goals={goals.slice(2, 4)} /></Box>
          </Box>
        </Panel>
      </Box>
    </Box>
  );
}

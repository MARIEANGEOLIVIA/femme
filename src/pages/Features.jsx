import { useState } from 'react';
import { Box, Button, Container, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { Link as RouterLink } from 'react-router-dom';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import SectionTitle from '../components/SectionTitle';
import Reveal from '../components/Reveal';
import Panel from '../components/widgets/Panel';
import TaskList from '../components/widgets/TaskList';
import MonthCalendar from '../components/widgets/MonthCalendar';
import GoalProgress from '../components/widgets/GoalProgress';
import HabitGrid from '../components/widgets/HabitGrid';
import { CategoryDonut, MoodLineChart } from '../components/widgets/Charts';
import CallToAction from '../components/CallToAction';
import { modules } from '../data/content';
import { budgetCategories, events, goals, habits, moodWeek, tasks, TODAY } from '../data/mock';

function Illustration({ moduleKey }) {
  const [demoTasks, setDemoTasks] = useState(tasks.slice(1, 4));
  switch (moduleKey) {
    case 'taches':
      return <TaskList tasks={demoTasks} onToggle={(id) => setDemoTasks((ts) => ts.map((x) => (x.id === id ? { ...x, done: !x.done } : x)))} />;
    case 'calendrier':
      return <MonthCalendar month={TODAY} today={TODAY} events={events} compact />;
    case 'budget':
      return <CategoryDonut data={budgetCategories} height={200} />;
    case 'objectifs':
      return <GoalProgress goals={goals} />;
    case 'habitudes':
      return <HabitGrid habits={habits.slice(0, 4)} />;
    default:
      return <MoodLineChart data={moodWeek} height={210} />;
  }
}

export default function Features() {
  const { femme: t } = useTheme();
  const c = t.colors;

  return (
    <>
      <Box component="section" sx={{ pt: { xs: 7, md: 10 }, pb: { xs: 4, md: 6 }, bgcolor: t.number === 2 ? c.surfaceAlt : 'transparent' }}>
        <Container maxWidth="xl">
          <Reveal>
            <SectionTitle
              eyebrow="Fonctionnalités"
              title="Tout ce qui compte, au même endroit"
              text="Tâches, calendrier, budget, objectifs, habitudes et bien-être : découvrez chaque module en détail. Les aperçus ci-dessous sont interactifs."
            />
          </Reveal>
          <Box component="nav" aria-label="Modules" sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: t.titleStyle === 'centered' ? 'center' : 'flex-start' }}>
            {modules.map((m) => (
              <Button key={m.key} component={RouterLink} to={`#${m.key}`} size="small" variant="outlined" startIcon={<m.icon fontSize="small" />}>
                {m.title}
              </Button>
            ))}
          </Box>
        </Container>
      </Box>

      <Container maxWidth="xl" sx={{ py: { xs: 4, md: 6 }, display: 'grid', gap: { xs: 7, md: 10 } }}>
        {modules.map((m, i) => {
          const Icon = m.icon;
          const reverse = i % 2 === 1;
          return (
            <Box
              component="section"
              id={m.key}
              key={m.key}
              sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: { xs: 3, md: 8 }, alignItems: 'center' }}
            >
              <Box sx={{ order: { xs: 1, md: reverse ? 2 : 1 } }}>
              <Reveal>
                <Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                    <Box sx={{ width: 46, height: 46, display: 'grid', placeItems: 'center', borderRadius: t.number === 1 ? '2px' : '50%', bgcolor: t.number === 3 ? c.secondary : c.primary, color: c.onPrimary }}>
                      <Icon />
                    </Box>
                    <Box sx={{ fontSize: 13, letterSpacing: '0.2em', textTransform: 'uppercase', color: c.muted, fontWeight: 600 }}>
                      Module {String(i + 1).padStart(2, '0')}
                    </Box>
                  </Box>
                  <Typography variant="h3" sx={{ fontSize: { xs: 34, md: 46 }, letterSpacing: t.number === 2 ? '-0.045em' : 0, textTransform: t.number === 2 ? 'lowercase' : 'none', color: t.number === 2 ? c.text : c.primary }}>
                    {m.title}
                  </Typography>
                  <Typography sx={{ mt: 2, color: c.muted, fontSize: 17, lineHeight: 1.75, maxWidth: 520 }}>{m.long}</Typography>
                  <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, mt: 3, display: 'grid', gap: 1.25 }}>
                    {m.points.map((p) => (
                      <Box component="li" key={p} sx={{ display: 'flex', alignItems: 'center', gap: 1.25, fontWeight: 500 }}>
                        <CheckRoundedIcon sx={{ fontSize: 19, color: t.number === 3 ? c.secondary : c.primary }} />
                        {p}
                      </Box>
                    ))}
                  </Box>
                  <Button component={RouterLink} to={`/app/${m.key}`} sx={{ mt: 3.5 }} variant="contained" endIcon={<ArrowForwardRoundedIcon />}>
                    Ouvrir {m.title.toLowerCase()}
                  </Button>
                </Box>
              </Reveal>
              </Box>
              <Box sx={{ order: { xs: 2, md: reverse ? 1 : 2 } }}>
              <Reveal delay={0.1}>
                <Panel sx={{ bgcolor: c.surface }}>
                  <Illustration moduleKey={m.key} />
                </Panel>
              </Reveal>
              </Box>
            </Box>
          );
        })}
      </Container>
      <CallToAction />
    </>
  );
}

import { useState } from 'react';
import { Box, Button, Chip, MenuItem, Tab, Tabs, TextField } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import Panel, { PageTitle } from '../../components/widgets/Panel';
import TaskList from '../../components/widgets/TaskList';
import { tasks as initial } from '../../data/mock';

const PRIORITIES = ['toutes', 'haute', 'moyenne', 'basse'];
const ORDER = { haute: 0, moyenne: 1, basse: 2 };

export default function Tasks() {
  const { femme: t } = useTheme();
  const [tasks, setTasks] = useState(initial);
  const [status, setStatus] = useState('all');
  const [priority, setPriority] = useState('toutes');
  const [draft, setDraft] = useState({ title: '', priority: 'moyenne', due: '2026-12-04' });
  const [error, setError] = useState('');

  const toggle = (id) => setTasks((ts) => ts.map((x) => (x.id === id ? { ...x, done: !x.done } : x)));
  const remove = (id) => setTasks((ts) => ts.filter((x) => x.id !== id));
  const add = (e) => {
    e.preventDefault();
    if (draft.title.trim().length < 3) {
      setError('Le titre doit contenir au moins 3 caractères.');
      return;
    }
    setTasks((ts) => [{ id: Date.now(), title: draft.title.trim(), priority: draft.priority, due: draft.due, time: '—', done: false, list: 'Nouvelle' }, ...ts]);
    setDraft((d) => ({ ...d, title: '' }));
    setError('');
  };

  const visible = tasks
    .filter((x) => (status === 'all' ? true : status === 'done' ? x.done : !x.done))
    .filter((x) => priority === 'toutes' || x.priority === priority)
    .sort((a, b) => a.done - b.done || a.due.localeCompare(b.due) || ORDER[a.priority] - ORDER[b.priority]);
  const count = { all: tasks.length, todo: tasks.filter((x) => !x.done).length, done: tasks.filter((x) => x.done).length };

  return (
    <>
      <PageTitle title="Tâches" text="Priorités, échéances et statut de vos tâches." />
      <Panel sx={{ mb: 2 }}>
        <Box component="form" onSubmit={add} sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 160px 170px auto' }, gap: 1.5, alignItems: 'start' }}>
          <TextField size="small" label="Nouvelle tâche" value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} error={Boolean(error)} helperText={error || ' '} />
          <TextField size="small" select label="Priorité" value={draft.priority} onChange={(e) => setDraft({ ...draft, priority: e.target.value })} helperText=" ">
            <MenuItem value="haute">Haute</MenuItem>
            <MenuItem value="moyenne">Moyenne</MenuItem>
            <MenuItem value="basse">Basse</MenuItem>
          </TextField>
          <TextField size="small" type="date" label="Échéance" value={draft.due} onChange={(e) => setDraft({ ...draft, due: e.target.value })} slotProps={{ inputLabel: { shrink: true } }} helperText=" " />
          <Button type="submit" variant="contained" startIcon={<AddRoundedIcon />} sx={{ height: 40 }}>Ajouter</Button>
        </Box>
      </Panel>
      <Panel>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 2, mb: 2 }}>
          <Tabs value={status} onChange={(_, v) => setStatus(v)} variant="scrollable" allowScrollButtonsMobile>
            <Tab value="all" label={`Toutes (${count.all})`} />
            <Tab value="todo" label={`À faire (${count.todo})`} />
            <Tab value="done" label={`Terminées (${count.done})`} />
          </Tabs>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            {PRIORITIES.map((p) => (
              <Chip
                key={p}
                label={p[0].toUpperCase() + p.slice(1)}
                onClick={() => setPriority(p)}
                color={priority === p ? 'primary' : 'default'}
                variant={priority === p ? 'filled' : 'outlined'}
              />
            ))}
          </Box>
        </Box>
        {visible.length ? (
          <TaskList tasks={visible} onToggle={toggle} onDelete={remove} showDate />
        ) : (
          <Box sx={{ textAlign: 'center', py: 6, color: t.colors.muted }}>Aucune tâche ne correspond à ces filtres.</Box>
        )}
      </Panel>
    </>
  );
}

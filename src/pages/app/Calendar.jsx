import { useState } from 'react';
import { Box, Chip } from '@mui/material';
import Panel, { PageTitle } from '../../components/widgets/Panel';
import MonthCalendar from '../../components/widgets/MonthCalendar';
import EventList from '../../components/widgets/EventList';
import useEventColors from '../../components/widgets/useEventColors';
import Pending from '../../components/widgets/Pending';
import AddDialog from '../../components/widgets/AddDialog';
import { api } from '../../api/client';
import { useFeedback } from '../../api/feedback';
import useResource from '../../api/useResource';
import { eventTypes } from '../../data/mock';
import { fromIso, todayIso } from '../../utils/dates';

export default function Calendar() {
  const colors = useEventColors();
  const attempt = useFeedback();
  const today = todayIso();
  const { data: events, error, reload, update } = useResource('/events');
  const [month, setMonth] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const [selected, setSelected] = useState(today);
  const [type, setType] = useState('all');

  const add = async (values) => {
    await api.post('/events', values);
    setSelected(values.date);
    reload();
  };
  const remove = (id) => {
    update((es) => es.filter((e) => e.id !== id));
    attempt(() => api.delete(`/events/${id}`), reload);
  };

  if (!events) return <Pending error={error} reload={reload} />;

  const filtered = events.filter((e) => type === 'all' || e.type === type);
  const dayEvents = filtered.filter((e) => e.date === selected);
  const selDate = fromIso(selected);
  const upcoming = filtered.filter((e) => e.date >= today);

  return (
    <>
      <PageTitle
        title="Calendrier"
        text="Vos rendez-vous et événements du mois."
        action={
          <AddDialog
            label="Ajouter un événement"
            onSubmit={add}
            fields={[
              { name: 'title', label: 'Titre', required: true },
              { name: 'date', label: 'Date', type: 'date', required: true, initial: selected },
              { name: 'time', label: 'Heure', type: 'time', required: true, initial: '09:00' },
              { name: 'place', label: 'Lieu (facultatif)' },
              { name: 'type', label: 'Catégorie', required: true, initial: 'perso', options: Object.entries(eventTypes) },
            ]}
          />
        }
      />
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
        <Chip label="Tous" onClick={() => setType('all')} color={type === 'all' ? 'primary' : 'default'} variant={type === 'all' ? 'filled' : 'outlined'} />
        {Object.entries(eventTypes).map(([k, label]) => (
          <Chip
            key={k}
            label={label}
            onClick={() => setType(k)}
            variant={type === k ? 'filled' : 'outlined'}
            color={type === k ? 'primary' : 'default'}
            icon={<Box component="span" sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: colors[k], ml: '8px !important' }} />}
          />
        ))}
      </Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1.5fr 1fr' }, gap: 2 }}>
        <Panel>
          <MonthCalendar
            month={month}
            today={fromIso(today)}
            events={filtered}
            selected={selected}
            onSelect={setSelected}
            onMonthChange={(d) => setMonth((m) => new Date(m.getFullYear(), m.getMonth() + d, 1))}
          />
        </Panel>
        <Box sx={{ display: 'grid', gap: 2, alignContent: 'start' }}>
          <Panel title={selDate.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}>
            <EventList events={dayEvents} onDelete={remove} />
          </Panel>
          <Panel title="À venir">
            <EventList events={upcoming.slice(0, 5)} compact empty="Rien de prévu pour l’instant." />
          </Panel>
        </Box>
      </Box>
    </>
  );
}

import { useState } from 'react';
import { Box, Chip } from '@mui/material';
import Panel, { PageTitle } from '../../components/widgets/Panel';
import MonthCalendar from '../../components/widgets/MonthCalendar';
import EventList from '../../components/widgets/EventList';
import useEventColors from '../../components/widgets/useEventColors';
import { events, eventTypes, TODAY } from '../../data/mock';

export default function Calendar() {
  const colors = useEventColors();
  const [month, setMonth] = useState(new Date(TODAY.getFullYear(), TODAY.getMonth(), 1));
  const [selected, setSelected] = useState('2026-12-03');
  const [type, setType] = useState('all');

  const filtered = events.filter((e) => type === 'all' || e.type === type);
  const dayEvents = filtered.filter((e) => e.date === selected);
  const selDate = new Date(`${selected}T00:00:00`);
  const upcoming = filtered.filter((e) => e.date >= '2026-12-03');

  return (
    <>
      <PageTitle title="Calendrier" text="Vos rendez-vous et événements du mois." />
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
            today={TODAY}
            events={filtered}
            selected={selected}
            onSelect={setSelected}
            onMonthChange={(d) => setMonth((m) => new Date(m.getFullYear(), m.getMonth() + d, 1))}
          />
        </Panel>
        <Box sx={{ display: 'grid', gap: 2, alignContent: 'start' }}>
          <Panel title={selDate.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}>
            <EventList events={dayEvents} />
          </Panel>
          <Panel title="À venir">
            <EventList events={upcoming.slice(0, 5)} compact />
          </Panel>
        </Box>
      </Box>
    </>
  );
}

import { Box } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { eventTypes } from '../../data/mock';
import DeleteButton from './DeleteButton';
import useEventColors from './useEventColors';

// Liste chronologique d'événements avec pastille de date.
export default function EventList({ events, compact = false, onDelete, empty = 'Aucun événement prévu ce jour-là.' }) {
  const { femme: t } = useTheme();
  const c = t.colors;
  const colors = useEventColors();

  if (!events.length) {
    return <Box sx={{ color: c.muted, fontSize: 14, py: 2 }}>{empty}</Box>;
  }

  return (
    <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 1.25 }}>
      {events.map((e) => {
        const d = new Date(`${e.date}T00:00:00`);
        return (
          <Box component="li" key={e.id} sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
            <Box
              sx={{
                width: 50,
                flexShrink: 0,
                textAlign: 'center',
                py: 0.75,
                borderRadius: `${Math.min(t.radius, 12)}px`,
                bgcolor: c.surfaceAlt,
                borderLeft: `3px solid ${colors[e.type]}`,
              }}
            >
              <Box sx={{ fontFamily: t.fonts.heading, fontWeight: 700, fontSize: 19, lineHeight: 1, color: c.primary }}>{d.getDate()}</Box>
              <Box sx={{ fontSize: 10.5, textTransform: 'uppercase', color: c.muted, letterSpacing: '0.06em' }}>
                {d.toLocaleDateString('fr-FR', { month: 'short' }).replace('.', '')}
              </Box>
            </Box>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Box sx={{ fontWeight: 600, fontSize: 14.5 }}>{e.title}</Box>
              <Box sx={{ fontSize: 12.5, color: c.muted }}>
                {e.time}{e.place ? ` · ${e.place}` : ''}
                {!compact && ` · ${eventTypes[e.type]}`}
              </Box>
            </Box>
            {onDelete && <DeleteButton name={e.title} onDelete={() => onDelete(e.id)} />}
          </Box>
        );
      })}
    </Box>
  );
}

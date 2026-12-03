import { Box, IconButton } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import useEventColors from './useEventColors';

const DAYS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

// Grille mensuelle avec points d'événements. Sélection de jour facultative.
export default function MonthCalendar({ month, events, selected, onSelect, onMonthChange, today, compact = false }) {
  const { femme: t } = useTheme();
  const c = t.colors;
  const colors = useEventColors();

  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const offset = (first.getDay() + 6) % 7; // lundi = 0
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const cells = [...Array(offset).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1))];
  const todayIso = today ? iso(today) : null;
  const label = month.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
        <Box sx={{ fontFamily: t.fonts.heading, fontWeight: t.number === 2 ? 800 : 600, fontSize: compact ? 18 : 22, textTransform: 'capitalize' }}>{label}</Box>
        {onMonthChange && (
          <Box>
            <IconButton size="small" aria-label="Mois précédent" onClick={() => onMonthChange(-1)}><ChevronLeftRoundedIcon /></IconButton>
            <IconButton size="small" aria-label="Mois suivant" onClick={() => onMonthChange(1)}><ChevronRightRoundedIcon /></IconButton>
          </Box>
        )}
      </Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: compact ? 0.5 : 0.75 }}>
        {DAYS.map((d) => (
          <Box key={d} sx={{ textAlign: 'center', fontSize: 11.5, color: c.muted, fontWeight: 600, pb: 0.5 }}>{compact ? d[0] : d}</Box>
        ))}
        {cells.map((d, i) => {
          if (!d) return <Box key={`e${i}`} />;
          const key = iso(d);
          const dayEvents = events.filter((e) => e.date === key);
          const isSel = selected === key;
          const isToday = todayIso === key;
          return (
            <Box
              key={key}
              component={onSelect ? 'button' : 'div'}
              type={onSelect ? 'button' : undefined}
              onClick={onSelect ? () => onSelect(key) : undefined}
              aria-label={onSelect ? `${d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}, ${dayEvents.length} événement(s)` : undefined}
              aria-pressed={onSelect ? isSel : undefined}
              sx={{
                all: 'unset',
                boxSizing: 'border-box',
                cursor: onSelect ? 'pointer' : 'default',
                aspectRatio: compact ? '1' : { xs: '1', md: '1.25' },
                borderRadius: `${Math.min(t.radius, 12)}px`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 0.4,
                fontSize: compact ? 12.5 : 14,
                fontWeight: isToday || isSel ? 700 : 500,
                bgcolor: isSel ? c.primary : isToday ? c.surfaceAlt : 'transparent',
                color: isSel ? c.onPrimary : c.text,
                border: isToday && !isSel ? `1.5px solid ${c.primary}` : '1.5px solid transparent',
                transition: 'background .15s',
                '&:hover': onSelect && !isSel ? { bgcolor: c.surfaceAlt } : undefined,
                '&:focus-visible': { outline: `2px solid ${c.primary}`, outlineOffset: 1 },
              }}
            >
              {d.getDate()}
              <Box sx={{ display: 'flex', gap: 0.3, height: 5 }}>
                {dayEvents.slice(0, 3).map((e) => (
                  <Box key={e.id} sx={{ width: 5, height: 5, borderRadius: '50%', bgcolor: isSel ? c.onPrimary : colors[e.type] }} />
                ))}
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}



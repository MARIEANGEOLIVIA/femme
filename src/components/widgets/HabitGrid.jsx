import { Box, Tooltip } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import LocalFireDepartmentRoundedIcon from '@mui/icons-material/LocalFireDepartmentRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import { weekDays } from '../../data/mock';

const FULL_DAYS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];

// Suivi hebdomadaire des habitudes (cases cochables si onToggle est fourni).
export default function HabitGrid({ habits, onToggle, showBest = false }) {
  const { femme: t } = useTheme();
  const c = t.colors;
  return (
    <Box sx={{ display: 'grid', gap: 1.25 }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr repeat(7, 26px)', sm: '1fr repeat(7, 32px) 70px' }, gap: { xs: 0.5, sm: 1 }, alignItems: 'center', fontSize: 11.5, color: c.muted, fontWeight: 600 }}>
        <span>Habitude</span>
        {weekDays.map((d, i) => <Box key={i} sx={{ textAlign: 'center' }}>{d}</Box>)}
        <Box sx={{ textAlign: 'right', display: { xs: 'none', sm: 'block' } }}>Série</Box>
      </Box>
      {habits.map((h) => (
        <Box key={h.id} sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr repeat(7, 26px)', sm: '1fr repeat(7, 32px) 70px' }, gap: { xs: 0.5, sm: 1 }, alignItems: 'center' }}>
          <Box sx={{ fontSize: 14, fontWeight: 500, minWidth: 0 }}>
            <Box sx={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{h.title}</Box>
            <Box sx={{ display: { xs: 'flex', sm: 'none' }, alignItems: 'center', gap: 0.25, fontSize: 11.5, color: c.primary }}>
              <LocalFireDepartmentRoundedIcon sx={{ fontSize: 13 }} /> {h.streak} j
            </Box>
            {showBest && <Box sx={{ fontSize: 11.5, color: c.muted }}>Meilleure série : {h.best} jours</Box>}
          </Box>
          {h.week.map((v, i) => (
            <Tooltip key={i} title={FULL_DAYS[i]}>
              <Box
                component={onToggle ? 'button' : 'div'}
                type={onToggle ? 'button' : undefined}
                onClick={onToggle ? () => onToggle(h.id, i) : undefined}
                aria-label={onToggle ? `${h.title}, ${FULL_DAYS[i]} : ${v ? 'fait' : 'à faire'}` : undefined}
                aria-pressed={onToggle ? Boolean(v) : undefined}
                sx={{
                  all: 'unset',
                  boxSizing: 'border-box',
                  cursor: onToggle ? 'pointer' : 'default',
                  width: { xs: 26, sm: 32 },
                  height: { xs: 26, sm: 32 },
                  borderRadius: t.number === 1 ? '3px' : '50%',
                  display: 'grid',
                  placeItems: 'center',
                  bgcolor: v ? (t.number === 3 && i % 2 ? c.secondary : c.primary) : c.surfaceAlt,
                  color: c.onPrimary,
                  transition: 'transform .15s, background .2s',
                  '&:hover': onToggle ? { transform: 'scale(1.08)' } : undefined,
                  '&:focus-visible': { outline: `2px solid ${c.primary}`, outlineOffset: 2 },
                }}
              >
                {v ? <CheckRoundedIcon sx={{ fontSize: 16 }} /> : null}
              </Box>
            </Tooltip>
          ))}
          <Box sx={{ display: { xs: 'none', sm: 'flex' }, alignItems: 'center', justifyContent: 'flex-end', gap: 0.5, fontWeight: 700, color: c.primary, fontSize: 14 }}>
            <LocalFireDepartmentRoundedIcon sx={{ fontSize: 17 }} />
            {h.streak} j
          </Box>
        </Box>
      ))}
    </Box>
  );
}

import { Box, Checkbox, Chip, IconButton } from '@mui/material';
import { useTheme, alpha } from '@mui/material/styles';
import { AnimatePresence, motion } from 'framer-motion';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import ScheduleRoundedIcon from '@mui/icons-material/ScheduleRounded';

const PRIORITY_LABEL = { haute: 'Haute', moyenne: 'Moyenne', basse: 'Basse' };

export function PriorityChip({ priority }) {
  const { femme: t } = useTheme();
  const c = t.colors;
  const styles = {
    haute: { bgcolor: c.primary, color: c.onPrimary },
    moyenne: { bgcolor: alpha(t.number === 3 ? c.secondary : c.primary, 0.16), color: t.number === 3 ? c.secondary : c.primary },
    basse: { bgcolor: c.surfaceAlt, color: c.muted },
  };
  return <Chip size="small" label={PRIORITY_LABEL[priority]} sx={{ height: 22, fontSize: 11.5, flexShrink: 0, ...styles[priority] }} />;
}

const formatDue = (iso) => {
  const d = new Date(`${iso}T00:00:00`);
  return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
};

// Liste de tâches réutilisable (tableau de bord, module Tâches, aperçus).
export default function TaskList({ tasks, onToggle, onDelete, showDate = false, dense = false }) {
  const { femme: t } = useTheme();
  const c = t.colors;
  return (
    <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: dense ? 0.5 : 1 }}>
      <AnimatePresence initial={false}>
        {tasks.map((task) => (
          <motion.li key={task.id} style={{ minWidth: 0 }} layout initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 12 }} transition={{ duration: 0.25 }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: { xs: 0.5, sm: 1 },
                pl: 0.5,
                pr: { xs: 0.5, sm: 1 },
                minWidth: 0,
                py: dense ? 0.25 : 0.75,
                borderRadius: `${Math.min(t.radius, 12)}px`,
                bgcolor: dense ? 'transparent' : task.done ? 'transparent' : c.bg,
                border: dense ? 'none' : `1px solid ${task.done ? 'transparent' : c.border}`,
              }}
            >
              <Checkbox
                checked={task.done}
                onChange={() => onToggle?.(task.id)}
                size="small"
                slotProps={{ input: { 'aria-label': `Marquer « ${task.title} » comme ${task.done ? 'à faire' : 'terminée'}` } }}
              />
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Box
                  sx={{
                    fontSize: 14.5,
                    fontWeight: 500,
                    textDecoration: task.done ? 'line-through' : 'none',
                    color: task.done ? c.muted : c.text,
                    // Sur mobile le titre passe à la ligne ; sur grand écran il est tronqué.
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: { xs: 'normal', sm: 'nowrap' },
                    overflowWrap: 'anywhere',
                  }}
                >
                  {task.title}
                </Box>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 0.5, fontSize: 12, color: c.muted }}>
                  <ScheduleRoundedIcon sx={{ fontSize: 13 }} />
                  {showDate ? `${formatDue(task.due)} · ` : ''}
                  {task.time || '—'}
                  {task.list ? ` · ${task.list}` : ''}
                </Box>
              </Box>
              <PriorityChip priority={task.priority} />
              {onDelete && (
                <IconButton size="small" onClick={() => onDelete(task.id)} aria-label={`Supprimer « ${task.title} »`}>
                  <DeleteOutlineRoundedIcon fontSize="small" />
                </IconButton>
              )}
            </Box>
          </motion.li>
        ))}
      </AnimatePresence>
    </Box>
  );
}

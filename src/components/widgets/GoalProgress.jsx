import { Box, LinearProgress } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { goalProgress } from '../../data/mock';

// Progression compacte d'une liste d'objectifs.
export default function GoalProgress({ goals }) {
  const { femme: t } = useTheme();
  return (
    <Box sx={{ display: 'grid', gap: 2 }}>
      {goals.map((g, i) => {
        const p = goalProgress(g);
        return (
          <Box key={g.id}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, mb: 0.75, gap: 1 }}>
              <Box sx={{ fontWeight: 500 }}>{g.title}</Box>
              <Box sx={{ fontWeight: 700, color: t.colors.primary }}>{p} %</Box>
            </Box>
            <LinearProgress
              variant="determinate"
              value={p}
              aria-label={`Progression : ${g.title}`}
              sx={{ '& .MuiLinearProgress-bar': { bgcolor: i % 2 && t.number === 3 ? t.colors.secondary : t.colors.primary } }}
            />
          </Box>
        );
      })}
    </Box>
  );
}

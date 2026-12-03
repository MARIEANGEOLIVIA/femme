import { Box, Card } from '@mui/material';
import { useTheme } from '@mui/material/styles';

// Carte de synthèse. `highlight` = version pleine couleur.
export default function StatCard({ icon: Icon, label, value, hint, highlight = false }) {
  const { femme: t } = useTheme();
  const c = t.colors;
  return (
    <Card
      sx={{
        p: 2.5,
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        bgcolor: highlight ? c.primary : c.surface,
        color: highlight ? c.onPrimary : c.text,
        borderColor: highlight ? 'transparent' : c.border,
        boxShadow: highlight ? t.shadow : 'none',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
        <Box sx={{ fontSize: 13.5, opacity: highlight ? 0.85 : 1, color: highlight ? 'inherit' : c.muted, fontWeight: 500 }}>{label}</Box>
        {Icon && (
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: t.number === 1 ? '4px' : '50%',
              display: 'grid',
              placeItems: 'center',
              bgcolor: highlight ? 'rgba(255,255,255,0.16)' : c.surfaceAlt,
              color: highlight ? 'inherit' : c.primary,
            }}
          >
            <Icon fontSize="small" />
          </Box>
        )}
      </Box>
      <Box sx={{ fontFamily: t.fonts.heading, fontWeight: t.number === 2 ? 800 : 600, fontSize: { xs: 26, md: 30 }, lineHeight: 1.1, letterSpacing: t.number === 2 ? '-0.03em' : 0 }}>
        {value}
      </Box>
      {hint && <Box sx={{ mt: 0.75, fontSize: 12.5, opacity: highlight ? 0.8 : 1, color: highlight ? 'inherit' : c.muted }}>{hint}</Box>}
    </Card>
  );
}

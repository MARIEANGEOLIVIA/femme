import { Box, Card, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';

// Carte avec titre : base visuelle commune aux widgets.
export default function Panel({ title, action, children, sx, padding = 3 }) {
  const { femme: t } = useTheme();
  return (
    <Card sx={{ p: { xs: 2.25, md: padding }, height: '100%', boxShadow: t.number === 2 ? 'none' : t.shadow, ...sx }}>
      {(title || action) && (
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, mb: 2 }}>
          {title && (
            <Typography variant="h6" sx={{ fontSize: t.number === 2 ? 18 : 21, letterSpacing: t.number === 2 ? '-0.02em' : 0 }}>
              {title}
            </Typography>
          )}
          {action}
        </Box>
      )}
      {children}
    </Card>
  );
}

export function PageTitle({ title, text, action }) {
  const { femme: t } = useTheme();
  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 2, mb: 3 }}>
      <Box>
        <Typography
          variant="h3"
          component="h1"
          sx={{
            fontSize: { xs: 30, md: 40 },
            letterSpacing: t.number === 2 ? '-0.04em' : 0,
            textTransform: t.number === 2 ? 'lowercase' : 'none',
          }}
        >
          {title}
        </Typography>
        {text && <Typography sx={{ color: 'text.secondary', mt: 0.5 }}>{text}</Typography>}
      </Box>
      {action}
    </Box>
  );
}

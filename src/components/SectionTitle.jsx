import { Box, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';

// Titre de section : même contenu, trois mises en forme.
// luxe = serif + filet, editorial = gras minuscule géant, centered = serif centré.
export default function SectionTitle({ eyebrow, title, text, align, light = false }) {
  const { femme: t } = useTheme();
  const c = t.colors;
  const centered = align ? align === 'center' : t.titleStyle === 'centered';
  const color = light ? c.onPrimary : c.text;

  return (
    <Box sx={{ textAlign: centered ? 'center' : 'left', maxWidth: centered ? 720 : 760, mx: centered ? 'auto' : 0, mb: { xs: 4, md: 6 } }}>
      {eyebrow && (
        <Box
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 1.5,
            mb: 1.5,
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: t.titleStyle === 'editorial' ? '0.06em' : '0.24em',
            textTransform: 'uppercase',
            color: light ? c.onPrimary : t.titleStyle === 'centered' ? c.secondary : c.primary,
            ...(t.titleStyle === 'editorial' && {
              bgcolor: light ? 'rgba(255,255,255,0.2)' : c.primary,
              color: '#fff',
              px: 1.5,
              py: 0.5,
              borderRadius: 99,
            }),
          }}
        >
          {t.titleStyle === 'luxe' && <Box component="span" sx={{ width: 36, height: '1px', bgcolor: 'currentColor' }} />}
          {eyebrow}
        </Box>
      )}
      <Typography
        variant="h2"
        sx={{
          color,
          fontSize: t.titleStyle === 'editorial' ? { xs: 36, md: 56 } : { xs: 34, md: 50 },
          letterSpacing: t.titleStyle === 'editorial' ? '-0.04em' : 0,
          textTransform: t.titleStyle === 'editorial' ? 'lowercase' : 'none',
          fontStyle: 'normal',
        }}
      >
        {title}
      </Typography>
      {text && (
        <Typography sx={{ mt: 2, color: light ? c.onPrimary : c.muted, opacity: light ? 0.85 : 1, fontSize: { xs: 16, md: 18 }, lineHeight: 1.7 }}>
          {text}
        </Typography>
      )}
    </Box>
  );
}

import { Box, Card, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { Link as RouterLink } from 'react-router-dom';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';

// Carte de module : même contenu, rendu propre à chaque proposition.
export default function FeatureCard({ module, index }) {
  const { femme: t } = useTheme();
  const c = t.colors;
  const Icon = module.icon;
  const editorial = t.number === 2;
  const centered = t.number === 3;

  return (
    <Card
      component={RouterLink}
      to={`/app/${module.key}`}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: centered ? 'center' : 'flex-start',
        textAlign: centered ? 'center' : 'left',
        p: { xs: 3, md: 3.5 },
        height: '100%',
        textDecoration: 'none',
        color: c.text,
        position: 'relative',
        overflow: 'hidden',
        transition: 'transform .3s, box-shadow .3s, background-color .3s, color .3s',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: t.shadow,
          ...(editorial && { bgcolor: c.primary, color: '#fff', '& .num, & .desc, & .more, & .ico': { color: '#fff' }, '& .ico': { bgcolor: 'rgba(255,255,255,0.18)' } }),
          ...(t.number === 1 && { borderColor: c.primary }),
        },
      }}
    >
      {!centered && (
        <Box
          className="num"
          sx={{
            position: editorial ? 'absolute' : 'static',
            top: 10,
            right: 18,
            fontFamily: t.fonts.heading,
            fontWeight: editorial ? 800 : 500,
            fontSize: editorial ? 64 : 15,
            letterSpacing: editorial ? '-0.06em' : '0.2em',
            color: editorial ? c.surfaceAlt : c.muted,
            lineHeight: 1,
            mb: editorial ? 0 : 2,
            transition: 'color .3s',
          }}
        >
          {String(index + 1).padStart(2, '0')}
        </Box>
      )}
      <Box
        className="ico"
        sx={{
          width: 52,
          height: 52,
          display: 'grid',
          placeItems: 'center',
          mb: 2.5,
          color: centered ? c.onPrimary : c.primary,
          bgcolor: centered ? c.secondary : editorial ? c.surfaceAlt : 'transparent',
          border: t.number === 1 ? `1px solid ${c.primary}` : 'none',
          borderRadius: t.number === 1 ? '2px' : '50%',
          position: 'relative',
          transition: 'all .3s',
        }}
      >
        <Icon />
      </Box>
      <Typography variant="h5" sx={{ fontSize: editorial ? 24 : 26, letterSpacing: editorial ? '-0.03em' : 0, textTransform: editorial ? 'lowercase' : 'none' }}>
        {module.title}
      </Typography>
      <Typography className="desc" sx={{ mt: 1, color: c.muted, lineHeight: 1.65, flex: 1, transition: 'color .3s' }}>
        {module.short}
      </Typography>
      <Box className="more" sx={{ mt: 2.5, display: 'inline-flex', alignItems: 'center', gap: 0.75, fontSize: 14, fontWeight: 600, color: centered ? c.secondary : c.primary, transition: 'color .3s' }}>
        Ouvrir le module <ArrowForwardRoundedIcon sx={{ fontSize: 17 }} />
      </Box>
    </Card>
  );
}

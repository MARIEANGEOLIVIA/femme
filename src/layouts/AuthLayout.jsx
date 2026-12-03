import { Box, Button, GlobalStyles, LinearProgress, Paper } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { Link as RouterLink, Outlet, useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import RadioButtonUncheckedRoundedIcon from '@mui/icons-material/RadioButtonUncheckedRounded';
import Logo from '../components/Logo';
import ThemeToggle from '../components/ThemeToggle';
import { brand } from '../data/content';

// Carte décorative inclinée qui flotte doucement (désactivé si animations réduites).
function FloatCard({ children, delay, amp, rotate, sx }) {
  const reduce = useReducedMotion();
  return (
    <Box aria-hidden="true" sx={{ position: 'absolute', display: { xs: 'none', lg: 'block' }, ...sx }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={reduce ? { opacity: 1, y: 0 } : { opacity: 1, y: [0, -amp, 0] }}
        transition={reduce ? { duration: 0.4 } : { opacity: { duration: 0.6, delay }, y: { duration: 6, delay, repeat: Infinity, ease: 'easeInOut' } }}
      >
        <Box sx={{ transform: `rotate(${rotate}deg)`, borderRadius: '22px', boxShadow: '0 30px 60px -24px rgba(110,0,55,0.6)' }}>{children}</Box>
      </motion.div>
    </Box>
  );
}

// Pages de connexion et d'inscription : affiche rose plein écran (au moins la
// hauteur de l'écran) et formulaire dans une carte centrée. La carte n'a jamais
// de barre de défilement : elle prend la hauteur de son contenu.
export default function AuthLayout() {
  const { femme: t } = useTheme();
  const c = t.colors;
  const dark = t.mode === 'dark';
  const { pathname } = useLocation();
  const signup = pathname.startsWith('/inscription');
  const glossy = `linear-gradient(115deg, ${c.primaryDark} 0%, ${c.primary} 38%, ${c.primaryLight} 52%, ${c.primary} 66%, ${c.primaryDark} 100%)`;
  const background = dark
    ? `radial-gradient(120% 90% at 70% 30%, #7A0F4A 0%, #3A0622 70%, #22030F 100%)`
    : `radial-gradient(120% 90% at 70% 30%, ${c.poster} 0%, ${c.primary} 95%)`;

  return (
    <Box
      sx={{
        position: 'relative',
        minHeight: '100dvh',
        overflow: 'hidden',
        display: 'grid',
        gridTemplateRows: 'auto 1fr auto',
        color: '#fff',
        background,
        transition: 'background .3s',
      }}
    >
      {/* Pas de barre de défilement visible sur ces pages (le défilement reste possible si besoin) */}
      <GlobalStyles styles={{ html: { scrollbarWidth: 'none' }, 'html::-webkit-scrollbar': { display: 'none' } }} />
      {/* Typographie géante en arrière-plan */}
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: '-0.14em',
          textAlign: 'center',
          fontFamily: t.fonts.heading,
          fontWeight: 800,
          fontSize: signup ? 'min(19vw, 38vh)' : 'min(24vw, 42vh)',
          lineHeight: 1,
          letterSpacing: '-0.07em',
          color: c.posterText,
          opacity: dark ? 0.16 : 0.9,
          whiteSpace: 'nowrap',
          userSelect: 'none',
          pointerEvents: 'none',
        }}
      >
        {signup ? 'bienvenue' : 'bonjour'}
      </Box>

      {/* Cartes de l'application, de part et d'autre du formulaire (grands écrans) */}
      <FloatCard delay={0.2} amp={10} rotate={-10} sx={{ left: { lg: 24, xl: 72 }, top: '30%' }}>
        <Box sx={{ width: 240, p: 2.5, borderRadius: '22px', background: glossy }}>
          <Box sx={{ fontWeight: 800, fontSize: 24, letterSpacing: '-0.04em' }}>tâches</Box>
          {['Réunion d’équipe', 'Appeler le pédiatre', 'Courses'].map((x, i) => (
            <Box key={x} sx={{ display: 'flex', gap: 1, alignItems: 'center', mt: 1, fontSize: 14 }}>
              {i === 0 ? <CheckCircleRoundedIcon sx={{ fontSize: 18 }} /> : <RadioButtonUncheckedRoundedIcon sx={{ fontSize: 18 }} />}
              {x}
            </Box>
          ))}
        </Box>
      </FloatCard>
      <FloatCard delay={0.6} amp={12} rotate={12} sx={{ right: { lg: 24, xl: 72 }, top: '18%' }}>
        <Box sx={{ width: 230, p: 2.5, borderRadius: '22px', bgcolor: '#fff', color: '#1E0712' }}>
          <Box sx={{ fontWeight: 800, fontSize: 24, letterSpacing: '-0.04em', color: '#E6007E' }}>objectifs</Box>
          <Box sx={{ fontSize: 13, color: '#7D4A63', mt: 0.5 }}>Courir un 10 km</Box>
          <LinearProgress variant="determinate" value={75} sx={{ mt: 1.5, bgcolor: '#FFEAF4' }} />
        </Box>
      </FloatCard>
      <FloatCard delay={1} amp={8} rotate={-6} sx={{ right: { lg: 60, xl: 140 }, top: '54%' }}>
        <Box sx={{ width: 210, p: 2.25, borderRadius: '22px', background: glossy }}>
          <Box sx={{ fontWeight: 800, fontSize: 22, letterSpacing: '-0.04em' }}>habitudes</Box>
          <Box sx={{ display: 'flex', gap: 0.75, mt: 1.25 }}>
            {[1, 1, 1, 1, 0, 0, 0].map((v, i) => (
              <Box key={i} sx={{ width: 18, height: 18, borderRadius: '50%', bgcolor: v ? '#fff' : 'rgba(255,255,255,0.28)' }} />
            ))}
          </Box>
          <Box sx={{ fontSize: 13, mt: 1 }}>Série de 9 jours</Box>
        </Box>
      </FloatCard>

      {/* Barre du haut */}
      <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 1, px: { xs: 2, sm: 4, md: 6 }, py: { xs: 1.5, md: 2 } }}>
        <Box component={RouterLink} to="/" aria-label="FEMME+ — accueil" sx={{ textDecoration: 'none', display: 'flex', mr: 'auto' }}>
          <Logo light />
        </Box>
        <ThemeToggle sx={{ color: '#fff', border: '1.5px solid rgba(255,255,255,0.6)', '&:hover': { bgcolor: 'rgba(255,255,255,0.12)' } }} />
        <Button
          component={RouterLink}
          to="/"
          size="small"
          startIcon={<ArrowBackRoundedIcon />}
          sx={{ color: '#fff', border: '1.5px solid rgba(255,255,255,0.6)', '&:hover': { bgcolor: 'rgba(255,255,255,0.12)', borderColor: '#fff' } }}
        >
          Accueil
        </Button>
      </Box>

      {/* Accroche + carte formulaire centrée */}
      <Box sx={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', px: { xs: 1.5, sm: 3 }, py: { xs: 1, md: 2 } }}>
        <Box
          sx={{
            textAlign: 'center',
            mb: 2.5,
            maxWidth: 560,
            // L'accroche disparaît sur les écrans peu hauts pour laisser la place au formulaire.
            [`@media (max-height: ${signup ? 900 : 780}px)`]: { display: 'none' },
          }}
        >
          <Box sx={{ display: 'inline-block', bgcolor: '#fff', color: '#E6007E', fontWeight: 700, px: 1.5, py: 0.5, borderRadius: 99, fontSize: 13 }}>
            {brand.motto.join(' • ')}
          </Box>
          <Box
            component="p"
            sx={{ mt: 1.5, mb: 0, fontFamily: t.fonts.heading, fontWeight: 800, fontSize: { xs: 24, md: 32 }, lineHeight: 1.1, letterSpacing: '-0.04em', textShadow: '0 2px 24px rgba(120,0,60,0.35)' }}
          >
            {signup ? 'Votre quotidien, enfin réuni au même endroit.' : 'Ravie de vous revoir parmi nous.'}
          </Box>
        </Box>

        <motion.div
          key={pathname}
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          style={{ width: '100%', maxWidth: signup ? 600 : 460 }}
        >
          <Paper
            elevation={0}
            sx={{
              width: '100%',
              p:{ xs: 2.5, sm: 3.5 },
              borderRadius: { xs: '22px', sm: '28px' },
              bgcolor: c.surface,
              color: c.text,
              border: dark ? `1px solid ${c.border}` : 'none',
              boxShadow: '0 40px 90px -30px rgba(60,0,30,0.6)',
            }}
          >
            <Outlet />
          </Paper>
        </motion.div>
      </Box>

      <Box sx={{ position: 'relative', textAlign: 'center', px: 2, pb: { xs: 1.5, md: 2 }, pt: 1, '@media (max-height: 640px)': { display: 'none' } }}>
        <Box component="span" sx={{ display: 'inline-block', px: 1.75, py: 0.5, borderRadius: 99, fontSize: 12, color: '#fff', bgcolor: 'rgba(120, 0, 62, 0.72)', backdropFilter: 'blur(6px)' }}>
          <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>© 2026 FEMME+ — Maquette de démonstration. Aucune donnée n’est envoyée.</Box>
          <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>© 2026 FEMME+ — Démo, aucune donnée envoyée.</Box>
        </Box>
      </Box>
    </Box>
  );
}

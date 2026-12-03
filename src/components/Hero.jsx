import { Box, Button, Container, Typography, LinearProgress } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { Link as RouterLink } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import RadioButtonUncheckedRoundedIcon from '@mui/icons-material/RadioButtonUncheckedRounded';
import { brand } from '../data/content';

const INTRO = 'Tâches, calendrier, budget, objectifs, habitudes et bien-être : FEMME+ réunit tout ce qui rythme vos journées dans un seul espace, clair et apaisant.';

function Float({ children, delay = 0, amp = 8, style }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      style={style}
      initial={{ opacity: 0, y: 24 }}
      animate={reduce ? { opacity: 1, y: 0 } : { opacity: 1, y: [0, -amp, 0] }}
      transition={reduce ? { duration: 0.4 } : { opacity: { duration: 0.6, delay }, y: { duration: 6, delay, repeat: Infinity, ease: 'easeInOut' } }}
    >
      {children}
    </motion.div>
  );
}

function HeroActions({ light = false }) {
  const { femme: t } = useTheme();
  const c = t.colors;
  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mt: 4 }}>
      <Button
        component={RouterLink}
        to={`/app`}
        size="large"
        variant="contained"
        endIcon={<ArrowForwardRoundedIcon />}
        sx={light ? { bgcolor: '#fff', color: c.primary, '&:hover': { bgcolor: c.surfaceAlt } } : undefined}
      >
        Découvrir la démo
      </Button>
      <Button
        component={RouterLink}
        to={`/#fonctionnalites`}
        size="large"
        variant="outlined"
        sx={light ? { color: '#fff', borderColor: 'rgba(255,255,255,0.7)', borderWidth: 2, '&:hover': { borderColor: '#fff', borderWidth: 2, bgcolor: 'rgba(255,255,255,0.1)' } } : undefined}
      >
        Voir les fonctionnalités
      </Button>
    </Box>
  );
}

/* Héros : affiche éditoriale, typographie géante (référence affiche rose) */
function PosterCard({ children, rotate, sx }) {
  return (
    <Box sx={{ transform: `rotate(${rotate}deg)`, borderRadius: '22px', boxShadow: '0 30px 60px -24px rgba(110,0,55,0.6)', overflow: 'hidden', ...sx }}>
      {children}
    </Box>
  );
}

function HeroEditorial() {
  const { femme: t } = useTheme();
  const c = t.colors;
  const glossy = `linear-gradient(115deg, ${c.primaryDark} 0%, ${c.primary} 38%, ${c.primaryLight} 52%, ${c.primary} 66%, ${c.primaryDark} 100%)`;
  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        color: '#fff',
        background: `radial-gradient(120% 90% at 70% 30%, ${c.poster} 0%, ${c.primary} 95%)`,
      }}
    >
      {/* Typographie géante en arrière-plan (référence affiche) */}
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: { xs: 'flex-start', md: 'center' },
          alignItems: 'flex-end',
          pt: { xs: 6, md: 0 },
          pr: { xs: 1, md: 3 },
          fontFamily: t.fonts.heading,
          fontWeight: 800,
          color: c.posterText,
          opacity: 0.92,
          fontSize: { xs: '38vw', md: '21vw', xl: 330 },
          lineHeight: 0.78,
          letterSpacing: '-0.07em',
          userSelect: 'none',
        }}
      >
        <Box component="span" sx={{ pr: '0.5em' }}>fem</Box>
        <span>me+</span>
      </Box>

      <Container maxWidth="xl" sx={{ position: 'relative', py: { xs: 6, md: 8 }, minHeight: { md: 680 }, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.1fr 1fr' }, gap: 4, alignItems: 'end' }}>
        <Box sx={{ order: { xs: 2, md: 1 }, bgcolor: { xs: 'rgba(179,0,98,0.35)', md: 'transparent' }, p: { xs: 2.5, md: 0 }, borderRadius: '22px', backdropFilter: { xs: 'blur(6px)', md: 'none' } }}>
          <Box sx={{ display: 'inline-block', bgcolor: '#fff', color: c.primary, fontWeight: 700, px: 1.5, py: 0.5, borderRadius: 99, fontSize: 13, mb: 2 }}>
            {brand.motto.join(' • ')}
          </Box>
          <Typography variant="h1" sx={{ fontSize: { xs: 40, sm: 54, lg: 68 }, letterSpacing: '-0.045em', color: '#fff', textShadow: '0 2px 30px rgba(120,0,60,0.35)' }}>
            Votre assistante personnelle au quotidien.
          </Typography>
          <Typography sx={{ mt: 2.5, fontSize: { xs: 16, md: 18 }, maxWidth: 520, lineHeight: 1.7, color: '#fff', opacity: 0.95 }}>{INTRO}</Typography>
          <HeroActions light />
        </Box>

        <Box sx={{ order: { xs: 1, md: 2 }, position: 'relative', height: { xs: 360, sm: 440, md: 600 } }}>
          <Box sx={{ position: 'absolute', top: { xs: '0%', md: '4%' }, right: { xs: '8%', md: '6%' }, textAlign: 'right', fontWeight: 800, textTransform: 'uppercase', lineHeight: 1.05, fontSize: { xs: 18, md: 28 }, letterSpacing: '-0.02em', color: c.posterText }}>
            Organise
            <Box sx={{ color: '#fff', fontWeight: 500, textTransform: 'none', fontSize: { xs: 15, md: 21 } }}>planifie, réalise</Box>
          </Box>

          <Box sx={{ position: 'absolute', left: { xs: '4%', md: '2%' }, top: { xs: '16%', md: '18%' } }}>
            <Float delay={0.1} amp={10}>
              <PosterCard rotate={-14} sx={{ width: { xs: 210, md: 270 }, background: glossy, p: 2.5 }}>
                <Box sx={{ fontWeight: 800, fontSize: { xs: 22, md: 28 }, letterSpacing: '-0.04em' }}>tâches</Box>
                {['Réunion d’équipe', 'Appeler le pédiatre', 'Courses'].map((x, i) => (
                  <Box key={x} sx={{ display: 'flex', gap: 1, alignItems: 'center', mt: 1, fontSize: 14 }}>
                    {i === 0 ? <CheckCircleRoundedIcon sx={{ fontSize: 18 }} /> : <RadioButtonUncheckedRoundedIcon sx={{ fontSize: 18 }} />}
                    {x}
                  </Box>
                ))}
              </PosterCard>
            </Float>
          </Box>

          <Box sx={{ position: 'absolute', right: { xs: '2%', md: '4%' }, top: { xs: '40%', md: '36%' } }}>
            <Float delay={0.5} amp={12}>
              <PosterCard rotate={16} sx={{ width: { xs: 200, md: 250 }, bgcolor: '#fff', color: '#1E0712', p: 2.5 }}>
                <Box sx={{ fontWeight: 800, fontSize: { xs: 22, md: 28 }, letterSpacing: '-0.04em', color: c.primary }}>budget</Box>
                <Box sx={{ fontSize: 12.5, color: '#7D4A63', mt: 0.5 }}>Solde de décembre</Box>
                <Box sx={{ fontWeight: 800, fontSize: 22 }}>237 500 FCFA</Box>
                <LinearProgress variant="determinate" value={63} sx={{ mt: 1.5, bgcolor: '#FFEAF4' }} />
              </PosterCard>
            </Float>
          </Box>

          <Box sx={{ position: 'absolute', left: { xs: '26%', md: '24%' }, bottom: { xs: '0%', md: '4%' } }}>
            <Float delay={0.9} amp={8}>
              <PosterCard rotate={-6} sx={{ width: { xs: 190, md: 230 }, background: glossy, p: 2.25 }}>
                <Box sx={{ fontWeight: 800, fontSize: { xs: 20, md: 24 }, letterSpacing: '-0.04em' }}>habitudes</Box>
                <Box sx={{ display: 'flex', gap: 0.75, mt: 1.25 }}>
                  {[1, 1, 1, 1, 0, 0, 0].map((v, i) => (
                    <Box key={i} sx={{ width: 20, height: 20, borderRadius: '50%', bgcolor: v ? '#fff' : 'rgba(255,255,255,0.28)' }} />
                  ))}
                </Box>
                <Box sx={{ fontSize: 13, mt: 1 }}>Série de 9 jours</Box>
              </PosterCard>
            </Float>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default HeroEditorial;

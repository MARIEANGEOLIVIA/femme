import { Box, Container, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import Hero from '../components/Hero';
import SectionTitle from '../components/SectionTitle';
import Reveal from '../components/Reveal';
import FeatureCard from '../components/FeatureCard';
import DashboardPreview from '../components/DashboardPreview';
import CallToAction from '../components/CallToAction';
import { advantages, modules, presentation } from '../data/content';

function Presentation() {
  const { femme: t } = useTheme();
  const c = t.colors;
  return (
    <Box component="section" id="presentation" sx={{ py: { xs: 8, md: 12 } }}>
      <Container maxWidth="xl" sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.2fr 1fr' }, gap: { xs: 4, md: 10 }, alignItems: 'center' }}>
        <Reveal>
          <SectionTitle eyebrow="L’application" title={presentation.title} text={presentation.text} align="left" />
        </Reveal>
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: { xs: 1.5, md: 2 } }}>
          {presentation.figures.map((f, i) => (
            <Reveal key={f.label} delay={i * 0.1}>
              <Box
                sx={{
                  textAlign: 'center',
                  py: { xs: 3, md: 4.5 },
                  px: 1,
                  borderRadius: `${t.cardRadius}px`,
                  bgcolor: i === 1 ? c.primary : c.surface,
                  color: i === 1 ? c.onPrimary : c.text,
                  border: `1px solid ${i === 1 ? 'transparent' : c.border}`,
                  boxShadow: i === 1 ? t.shadow : 'none',
                }}
              >
                <Box sx={{ fontFamily: t.fonts.heading, fontWeight: t.number === 2 ? 800 : 500, fontSize: { xs: 46, md: 68 }, lineHeight: 1, color: i === 1 ? 'inherit' : c.primary }}>
                  {f.value}
                </Box>
                <Box sx={{ mt: 1, fontSize: { xs: 12.5, md: 14 }, opacity: i === 1 ? 0.85 : 1, color: i === 1 ? 'inherit' : c.muted }}>{f.label}</Box>
              </Box>
            </Reveal>
          ))}
        </Box>
      </Container>
    </Box>
  );
}

function Features() {
  const { femme: t } = useTheme();
  return (
    <Box component="section" id="fonctionnalites" sx={{ py: { xs: 8, md: 12 }, bgcolor: t.number === 2 ? t.colors.surface : t.colors.surfaceAlt }}>
      <Container maxWidth="xl">
        <Reveal>
          <SectionTitle eyebrow="Fonctionnalités" title="Six modules pour un quotidien plus léger" text="Chaque module se suffit à lui-même et tous se retrouvent sur votre tableau de bord." />
        </Reveal>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(3, 1fr)' }, gap: { xs: 2, md: 3 } }}>
          {modules.map((m, i) => (
            <Reveal key={m.key} delay={(i % 3) * 0.08} style={{ height: '100%' }}>
              <FeatureCard module={m} index={i} />
            </Reveal>
          ))}
        </Box>
      </Container>
    </Box>
  );
}

function Preview() {
  return (
    <Box component="section" id="apercu" sx={{ py: { xs: 8, md: 12 } }}>
      <Container maxWidth="lg">
        <Reveal>
          <SectionTitle eyebrow="Tableau de bord" title="Toute votre journée, d’un seul regard" text="Un aperçu interactif : cochez une tâche, survolez les graphiques. Toutes les données sont fictives." align="center" />
        </Reveal>
        <Reveal delay={0.1}>
          <DashboardPreview />
        </Reveal>
      </Container>
    </Box>
  );
}

function Advantages() {
  const { femme: t } = useTheme();
  const c = t.colors;
  const dark = t.number === 1;
  return (
    <Box
      component="section"
      id="avantages"
      sx={{ py: { xs: 8, md: 12 }, bgcolor: dark ? c.primary : c.surfaceAlt, color: dark ? c.onPrimary : c.text }}
    >
      <Container maxWidth="xl">
        <Reveal>
          <SectionTitle light={dark} eyebrow="Avantages" title="Pensée pour vous simplifier la vie" />
        </Reveal>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(4, 1fr)' }, gap: { xs: 3, md: 4 } }}>
          {advantages.map((a, i) => {
            const Icon = a.icon;
            return (
              <Reveal key={a.title} delay={i * 0.08}>
                <Box
                  sx={{
                    height: '100%',
                    textAlign: t.number === 3 ? 'center' : 'left',
                    pt: dark ? 3 : 0,
                    borderTop: dark ? '1px solid rgba(247,241,234,0.3)' : 'none',
                    ...(t.number !== 1 && { p: 3.5, bgcolor: c.surface, borderRadius: `${t.cardRadius}px`, border: `1px solid ${c.border}` }),
                  }}
                >
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      display: 'inline-grid',
                      placeItems: 'center',
                      mb: 2,
                      borderRadius: t.number === 1 ? '2px' : '50%',
                      bgcolor: dark ? 'rgba(247,241,234,0.12)' : t.number === 2 ? c.primary : c.surfaceAlt,
                      color: dark ? c.onPrimary : t.number === 2 ? '#fff' : c.secondary,
                    }}
                  >
                    <Icon />
                  </Box>
                  <Typography variant="h5" sx={{ fontSize: t.number === 2 ? 21 : 25, letterSpacing: t.number === 2 ? '-0.03em' : 0 }}>{a.title}</Typography>
                  <Typography sx={{ mt: 1, lineHeight: 1.7, opacity: dark ? 0.82 : 1, color: dark ? 'inherit' : c.muted }}>{a.text}</Typography>
                </Box>
              </Reveal>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Presentation />
      <Features />
      <Preview />
      <Advantages />
      <CallToAction />
    </>
  );
}

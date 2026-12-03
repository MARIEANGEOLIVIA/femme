import { Box, Button, Container, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { Link as RouterLink } from 'react-router-dom';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import Reveal from './Reveal';

// Bloc d'appel à l'action final, décliné selon la proposition.
export default function CallToAction() {
  const { femme: t } = useTheme();
  const c = t.colors;
  const editorial = t.number === 2;

  return (
    <Box component="section" id="demarrer" sx={{ py: { xs: 6, md: 10 } }}>
      <Container maxWidth="xl">
        <Reveal>
          <Box
            sx={{
              position: 'relative',
              overflow: 'hidden',
              borderRadius: `${t.cardRadius + (editorial ? 10 : 4)}px`,
              bgcolor: t.number === 3 ? c.primaryDark : c.primary,
              color: c.onPrimary,
              display: 'grid',
                            minHeight: { md: 340 },
            }}
          >
            {editorial && (
              <Box aria-hidden="true" sx={{ position: 'absolute', right: -20, bottom: -60, fontWeight: 800, fontSize: { xs: 160, md: 300 }, letterSpacing: '-0.08em', color: c.primaryLight, lineHeight: 1, userSelect: 'none' }}>
                go+
              </Box>
            )}
            <Box sx={{ position: 'relative', p: { xs: 4, md: 7 }, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <Typography
                variant="h2"
                sx={{
                  fontSize: { xs: 34, md: editorial ? 60 : 50 },
                  letterSpacing: editorial ? '-0.045em' : 0,
                  textTransform: editorial ? 'lowercase' : 'none',
                  maxWidth: 640,
                }}
              >
                Prête à organiser votre quotidien autrement ?
              </Typography>
              <Typography sx={{ mt: 2, opacity: 0.85, maxWidth: 520, fontSize: 17, lineHeight: 1.7 }}>
                Explorez la démonstration : tous les modules sont accessibles, avec des données fictives que vous pouvez manipuler librement.
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mt: 4 }}>
                <Button
                  component={RouterLink}
                  to={`/app`}
                  size="large"
                  variant="contained"
                  endIcon={<ArrowForwardRoundedIcon />}
                  sx={{ bgcolor: t.number === 2 ? '#fff' : c.bg, color: c.primary, '&:hover': { bgcolor: '#fff' } }}
                >
                  Ouvrir le tableau de bord
                </Button>
                <Button component={RouterLink} to={`/contact`} size="large" variant="outlined" sx={{ color: c.onPrimary, borderColor: 'rgba(255,255,255,0.5)', '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,0.08)' } }}>
                  Poser une question
                </Button>
              </Box>
            </Box>
          </Box>
        </Reveal>
      </Container>
    </Box>
  );
}

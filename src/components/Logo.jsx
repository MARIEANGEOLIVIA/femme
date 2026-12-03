import { Box } from '@mui/material';
import { useTheme } from '@mui/material/styles';

// Logo typographique FEMME+ adapté à chaque proposition.
export default function Logo({ light = false, size = 26 }) {
  const { femme: t } = useTheme();
  const main = light ? t.colors.onPrimary : t.colors.primary;
  const plus = light ? t.colors.onPrimary : t.number === 3 ? t.colors.secondary : t.colors.primary;
  const lower = t.number === 2;
  return (
    <Box
      component="span"
      sx={{
        fontFamily: t.fonts.heading,
        fontWeight: t.number === 2 ? 800 : t.number === 1 ? 700 : 400,
        fontSize: size,
        letterSpacing: t.number === 1 ? '0.18em' : t.number === 2 ? '-0.04em' : '0.06em',
        color: main,
        lineHeight: 1,
        whiteSpace: 'nowrap',
        display: 'inline-flex',
        alignItems: 'baseline',
      }}
    >
      {lower ? 'femme' : 'FEMME'}
      <Box component="span" sx={{ color: plus, ml: t.number === 1 ? 0 : 0.2, fontSize: '1.1em' }}>
        +
      </Box>
    </Box>
  );
}

import { createTheme } from '@mui/material/styles';
import theme2 from './theme2-fuchsia';

// Thème unique retenu : Rose intense, Fuchsia & Blanc.
export const tokens = theme2;

// Jetons du thème pour un mode donné (clair ou sombre).
export function getTokens(mode) {
  if (mode !== 'dark') return { ...theme2, mode: 'light' };
  const { dark, ...base } = theme2;
  return { ...base, ...dark, mode: 'dark' };
}

// Construit un thème MUI à partir des jetons d'une proposition.
// Les jetons restent accessibles via `theme.femme`.
export function buildMuiTheme(t) {
  const c = t.colors;
  return createTheme({
    femme: t,
    palette: {
      mode: t.mode ?? 'light',
      primary: { main: c.primary, dark: c.primaryDark, light: c.primaryLight, contrastText: c.onPrimary },
      secondary: { main: c.secondary, contrastText: c.onPrimary },
      success: { main: c.success },
      background: { default: c.bg, paper: c.surface },
      text: { primary: c.text, secondary: c.muted },
      divider: c.border,
    },
    shape: { borderRadius: t.radius },
    typography: {
      fontFamily: t.fonts.body,
      h1: { fontFamily: t.fonts.heading, fontWeight: t.headingWeight, lineHeight: 1.02 },
      h2: { fontFamily: t.fonts.heading, fontWeight: t.headingWeight, lineHeight: 1.08 },
      h3: { fontFamily: t.fonts.heading, fontWeight: t.headingWeight, lineHeight: 1.15 },
      h4: { fontFamily: t.fonts.heading, fontWeight: t.headingWeight },
      h5: { fontFamily: t.fonts.heading, fontWeight: t.headingWeight },
      h6: { fontFamily: t.fonts.heading, fontWeight: t.headingWeight },
      button: {
        fontWeight: 600,
        textTransform: t.buttonTransform,
        letterSpacing: t.buttonLetterSpacing,
      },
    },
    components: {
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: { borderRadius: t.buttonRadius, paddingInline: 22, paddingBlock: 10 },
          sizeSmall: { paddingInline: 14, paddingBlock: 6 },
        },
      },
      MuiPaper: {
        styleOverrides: { rounded: { borderRadius: t.cardRadius } },
      },
      MuiCard: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: {
            borderRadius: t.cardRadius,
            border: `1px solid ${c.border}`,
            backgroundColor: c.surface,
          },
        },
      },
      MuiChip: { styleOverrides: { root: { fontWeight: 600 } } },
      MuiLinearProgress: {
        styleOverrides: {
          root: { height: 8, borderRadius: 99, backgroundColor: c.surfaceAlt },
          bar: { borderRadius: 99 },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: { root: { backgroundColor: c.surface } },
      },
    },
  });
}

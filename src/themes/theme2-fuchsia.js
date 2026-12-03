// Proposition 2 — Rose intense, Fuchsia & Blanc
// Ambiance audacieuse, vive et éditoriale. Référence : affiche rose à
// typographie géante en minuscules, objets inclinés, contrastes francs.
const theme2 = {
  id: 'fuchsia-blanc',
  number: 2,
  name: 'Rose Intense, Fuchsia & Blanc',
  mood: 'Audacieuse, vive et éditoriale',
  swatches: [
    { name: 'Fuchsia intense', hex: '#E6007E' },
    { name: 'Blanc', hex: '#FFFFFF' },
    { name: 'Rose affiche', hex: '#E9529F' },
    { name: 'Rose poudré', hex: '#F9CFE3' },
  ],
  colors: {
    primary: '#E6007E',
    primaryDark: '#B30062',
    primaryLight: '#F2489F',
    secondary: '#E9529F',
    bg: '#FFFFFF',
    surface: '#FFFFFF',
    surfaceAlt: '#FFEAF4',
    text: '#1E0712',
    muted: '#7D4A63',
    onPrimary: '#FFFFFF',
    border: 'rgba(230, 0, 126, 0.18)',
    success: '#E6007E',
    poster: '#E9529F',
    posterText: '#F9CFE3',
  },
  chart: ['#E6007E', '#F2489F', '#F9A8CF', '#B30062', '#FFD6EA'],
  fonts: {
    heading: '"Poppins", "Helvetica Neue", Arial, sans-serif',
    body: '"Poppins", "Helvetica Neue", Arial, sans-serif',
  },
  headingWeight: 800,
  radius: 18,
  cardRadius: 22,
  buttonRadius: 999,
  buttonTransform: 'none',
  buttonLetterSpacing: '0',
  hero: 'editorial',
  titleStyle: 'editorial',
  ctaStyle: 'poster',
  shadow: '0 24px 50px -28px rgba(179, 0, 98, 0.55)',
  // Variante sombre : fonds prune très foncés, le fuchsia reste la couleur forte.
  dark: {
    colors: {
      primary: '#F0198E',
      primaryDark: '#B30062',
      primaryLight: '#FF5FB0',
      secondary: '#F2489F',
      bg: '#14090F',
      surface: '#1F0F18',
      surfaceAlt: '#2D1523',
      text: '#FBEAF3',
      muted: '#C99AB2',
      onPrimary: '#FFFFFF',
      border: 'rgba(242, 72, 159, 0.24)',
      success: '#F0198E',
      poster: '#E9529F',
      posterText: '#F9CFE3',
    },
    chart: ['#F0198E', '#FF5FB0', '#F9A8CF', '#B30062', '#FFD6EA'],
    shadow: '0 24px 50px -28px rgba(0, 0, 0, 0.8)',
  },
};

export default theme2;

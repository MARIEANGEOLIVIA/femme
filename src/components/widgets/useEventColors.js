import { useTheme } from '@mui/material/styles';

// Couleur par type d'événement, tirée de la palette de graphiques du thème actif.
export default function useEventColors() {
  const { femme: t } = useTheme();
  const [a, b, c2, d] = t.chart;
  return { travail: a, perso: b, sante: c2, famille: d };
}

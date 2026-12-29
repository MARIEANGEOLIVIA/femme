import { Alert, Box, Button, CircularProgress } from '@mui/material';

// Affiché tant qu'une ressource n'est pas chargée : attente, ou erreur avec nouvel essai.
export default function Pending({ error, reload }) {
  return (
    <Box sx={{ minHeight: '50vh', display: 'grid', placeItems: 'center' }}>
      {error ? (
        <Alert severity="error" action={<Button color="inherit" size="small" onClick={reload}>Réessayer</Button>}>
          {error.message}
        </Alert>
      ) : (
        <CircularProgress aria-label="Chargement" />
      )}
    </Box>
  );
}

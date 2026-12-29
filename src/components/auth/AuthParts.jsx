import { useState } from 'react';
import { Box, Button, Divider, IconButton, InputAdornment, TextField, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import VisibilityOffRoundedIcon from '@mui/icons-material/VisibilityOffRounded';
import GoogleIcon from '@mui/icons-material/Google';
import AppleIcon from '@mui/icons-material/Apple';
import { passwordScore } from '../../utils/password';

// Titre des pages d'authentification.
export function AuthTitle({ title, text }) {
  const { femme: t } = useTheme();
  return (
    <Box sx={{ mb: 2, textAlign: 'center' }}>
      <Typography variant="h1" sx={{ fontSize: { xs: 28, sm: 34 }, letterSpacing: '-0.045em', textTransform: 'lowercase', color: t.colors.text }}>
        {title}
      </Typography>
      <Typography sx={{ mt: 0.5, color: t.colors.muted, fontSize: { xs: 14, sm: 15 } }}>{text}</Typography>
    </Box>
  );
}

// Champ mot de passe avec bouton afficher / masquer.
export function PasswordField(props) {
  const [show, setShow] = useState(false);
  return (
    <TextField
      {...props}
      type={show ? 'text' : 'password'}
      slotProps={{
        input: {
          endAdornment: (
            <InputAdornment position="end">
              <IconButton onClick={() => setShow((s) => !s)} edge="end" aria-label={show ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}>
                {show ? <VisibilityOffRoundedIcon /> : <VisibilityRoundedIcon />}
              </IconButton>
            </InputAdornment>
          ),
        },
      }}
    />
  );
}

// Boutons « Continuer avec… » (pas encore reliés à Google et Apple).
export function SocialButtons({ onClick }) {
  const { femme: t } = useTheme();
  return (
    <>
      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.25 }}>
        <Button variant="outlined" startIcon={<GoogleIcon />} onClick={() => onClick('Google')} sx={{ color: t.colors.text, borderColor: t.colors.border }}>
          Google
        </Button>
        <Button variant="outlined" startIcon={<AppleIcon />} onClick={() => onClick('Apple')} sx={{ color: t.colors.text, borderColor: t.colors.border }}>
          Apple
        </Button>
      </Box>
      <Divider sx={{ my: 2, fontSize: 13, color: t.colors.muted }}>ou avec votre e-mail</Divider>
    </>
  );
}


// Jauge de robustesse du mot de passe (4 critères).
const LEVELS = ['Trop faible', 'Faible', 'Moyen', 'Bon', 'Excellent'];

export function StrengthMeter({ password }) {
  const { femme: t } = useTheme();
  const c = t.colors;
  const score = passwordScore(password);
  if (!password) return null;
  return (
    <Box aria-live="polite">
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0.75 }}>
        {[1, 2, 3, 4].map((i) => (
          <Box key={i} sx={{ height: 6, borderRadius: 99, bgcolor: i <= score ? (score <= 2 ? c.secondary : c.primary) : c.surfaceAlt, transition: 'background .25s' }} />
        ))}
      </Box>
      <Box sx={{ mt: 0.75, fontSize: 12.5, color: c.muted }}>
        Robustesse : <Box component="span" sx={{ fontWeight: 700, color: c.primary }}>{LEVELS[score]}</Box> — 8 caractères, une majuscule, un chiffre et un symbole.
      </Box>
    </Box>
  );
}

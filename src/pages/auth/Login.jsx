import { useState } from 'react';
import { Alert, Box, Button, Checkbox, Collapse, FormControlLabel, Link, Snackbar, TextField, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import LoginRoundedIcon from '@mui/icons-material/LoginRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import { AuthTitle, PasswordField, SocialButtons } from '../../components/auth/AuthParts';
import { isEmail } from '../../utils/password';
import { user } from '../../data/mock';

// Connexion de démonstration : contrôles dans le navigateur, aucun envoi.
function validate(v) {
  const e = {};
  if (!isEmail(v.email)) e.email = 'Adresse e-mail invalide.';
  if (v.password.length < 6) e.password = 'Le mot de passe doit contenir au moins 6 caractères.';
  return e;
}

export default function Login() {
  const { femme: t } = useTheme();
  const c = t.colors;
  const navigate = useNavigate();
  const [values, setValues] = useState({ email: '', password: '', remember: true });
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [forgot, setForgot] = useState(false);
  const [toast, setToast] = useState('');
  const errors = validate(values);
  const show = (k) => touched[k] && errors[k];

  const submit = (e) => {
    e.preventDefault();
    setTouched({ email: true, password: true });
    if (Object.keys(errors).length) return;
    setLoading(true);
    // Délai simulé pour montrer l'état de chargement.
    setTimeout(() => {
      setLoading(false);
      setDone(true);
    }, 900);
  };

  const fillDemo = () => {
    setValues({ email: user.email, password: 'Demo2026!', remember: true });
    setTouched({});
  };

  return (
    <>
    <AnimatePresence mode="wait">
      {done ? (
        <motion.div key="ok" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}>
          <Box sx={{ textAlign: 'center' }}>
            <CheckCircleRoundedIcon sx={{ fontSize: 72, color: c.primary }} />
            <Typography variant="h2" sx={{ mt: 2, fontSize: 38, letterSpacing: '-0.045em', textTransform: 'lowercase' }}>
              bon retour, {user.firstName} !
            </Typography>
            <Typography sx={{ mt: 1.5, color: c.muted }}>
              Connexion simulée : aucune donnée n’a quitté votre navigateur.
            </Typography>
            <Button sx={{ mt: 4 }} size="large" variant="contained" onClick={() => navigate('/app')}>
              Ouvrir mon tableau de bord
            </Button>
          </Box>
        </motion.div>
      ) : (
        <motion.div key="form" exit={{ opacity: 0 }}>
          <AuthTitle title="se connecter" text="Retrouvez vos tâches, votre agenda et votre budget." />
          <SocialButtons onClick={(p) => setToast(`Connexion avec ${p} : non disponible dans cette démonstration.`)} />

          <Box component="form" noValidate onSubmit={submit} sx={{ display: 'grid', gap: 1.75 }}>
            <TextField
              label="Adresse e-mail"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={(e) => setValues({ ...values, email: e.target.value })}
              onBlur={() => setTouched({ ...touched, email: true })}
              error={Boolean(show('email'))}
              helperText={show('email') || undefined}
              required
              fullWidth
            />
            <PasswordField
              label="Mot de passe"
              autoComplete="current-password"
              value={values.password}
              onChange={(e) => setValues({ ...values, password: e.target.value })}
              onBlur={() => setTouched({ ...touched, password: true })}
              error={Boolean(show('password'))}
              helperText={show('password') || undefined}
              required
              fullWidth
            />
            <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 1, mt: -0.75 }}>
              <FormControlLabel
                control={<Checkbox checked={values.remember} onChange={(e) => setValues({ ...values, remember: e.target.checked })} />}
                label="Se souvenir de moi"
                sx={{ '& .MuiFormControlLabel-label': { fontSize: 14 } }}
              />
              <Link component="button" type="button" onClick={() => setForgot((f) => !f)} sx={{ fontSize: 14, fontWeight: 600 }}>
                Mot de passe oublié ?
              </Link>
            </Box>
            <Collapse in={forgot}>
              <Alert severity="info" onClose={() => setForgot(false)} sx={{ bgcolor: c.surfaceAlt, color: c.text, '& .MuiAlert-icon': { color: c.primary } }}>
                Dans l’application, un lien de réinitialisation serait envoyé à votre adresse e-mail. Ici, rien n’est envoyé.
              </Alert>
            </Collapse>
            <Button type="submit" size="large" variant="contained" startIcon={<LoginRoundedIcon />} disabled={loading} sx={{ py: 1.25 }}>
              {loading ? 'Connexion…' : 'Se connecter'}
            </Button>
            <Button type="button" variant="text" size="small" onClick={fillDemo}>
              Remplir avec le compte de démonstration
            </Button>
          </Box>

          <Typography sx={{ mt: 2, textAlign: 'center', color: c.muted, fontSize: 14.5 }}>
            Pas encore de compte ?{' '}
            <Link component={RouterLink} to="/inscription" sx={{ fontWeight: 700 }}>
              Créer un compte
            </Link>
          </Typography>
        </motion.div>
      )}
    </AnimatePresence>
      <Snackbar open={Boolean(toast)} autoHideDuration={3500} onClose={() => setToast('')} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert severity="info" variant="filled" onClose={() => setToast('')} sx={{ bgcolor: c.primary, color: c.onPrimary }}>{toast}</Alert>
      </Snackbar>
    </>
  );
}

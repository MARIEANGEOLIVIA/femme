import { useState } from 'react';
import { Alert, Box, Button, Checkbox, Collapse, FormControlLabel, Link, Snackbar, TextField, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import LoginRoundedIcon from '@mui/icons-material/LoginRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import { AuthTitle, PasswordField, SocialButtons } from '../../components/auth/AuthParts';
import { isEmail } from '../../utils/password';
import { useAuth } from '../../auth/context';

// Premiers contrôles dans le navigateur ; le serveur vérifie ensuite les identifiants.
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
  // Page demandée avant la redirection vers la connexion.
  const from = useLocation().state?.from ?? '/app';
  const { user, login } = useAuth();
  const [failure, setFailure] = useState('');
  const [values, setValues] = useState({ email: '', password: '', remember: true });
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [forgot, setForgot] = useState(false);
  const [toast, setToast] = useState('');
  const errors = validate(values);
  const show = (k) => touched[k] && errors[k];

  const submit = async (e) => {
    e.preventDefault();
    setTouched({ email: true, password: true });
    if (Object.keys(errors).length) return;
    setLoading(true);
    setFailure('');
    try {
      await login({ email: values.email, password: values.password, remember: values.remember });
      setDone(true);
    } catch (error) {
      setFailure(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Compte créé par `npm run db:seed` dans le back-end, en développement seulement.
  const fillDemo = () => {
    setValues({ email: 'awa.kone@exemple.demo', password: 'Demo2026!', remember: true });
    setTouched({});
  };

  return (
    <>
    <AnimatePresence mode="wait">
      {done && user ? (
        <motion.div key="ok" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}>
          <Box sx={{ textAlign: 'center' }}>
            <CheckCircleRoundedIcon sx={{ fontSize: 72, color: c.primary }} />
            <Typography variant="h2" sx={{ mt: 2, fontSize: 38, letterSpacing: '-0.045em', textTransform: 'lowercase' }}>
              bon retour, {user.firstName} !
            </Typography>
            <Typography sx={{ mt: 1.5, color: c.muted }}>
              Votre espace est prêt.
            </Typography>
            <Button sx={{ mt: 4 }} size="large" variant="contained" onClick={() => navigate(from)}>
              Continuer
            </Button>
          </Box>
        </motion.div>
      ) : (
        <motion.div key="form" exit={{ opacity: 0 }}>
          <AuthTitle title="se connecter" text="Retrouvez vos tâches, votre agenda et votre budget." />
          <SocialButtons onClick={(p) => setToast(`Connexion avec ${p} : pas encore disponible.`)} />

          <Box component="form" noValidate onSubmit={submit} sx={{ display: 'grid', gap: 1.75 }}>
            {failure && <Alert severity="error">{failure}</Alert>}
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
                La réinitialisation en ligne n’est pas encore disponible. Écrivez-nous depuis la page Contact.
              </Alert>
            </Collapse>
            <Button type="submit" size="large" variant="contained" startIcon={<LoginRoundedIcon />} disabled={loading} sx={{ py: 1.25 }}>
              {loading ? 'Connexion…' : 'Se connecter'}
            </Button>
            {import.meta.env.DEV && (
              <Button type="button" variant="text" size="small" onClick={fillDemo}>
                Remplir avec le compte de démonstration
              </Button>
            )}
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

import { useState } from 'react';
import { Alert, Box, Button, Checkbox, FormControlLabel, FormHelperText, Link, Snackbar, TextField, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import PersonAddAlt1RoundedIcon from '@mui/icons-material/PersonAddAlt1Rounded';
import CelebrationRoundedIcon from '@mui/icons-material/CelebrationRounded';
import { AuthTitle, PasswordField, SocialButtons, StrengthMeter } from '../../components/auth/AuthParts';
import { useAuth } from '../../auth/context';
import { isEmail, passwordScore } from '../../utils/password';

const EMPTY = { firstName: '', lastName: '', email: '', phone: '', password: '', confirm: '', terms: false };

// Premiers contrôles dans le navigateur, avec les mêmes règles que le serveur.
function validate(v) {
  const e = {};
  if (v.firstName.trim().length < 2) e.firstName = 'Prénom requis.';
  if (v.lastName.trim().length < 2) e.lastName = 'Nom requis.';
  if (!isEmail(v.email)) e.email = 'Adresse e-mail invalide.';
  if (v.phone && !/^\+?[\d\s]{8,16}$/.test(v.phone.trim())) e.phone = 'Numéro invalide (8 chiffres minimum).';
  if (v.password.length < 8) e.password = '8 caractères minimum.';
  else if (passwordScore(v.password) < 3) e.password = 'Mot de passe trop faible.';
  if (!v.confirm || v.confirm !== v.password) e.confirm = 'Les mots de passe ne correspondent pas.';
  if (!v.terms) e.terms = 'Merci d’accepter les conditions pour continuer.';
  return e;
}

export default function Signup() {
  const { femme: t } = useTheme();
  const c = t.colors;
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [failure, setFailure] = useState('');
  const [values, setValues] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [toast, setToast] = useState('');
  const errors = validate(values);
  const show = (k) => touched[k] && errors[k];

  const field = (k) => ({
    value: values[k],
    onChange: (e) => setValues({ ...values, [k]: e.target.value }),
    onBlur: () => setTouched({ ...touched, [k]: true }),
    error: Boolean(show(k)),
    helperText: show(k) || undefined,
    fullWidth: true,
    size: 'small',
  });

  const submit = async (e) => {
    e.preventDefault();
    setTouched(Object.fromEntries(Object.keys(EMPTY).map((k) => [k, true])));
    if (Object.keys(errors).length) return;
    setLoading(true);
    setFailure('');
    try {
      const { firstName, lastName, email, phone, password, terms } = values;
      await signup({ firstName, lastName, email, phone, password, terms });
      setDone(true);
    } catch (error) {
      setFailure(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <AnimatePresence mode="wait">
      {done ? (
        <motion.div key="ok" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}>
          <Box sx={{ textAlign: 'center' }}>
            <CelebrationRoundedIcon sx={{ fontSize: 72, color: c.primary }} />
            <Typography variant="h2" sx={{ mt: 2, fontSize: 38, letterSpacing: '-0.045em', textTransform: 'lowercase' }}>
              bienvenue, {values.firstName.trim()} !
            </Typography>
            <Typography sx={{ mt: 1.5, color: c.muted }}>
              Votre compte est prêt.
            </Typography>
            <Button sx={{ mt: 4 }} size="large" variant="contained" onClick={() => navigate('/app')}>
              Découvrir mon tableau de bord
            </Button>
          </Box>
        </motion.div>
      ) : (
        <motion.div key="form" exit={{ opacity: 0 }}>
          <AuthTitle title="créer un compte" text="Quelques secondes suffisent pour organiser votre quotidien." />
          <SocialButtons onClick={(p) => setToast(`Inscription avec ${p} : pas encore disponible.`)} />

          <Box component="form" noValidate onSubmit={submit} sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, columnGap: 1.5, rowGap: 1.5 }}>
            {failure && <Alert severity="error" sx={{ gridColumn: { sm: '1 / -1' } }}>{failure}</Alert>}
            <TextField label="Prénom" autoComplete="given-name" required {...field('firstName')} />
            <TextField label="Nom" autoComplete="family-name" required {...field('lastName')} />
            <TextField label="Adresse e-mail" type="email" autoComplete="email" required {...field('email')} />
            <TextField label="Téléphone (facultatif)" type="tel" autoComplete="tel" placeholder="+225 07 00 00 00 00" {...field('phone')} />
            <PasswordField label="Mot de passe" autoComplete="new-password" required {...field('password')} />
            <PasswordField label="Confirmer" autoComplete="new-password" required {...field('confirm')} />
            <Box sx={{ gridColumn: { sm: '1 / -1' }, mt: values.password ? 1 : 0 }}>
              <StrengthMeter password={values.password} />
            </Box>
            <Box sx={{ gridColumn: { sm: '1 / -1' } }}>
              <FormControlLabel
                control={<Checkbox checked={values.terms} onChange={(e) => setValues({ ...values, terms: e.target.checked })} onBlur={() => setTouched({ ...touched, terms: true })} />}
                label="J’accepte les conditions d’utilisation."
                sx={{ '& .MuiFormControlLabel-label': { fontSize: 13.5, color: c.muted } }}
              />
              {show('terms') && <FormHelperText error>{errors.terms}</FormHelperText>}
            </Box>
            <Button
              type="submit"
              size="large"
              variant="contained"
              startIcon={<PersonAddAlt1RoundedIcon />}
              disabled={loading}
              sx={{ gridColumn: { sm: '1 / -1' }, py: 1.2 }}
            >
              {loading ? 'Création…' : 'Créer mon compte'}
            </Button>
          </Box>

          <Typography sx={{ mt: 2, textAlign: 'center', color: c.muted, fontSize: 14.5 }}>
            Déjà inscrite ?{' '}
            <Link component={RouterLink} to="/connexion" sx={{ fontWeight: 700 }}>
              Se connecter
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

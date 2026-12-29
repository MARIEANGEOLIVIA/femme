import { useState } from 'react';
import { Alert, Box, Button, Checkbox, Container, FormControlLabel, FormHelperText, MenuItem, Snackbar, TextField, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { AnimatePresence, motion } from 'framer-motion';
import MailOutlineRoundedIcon from '@mui/icons-material/MailOutlineRounded';
import PhoneRoundedIcon from '@mui/icons-material/PhoneRounded';
import PlaceRoundedIcon from '@mui/icons-material/PlaceRounded';
import ScheduleRoundedIcon from '@mui/icons-material/ScheduleRounded';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import SectionTitle from '../components/SectionTitle';
import Reveal from '../components/Reveal';
import Panel from '../components/widgets/Panel';
import { api } from '../api/client';
import { contactInfo } from '../data/content';

const SUBJECTS = ['Question sur l’application', 'Suggestion de fonctionnalité', 'Partenariat', 'Autre'];
const EMPTY = { name: '', email: '', subject: '', message: '', consent: false };

// Premiers contrôles dans le navigateur, avec les mêmes règles que le serveur.
function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Indiquez votre nom (2 caractères minimum).';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Adresse e-mail invalide.';
  if (!v.subject) e.subject = 'Choisissez un sujet.';
  if (v.message.trim().length < 20) e.message = `Votre message doit contenir au moins 20 caractères (${v.message.trim().length}/20).`;
  if (!v.consent) e.consent = 'Merci de cocher cette case pour continuer.';
  return e;
}

export default function Contact() {
  const { femme: t } = useTheme();
  const c = t.colors;
  const [values, setValues] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [sent, setSent] = useState(false);
  const [toast, setToast] = useState(false);
  const [sending, setSending] = useState(false);
  const [failure, setFailure] = useState('');
  const errors = validate(values);
  const show = (k) => touched[k] && errors[k];

  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: k === 'consent' ? e.target.checked : e.target.value }));
  const blur = (k) => () => setTouched((tc) => ({ ...tc, [k]: true }));

  const submit = async (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true, subject: true, message: true, consent: true });
    if (Object.keys(errors).length) return;
    setSending(true);
    setFailure('');
    try {
      await api.post('/contact', values);
      setSent(true);
      setToast(true);
    } catch (error) {
      setFailure(error.message);
    } finally {
      setSending(false);
    }
  };

  const reset = () => {
    setValues(EMPTY);
    setTouched({});
    setSent(false);
  };

  const infos = [
    { icon: MailOutlineRoundedIcon, label: 'E-mail', value: contactInfo.email },
    { icon: PhoneRoundedIcon, label: 'Téléphone', value: contactInfo.phone },
    { icon: PlaceRoundedIcon, label: 'Adresse', value: contactInfo.address },
    { icon: ScheduleRoundedIcon, label: 'Horaires', value: contactInfo.hours },
  ];

  return (
    <Box component="section" sx={{ py: { xs: 7, md: 10 } }}>
      <Container maxWidth="xl">
        <Reveal>
          <SectionTitle eyebrow="Contact" title="Une question ? Écrivez-nous" text="Une question, une suggestion, un partenariat : laissez-nous un message." />
        </Reveal>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '0.8fr 1.2fr' }, gap: { xs: 3, md: 5 }, alignItems: 'start' }}>
          <Reveal>
            <Box
              sx={{
                borderRadius: `${t.cardRadius}px`,
                bgcolor: t.number === 2 ? c.primary : t.number === 3 ? c.primaryDark : c.primary,
                color: c.onPrimary,
                p: { xs: 3, md: 4 },
                display: 'grid',
                gap: 2.5,
                boxShadow: t.shadow,
              }}
            >
              <Typography variant="h5" sx={{ fontSize: 26, letterSpacing: t.number === 2 ? '-0.03em' : 0 }}>Nos coordonnées</Typography>
              {infos.map(({ icon: Icon, label, value }) => (
                <Box key={label} sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                  <Box sx={{ width: 44, height: 44, flexShrink: 0, display: 'grid', placeItems: 'center', borderRadius: t.number === 1 ? '2px' : '50%', bgcolor: 'rgba(255,255,255,0.14)' }}>
                    <Icon fontSize="small" />
                  </Box>
                  <Box sx={{ minWidth: 0 }}>
                    <Box sx={{ fontSize: 12, opacity: 0.75, textTransform: 'uppercase', letterSpacing: '0.12em' }}>{label}</Box>
                    <Box sx={{ fontWeight: 500, wordBreak: 'break-word' }}>{value}</Box>
                  </Box>
                </Box>
              ))}
              <Box sx={{ fontSize: 13, opacity: 0.75, pt: 1, borderTop: '1px solid rgba(255,255,255,0.2)' }}>
                Coordonnées fictives fournies pour la démonstration.
              </Box>
            </Box>
          </Reveal>

          <Reveal delay={0.1}>
            <Panel padding={4}>
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div key="ok" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
                    <Box sx={{ textAlign: 'center', py: { xs: 4, md: 7 } }}>
                      <CheckCircleRoundedIcon sx={{ fontSize: 64, color: c.primary }} />
                      <Typography variant="h4" sx={{ mt: 2 }}>Merci, {values.name.split(' ')[0]} !</Typography>
                      <Typography sx={{ mt: 1.5, color: c.muted, maxWidth: 420, mx: 'auto' }}>
                        Votre message a bien été enregistré.
                      </Typography>
                      <Button sx={{ mt: 3 }} variant="outlined" onClick={reset}>Écrire un autre message</Button>
                    </Box>
                  </motion.div>
                ) : (
                  <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <Box component="form" noValidate onSubmit={submit} sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2.5 }}>
                      <TextField label="Nom complet" value={values.name} onChange={set('name')} onBlur={blur('name')} error={Boolean(show('name'))} helperText={show('name') || ' '} required autoComplete="name" />
                      <TextField label="Adresse e-mail" type="email" value={values.email} onChange={set('email')} onBlur={blur('email')} error={Boolean(show('email'))} helperText={show('email') || ' '} required autoComplete="email" />
                      <TextField select label="Sujet" value={values.subject} onChange={set('subject')} onBlur={blur('subject')} error={Boolean(show('subject'))} helperText={show('subject') || ' '} required sx={{ gridColumn: { sm: '1 / -1' } }}>
                        {SUBJECTS.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
                      </TextField>
                      <TextField
                        label="Message"
                        multiline
                        minRows={5}
                        value={values.message}
                        onChange={set('message')}
                        onBlur={blur('message')}
                        error={Boolean(show('message'))}
                        helperText={show('message') || `${values.message.length} caractère(s)`}
                        required
                        sx={{ gridColumn: { sm: '1 / -1' } }}
                      />
                      <Box sx={{ gridColumn: { sm: '1 / -1' } }}>
                        <FormControlLabel
                          control={<Checkbox checked={values.consent} onChange={set('consent')} onBlur={blur('consent')} />}
                          label="J’accepte que ces informations soient enregistrées pour traiter ma demande."
                          sx={{ '& .MuiFormControlLabel-label': { fontSize: 14, color: c.muted } }}
                        />
                        {show('consent') && <FormHelperText error>{errors.consent}</FormHelperText>}
                      </Box>
                      <Box sx={{ gridColumn: { sm: '1 / -1' } }}>
                        {failure && <Alert severity="error" sx={{ mb: 2 }}>{failure}</Alert>}
                        <Button type="submit" variant="contained" size="large" endIcon={<SendRoundedIcon />} disabled={sending}>{sending ? 'Envoi…' : 'Envoyer le message'}</Button>
                      </Box>
                    </Box>
                  </motion.div>
                )}
              </AnimatePresence>
            </Panel>
          </Reveal>
        </Box>
      </Container>
      <Snackbar open={toast} autoHideDuration={4000} onClose={() => setToast(false)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert onClose={() => setToast(false)} severity="success" variant="filled" sx={{ bgcolor: c.primary, color: c.onPrimary }}>
          Message envoyé.
        </Alert>
      </Snackbar>
    </Box>
  );
}

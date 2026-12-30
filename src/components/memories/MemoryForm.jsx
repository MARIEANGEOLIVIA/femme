import { useEffect, useState } from 'react';
import { Alert, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, TextField } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import AddPhotoAlternateRoundedIcon from '@mui/icons-material/AddPhotoAlternateRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import { api } from '../../api/client';
import { todayIso } from '../../utils/dates';
import { shrinkImage } from '../../utils/images';

const MAX_PHOTOS = 20;

// crypto.randomUUID n'existe pas en HTTP hors localhost, par exemple depuis un téléphone.
let nextKey = 0;

// Création ou modification d'un souvenir, avec ajout de photos.
// onSaved est appelé dès que le serveur a enregistré quelque chose.
export default function MemoryForm({ memory, onClose, onSaved }) {
  const { femme: t } = useTheme();
  const c = t.colors;
  // Identifiant connu après la création : un nouvel essai ne crée pas de doublon.
  const [id, setId] = useState(memory?.id);
  const [values, setValues] = useState({
    title: memory?.title ?? '',
    date: memory?.date ?? todayIso(),
    place: memory?.place ?? '',
    text: memory?.text ?? '',
  });
  const [stored, setStored] = useState(memory?.photos.length ?? 0);
  const [photos, setPhotos] = useState([]);
  const [progress, setProgress] = useState('');
  const [error, setError] = useState('');
  const room = MAX_PHOTOS - stored;

  const field = (name) => ({ value: values[name], onChange: (e) => setValues({ ...values, [name]: e.target.value }) });

  const pick = (e) => {
    const files = [...e.target.files];
    e.target.value = '';
    setError(photos.length + files.length > room ? `Un souvenir contient au maximum ${MAX_PHOTOS} photos.` : '');
    setPhotos([...photos, ...files.map((file) => ({ key: nextKey++, file }))].slice(0, room));
  };

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setProgress('Enregistrement…');
    try {
      const saved = id ? await api.patch(`/memories/${id}`, values) : await api.post('/memories', values);
      setId(saved.id);
      for (const [i, photo] of photos.entries()) {
        setProgress(`Photo ${i + 1} sur ${photos.length}…`);
        await api.upload(`/memories/${saved.id}/photos`, 'photo', await shrinkImage(photo.file));
        // Retirée de la liste dès l'envoi : un nouvel essai ne reprend que les suivantes.
        setPhotos((ps) => ps.filter((p) => p.key !== photo.key));
        setStored((n) => n + 1);
      }
      onSaved();
      onClose();
    } catch (err) {
      setError(err.message);
      setProgress('');
      onSaved();
    }
  };

  const busy = Boolean(progress);
  return (
    <Dialog open onClose={busy ? undefined : onClose} fullWidth maxWidth="sm">
      <Box component="form" onSubmit={submit} sx={{ display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        <DialogTitle>{memory ? 'Modifier le souvenir' : 'Ajouter un souvenir'}</DialogTitle>
        <DialogContent sx={{ display: 'grid', gap: 2 }}>
          {error && <Alert severity="error">{error}</Alert>}
          <TextField label="Titre" required autoFocus {...field('title')} slotProps={{ htmlInput: { maxLength: 120 } }} sx={{ mt: 1 }} />
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
            <TextField label="Date" type="date" required {...field('date')} slotProps={{ inputLabel: { shrink: true } }} />
            <TextField label="Lieu (facultatif)" {...field('place')} slotProps={{ htmlInput: { maxLength: 120 } }} />
          </Box>
          <TextField label="Racontez ce moment (facultatif)" multiline minRows={3} {...field('text')} slotProps={{ htmlInput: { maxLength: 5000 } }} />
          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(92px, 1fr))', gap: 1 }}>
            {photos.map(({ key, file }) => (
              <Preview key={key} file={file} disabled={busy} onRemove={() => setPhotos((ps) => ps.filter((p) => p.key !== key))} />
            ))}
          </Box>
          <Button component="label" variant="outlined" startIcon={<AddPhotoAlternateRoundedIcon />} disabled={busy || photos.length >= room} sx={{ justifySelf: 'start' }}>
            Choisir des photos
            <Box component="input" type="file" accept="image/*" multiple onChange={pick} aria-label="Choisir des photos" sx={{ position: 'absolute', width: 1, height: 1, opacity: 0, pointerEvents: 'none' }} />
          </Button>
          <Box sx={{ fontSize: 13, color: c.muted }}>Vos photos sont privées : vous seule pouvez les voir dans l’application.</Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={onClose} disabled={busy}>Annuler</Button>
          <Button type="submit" variant="contained" disabled={busy}>{progress || 'Enregistrer'}</Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}

function Preview({ file, disabled, onRemove }) {
  const { femme: t } = useTheme();
  const [url, setUrl] = useState(null);
  useEffect(() => {
    const reader = new FileReader();
    reader.onload = () => setUrl(reader.result);
    reader.readAsDataURL(file);
    return () => {
      reader.onload = null;
    };
  }, [file]);
  return (
    <Box sx={{ position: 'relative', aspectRatio: '1', borderRadius: '12px', overflow: 'hidden', bgcolor: t.colors.surfaceAlt }}>
      {url && <Box component="img" src={url} alt={file.name} sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
      <IconButton size="small" disabled={disabled} onClick={onRemove} aria-label={`Retirer ${file.name}`} sx={{ position: 'absolute', top: 4, right: 4, bgcolor: 'rgba(0,0,0,0.55)', color: '#fff', '&:hover': { bgcolor: 'rgba(0,0,0,0.75)' } }}>
        <CloseRoundedIcon sx={{ fontSize: 16 }} />
      </IconButton>
    </Box>
  );
}

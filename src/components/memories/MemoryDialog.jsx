import { useState } from 'react';
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, useMediaQuery } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import DeleteButton from '../widgets/DeleteButton';
import PrivateImage from '../widgets/PrivateImage';
import { fromIso } from '../../utils/dates';

const arrow = { position: 'absolute', top: '50%', transform: 'translateY(-50%)', bgcolor: 'rgba(0,0,0,0.5)', color: '#fff', '&:hover': { bgcolor: 'rgba(0,0,0,0.7)' } };

// Lecture d'un souvenir : photos en grand, texte, actions.
export default function MemoryDialog({ memory, onClose, onEdit, onDelete, onDeletePhoto }) {
  const theme = useTheme();
  const c = theme.femme.colors;
  const small = useMediaQuery(theme.breakpoints.down('sm'));
  const [selected, setSelected] = useState(0);
  const { photos } = memory;
  // Reste valide après la suppression de la dernière photo.
  const index = Math.min(selected, photos.length - 1);
  const photo = photos[index];
  const move = (step) => setSelected((index + step + photos.length) % photos.length);
  const date = fromIso(memory.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

  const onKeyDown = (e) => {
    if (photos.length < 2) return;
    if (e.key === 'ArrowLeft') move(-1);
    if (e.key === 'ArrowRight') move(1);
  };

  return (
    <Dialog open onClose={onClose} onKeyDown={onKeyDown} fullWidth maxWidth="md" fullScreen={small}>
      <DialogTitle sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
        <Box sx={{ flex: 1, minWidth: 0, overflowWrap: 'anywhere' }}>
          {memory.title}
          <Box sx={{ fontSize: 13.5, fontWeight: 400, letterSpacing: 0, color: c.muted }}>{date}{memory.place ? ` · ${memory.place}` : ''}</Box>
        </Box>
        <IconButton onClick={onClose} aria-label="Fermer"><CloseRoundedIcon /></IconButton>
      </DialogTitle>
      <DialogContent>
        {photo && (
          <Box sx={{ position: 'relative' }}>
            <PrivateImage path={`/memories/photos/${photo.id}`} alt={`${memory.title}, photo ${index + 1} sur ${photos.length}`} fit="contain" sx={{ height: { xs: '48vh', sm: '56vh' }, borderRadius: '14px' }} />
            {photos.length > 1 && (
              <>
                <IconButton onClick={() => move(-1)} aria-label="Photo précédente" sx={{ ...arrow, left: 8 }}><ChevronLeftRoundedIcon /></IconButton>
                <IconButton onClick={() => move(1)} aria-label="Photo suivante" sx={{ ...arrow, right: 8 }}><ChevronRightRoundedIcon /></IconButton>
              </>
            )}
          </Box>
        )}
        {photo && (
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 0.5, fontSize: 13, color: c.muted }}>
            Photo {index + 1} sur {photos.length}
            <DeleteButton name={`photo ${index + 1}`} confirm="Supprimer définitivement cette photo ?" onDelete={() => onDeletePhoto(photo.id)} />
          </Box>
        )}
        {memory.text && <Box sx={{ mt: 1.5, fontSize: 16, lineHeight: 1.7, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{memory.text}</Box>}
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button
          color="error"
          onClick={() => {
            if (window.confirm(`Supprimer « ${memory.title} » et toutes ses photos ?`)) onDelete();
          }}
        >
          Supprimer
        </Button>
        <Button variant="contained" onClick={onEdit}>Modifier ou ajouter des photos</Button>
      </DialogActions>
    </Dialog>
  );
}

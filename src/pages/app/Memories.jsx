import { useState } from 'react';
import { Box, Button, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import PhotoCameraRoundedIcon from '@mui/icons-material/PhotoCameraRounded';
import PhotoLibraryRoundedIcon from '@mui/icons-material/PhotoLibraryRounded';
import { PageTitle } from '../../components/widgets/Panel';
import Pending from '../../components/widgets/Pending';
import PrivateImage from '../../components/widgets/PrivateImage';
import MemoryDialog from '../../components/memories/MemoryDialog';
import MemoryForm from '../../components/memories/MemoryForm';
import { api } from '../../api/client';
import { useFeedback } from '../../api/feedback';
import useResource from '../../api/useResource';
import { fromIso } from '../../utils/dates';

function MemoryCard({ memory, onOpen }) {
  const { femme: t } = useTheme();
  const c = t.colors;
  const cover = memory.photos[0];
  return (
    <Box
      component="button"
      type="button"
      onClick={onOpen}
      sx={{
        all: 'unset',
        boxSizing: 'border-box',
        cursor: 'pointer',
        minWidth: 0,
        overflow: 'hidden',
        bgcolor: c.surface,
        border: `1px solid ${c.border}`,
        borderRadius: `${t.cardRadius}px`,
        transition: 'transform .2s',
        '&:hover': { transform: 'translateY(-3px)' },
        '&:focus-visible': { outline: `2px solid ${c.primary}`, outlineOffset: 2 },
      }}
    >
      <Box sx={{ position: 'relative', aspectRatio: '4 / 3' }}>
        {cover ? (
          <PrivateImage path={`/memories/photos/${cover.id}`} alt="" sx={{ position: 'absolute', inset: 0 }} />
        ) : (
          <Box sx={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', bgcolor: c.surfaceAlt, color: c.primary }}>
            <PhotoCameraRoundedIcon sx={{ fontSize: 40, opacity: 0.5 }} />
          </Box>
        )}
        {memory.photos.length > 1 && (
          <Box sx={{ position: 'absolute', top: 10, right: 10, display: 'flex', alignItems: 'center', gap: 0.5, px: 1, py: 0.25, borderRadius: 99, fontSize: 12.5, fontWeight: 600, bgcolor: 'rgba(0,0,0,0.6)', color: '#fff' }}>
            <PhotoLibraryRoundedIcon sx={{ fontSize: 14 }} /> {memory.photos.length}
          </Box>
        )}
      </Box>
      <Box sx={{ p: 2 }}>
        <Box sx={{ fontWeight: 600, fontSize: 16, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{memory.title}</Box>
        <Box sx={{ fontSize: 13, color: c.muted, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {fromIso(memory.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}
          {memory.place ? ` · ${memory.place}` : ''}
        </Box>
      </Box>
    </Box>
  );
}

// Espace photos et souvenirs, du plus récent au plus ancien, regroupés par année.
export default function Memories() {
  const { femme: t } = useTheme();
  const attempt = useFeedback();
  const { data: memories, error, reload, update } = useResource('/memories');
  const [openId, setOpenId] = useState(null);
  // null : fermé ; {} : nouveau souvenir ; { memory } : modification.
  const [form, setForm] = useState(null);

  if (!memories) return <Pending error={error} reload={reload} />;

  const opened = memories.find((m) => m.id === openId);
  const years = [...new Set(memories.map((m) => m.date.slice(0, 4)))];

  const remove = (id) => {
    setOpenId(null);
    update((ms) => ms.filter((m) => m.id !== id));
    attempt(() => api.delete(`/memories/${id}`), reload);
  };
  const removePhoto = (photoId) => {
    update((ms) => ms.map((m) => ({ ...m, photos: m.photos.filter((p) => p.id !== photoId) })));
    attempt(() => api.delete(`/memories/photos/${photoId}`), reload);
  };

  return (
    <>
      <PageTitle
        title="Souvenirs"
        text="Vos photos et les moments à garder."
        action={<Button variant="contained" startIcon={<AddRoundedIcon />} onClick={() => setForm({})}>Ajouter un souvenir</Button>}
      />
      {!memories.length && (
        <Box sx={{ textAlign: 'center', py: 8, color: t.colors.muted }}>
          <PhotoLibraryRoundedIcon sx={{ fontSize: 48, color: t.colors.primary }} />
          <Box sx={{ mt: 1 }}>Aucun souvenir pour l’instant. Ajoutez votre première photo.</Box>
        </Box>
      )}
      {years.map((year) => (
        <Box key={year} component="section" sx={{ mb: 4 }}>
          <Typography variant="h5" component="h2" sx={{ mb: 1.5 }}>{year}</Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', xl: 'repeat(3, 1fr)' }, gap: 2 }}>
            {memories.filter((m) => m.date.startsWith(year)).map((m) => (
              <MemoryCard key={m.id} memory={m} onOpen={() => setOpenId(m.id)} />
            ))}
          </Box>
        </Box>
      ))}
      {opened && !form && (
        <MemoryDialog
          key={opened.id}
          memory={opened}
          onClose={() => setOpenId(null)}
          onEdit={() => setForm({ memory: opened })}
          onDelete={() => remove(opened.id)}
          onDeletePhoto={removePhoto}
        />
      )}
      {form && <MemoryForm memory={form.memory} onClose={() => setForm(null)} onSaved={reload} />}
    </>
  );
}

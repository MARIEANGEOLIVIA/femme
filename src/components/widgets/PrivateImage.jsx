import { useEffect, useRef, useState } from 'react';
import { Box } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import BrokenImageRoundedIcon from '@mui/icons-material/BrokenImageRounded';
import { api } from '../../api/client';

// Image protégée : une balise <img> ne peut pas envoyer le jeton d'accès,
// on télécharge donc le fichier avec l'API. Le chargement attend que l'image approche de l'écran.
export default function PrivateImage({ path, alt, fit = 'cover', sx }) {
  const { femme: t } = useTheme();
  const box = useRef(null);
  const [visible, setVisible] = useState(false);
  const [image, setImage] = useState({ path: null, url: null, failed: false });

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setVisible(true), { rootMargin: '200px' });
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return undefined;
    let active = true;
    let url = null;
    api.blob(path).then(
      (blob) => {
        if (!active) return;
        url = URL.createObjectURL(blob);
        setImage({ path, url, failed: false });
      },
      () => active && setImage({ path, url: null, failed: true }),
    );
    return () => {
      active = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [path, visible]);

  const current = image.path === path ? image : null;
  return (
    <Box ref={box} sx={{ display: 'grid', placeItems: 'center', overflow: 'hidden', bgcolor: t.colors.surfaceAlt, color: t.colors.muted, ...sx }}>
      {current?.url && <Box component="img" src={current.url} alt={alt} sx={{ width: '100%', height: '100%', minHeight: 0, objectFit: fit, display: 'block' }} />}
      {current?.failed && <BrokenImageRoundedIcon titleAccess="Photo indisponible" />}
    </Box>
  );
}

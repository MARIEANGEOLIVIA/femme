import { IconButton, Tooltip } from '@mui/material';
import { AnimatePresence, motion } from 'framer-motion';
import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded';
import LightModeRoundedIcon from '@mui/icons-material/LightModeRounded';
import { useColorMode } from '../themes/colorMode';

// Bouton de bascule mode clair / mode sombre.
export default function ThemeToggle({ sx }) {
  const { mode, toggle } = useColorMode();
  const dark = mode === 'dark';
  const label = dark ? 'Passer en mode clair' : 'Passer en mode sombre';
  return (
    <Tooltip title={label}>
      <IconButton onClick={toggle} aria-label={label} aria-pressed={dark} sx={{ overflow: 'hidden', ...sx }}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={mode}
            initial={{ y: -14, opacity: 0, rotate: -60 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            exit={{ y: 14, opacity: 0, rotate: 60 }}
            transition={{ duration: 0.2 }}
            style={{ display: 'flex' }}
          >
            {dark ? <LightModeRoundedIcon fontSize="small" /> : <DarkModeRoundedIcon fontSize="small" />}
          </motion.span>
        </AnimatePresence>
      </IconButton>
    </Tooltip>
  );
}

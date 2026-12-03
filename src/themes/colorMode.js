import { createContext, useContext } from 'react';

// Mode clair / sombre partagé dans toute l'application.
export const ColorModeContext = createContext({ mode: 'light', toggle: () => {} });

export const useColorMode = () => useContext(ColorModeContext);

const STORAGE_KEY = 'femme-color-mode';

// Mode initial : choix mémorisé, sinon préférence du système.
export function initialMode() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    /* stockage indisponible : on retombe sur la préférence système */
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function saveMode(mode) {
  try {
    localStorage.setItem(STORAGE_KEY, mode);
  } catch {
    /* stockage indisponible : le choix ne sera pas mémorisé */
  }
}

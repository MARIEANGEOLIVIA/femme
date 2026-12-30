// Indique qu'une session a été ouverte sur ce navigateur. Aucun jeton n'est stocké ici :
// ce repère évite seulement d'afficher le site vitrine pendant la reconnexion.
const KEY = 'femme-session';

export const hasSessionHint = () => {
  try {
    return localStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
};

export const saveSessionHint = (open) => {
  try {
    if (open) localStorage.setItem(KEY, '1');
    else localStorage.removeItem(KEY);
  } catch {
    // Stockage indisponible (navigation privée) : sans conséquence.
  }
};

import { createContext, useContext } from 'react';

export const FeedbackContext = createContext(null);

// attempt(action, onError) exécute un appel API et affiche l'erreur éventuelle.
// Renvoie true si l'action a réussi.
export const useFeedback = () => useContext(FeedbackContext);

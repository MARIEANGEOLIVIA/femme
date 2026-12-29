import { useCallback, useEffect, useState } from 'react';
import { api } from './client';

// Charge une ressource de l'API. Elle est relue si `path` ou `refreshKey` change ;
// les données précédentes restent affichées pendant ce temps.
export default function useResource(path, refreshKey) {
  const [state, setState] = useState({ data: null, error: null });
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let active = true;
    api.get(path).then(
      (data) => active && setState({ data, error: null }),
      (error) => active && setState((s) => ({ ...s, error })),
    );
    return () => {
      active = false;
    };
  }, [path, refreshKey, version]);

  const reload = useCallback(() => setVersion((v) => v + 1), []);
  // Modifie les données affichées sans attendre le serveur.
  const update = useCallback((change) => setState((s) => ({ ...s, data: change(s.data) })), []);

  return { ...state, reload, update };
}

import { useCallback, useEffect, useMemo, useState } from 'react';
import { api, refreshSession, setAccessToken, setSessionExpiredHandler } from '../api/client';
import { AuthContext } from './context';
import { saveSessionHint } from './sessionHint';

const SIGNED_OUT = { status: 'out', user: null };

// Garde l'utilisatrice connectée et restaure sa session au chargement de la page.
export default function AuthProvider({ children }) {
  const [state, setState] = useState({ status: 'loading', user: null });

  const restore = useCallback(
    () =>
      refreshSession().then(
        (user) => setState({ status: 'in', user }),
        (error) => setState(error.status === 401 ? SIGNED_OUT : { status: 'error', user: null }),
      ),
    [],
  );

  useEffect(() => {
    setSessionExpiredHandler(() => {
      setAccessToken(null);
      setState(SIGNED_OUT);
    });
    restore();
  }, [restore]);

  useEffect(() => {
    if (state.status === 'in') saveSessionHint(true);
    if (state.status === 'out') saveSessionHint(false);
  }, [state.status]);

  const value = useMemo(() => {
    const open = async (path, body) => {
      const session = await api.post(path, body);
      setAccessToken(session.accessToken);
      setState({ status: 'in', user: session.user });
      return session.user;
    };
    return {
      ...state,
      login: (body) => open('/auth/login', body),
      signup: (body) => open('/auth/signup', body),
      logout: async () => {
        await api.post('/auth/logout');
        setAccessToken(null);
        setState(SIGNED_OUT);
      },
      retry: () => {
        setState({ status: 'loading', user: null });
        return restore();
      },
      setUser: (user) => setState((s) => ({ ...s, user })),
    };
  }, [state, restore]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

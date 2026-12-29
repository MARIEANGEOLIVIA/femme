// Client HTTP de l'API FEMME+.
// En développement, Vite relaie /api vers le back-end (voir vite.config.js).
const BASE = import.meta.env.VITE_API_URL ?? '/api';

// Gardé en mémoire seulement : le cookie de session httpOnly permet d'en obtenir un autre.
let accessToken = null;
let refreshing = null;
let onSessionExpired = () => {};

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

export const setAccessToken = (token) => {
  accessToken = token;
};

export const setSessionExpiredHandler = (handler) => {
  onSessionExpired = handler;
};

async function send(method, path, body) {
  let response;
  try {
    response = await fetch(BASE + path, {
      method,
      credentials: 'include',
      headers: {
        ...(body !== undefined && { 'Content-Type': 'application/json' }),
        ...(accessToken && { Authorization: `Bearer ${accessToken}` }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError('Serveur injoignable. Vérifiez votre connexion puis réessayez.', 0);
  }
  if (response.status === 204) return null;

  const data = await response.json().catch(() => null);
  if (response.ok) return data;
  if (response.status === 429) throw new ApiError('Trop de tentatives. Patientez une minute.', 429);
  // Sans réponse JSON, l'erreur vient du relais : le back-end est arrêté.
  if (response.status >= 500 || !data) throw new ApiError('Le serveur ne répond pas correctement. Réessayez plus tard.', response.status);
  // Les erreurs de validation arrivent sous forme de liste.
  throw new ApiError([data.message].flat()[0], response.status);
}

/** Ouvre un nouveau jeton d'accès. Les appels simultanés partagent la même requête. */
export function refreshSession() {
  refreshing ??= send('POST', '/auth/refresh')
    .then((session) => {
      accessToken = session.accessToken;
      return session.user;
    })
    .finally(() => {
      refreshing = null;
    });
  return refreshing;
}

async function request(method, path, body) {
  try {
    return await send(method, path, body);
  } catch (error) {
    if (error.status !== 401 || path.startsWith('/auth/')) throw error;
  }
  // Jeton expiré : on le renouvelle puis on rejoue la requête une fois.
  try {
    await refreshSession();
  } catch (error) {
    if (error.status === 401) onSessionExpired();
    throw error;
  }
  return send(method, path, body);
}

export const api = {
  get: (path) => request('GET', path),
  post: (path, body) => request('POST', path, body),
  patch: (path, body) => request('PATCH', path, body),
  put: (path, body) => request('PUT', path, body),
  delete: (path) => request('DELETE', path),
};

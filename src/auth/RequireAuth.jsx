import { Navigate, Outlet, useLocation } from 'react-router-dom';
import Pending from '../components/widgets/Pending';
import { useAuth } from './context';

// Réserve les pages enfants aux utilisatrices connectées.
export default function RequireAuth() {
  const { status, retry } = useAuth();
  const { pathname } = useLocation();
  if (status === 'in') return <Outlet />;
  if (status === 'out') return <Navigate to="/connexion" state={{ from: pathname }} replace />;
  const error = status === 'error' ? new Error('Serveur injoignable. Réessayez dans un instant.') : null;
  return <Pending error={error} reload={retry} />;
}

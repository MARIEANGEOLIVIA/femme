import { Navigate, Outlet, useLocation } from 'react-router-dom';
import Pending from '../components/widgets/Pending';
import { useAuth } from './context';
import { hasSessionHint } from './sessionHint';

// Site vitrine, connexion et inscription : une utilisatrice connectée va directement
// dans l'application, sur la page qu'elle avait demandée le cas échéant.
export default function GuestOnly() {
  const { status } = useAuth();
  const from = useLocation().state?.from ?? '/app';
  if (status === 'in') return <Navigate to={from} replace />;
  if (status === 'loading' && hasSessionHint()) return <Pending />;
  return <Outlet />;
}

import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import ThemeShell from './layouts/ThemeShell';
import SiteLayout from './layouts/SiteLayout';
import AuthLayout from './layouts/AuthLayout';
import AppLayout from './layouts/AppLayout';
import AuthProvider from './auth/AuthProvider';
import GuestOnly from './auth/GuestOnly';
import RequireAuth from './auth/RequireAuth';

// Chargement des pages à la demande pour alléger le premier affichage.
const Home = lazy(() => import('./pages/Home'));
const Features = lazy(() => import('./pages/Features'));
const Contact = lazy(() => import('./pages/Contact'));
const Dashboard = lazy(() => import('./pages/app/Dashboard'));
const Tasks = lazy(() => import('./pages/app/Tasks'));
const Calendar = lazy(() => import('./pages/app/Calendar'));
const Budget = lazy(() => import('./pages/app/Budget'));
const Goals = lazy(() => import('./pages/app/Goals'));
const Habits = lazy(() => import('./pages/app/Habits'));
const Wellbeing = lazy(() => import('./pages/app/Wellbeing'));
const Bible = lazy(() => import('./pages/app/Bible'));
const Memories = lazy(() => import('./pages/app/Memories'));
const Notifications = lazy(() => import('./pages/app/Notifications'));
const Profile = lazy(() => import('./pages/app/Profile'));
const Settings = lazy(() => import('./pages/app/Settings'));
const Login = lazy(() => import('./pages/auth/Login'));
const Signup = lazy(() => import('./pages/auth/Signup'));

const page = (Component) => (
  <Suspense fallback={<div style={{ minHeight: '60vh' }} />}>
    <Component />
  </Suspense>
);

// Site FEMME+ (thème Rose intense, Fuchsia & Blanc).
export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route element={<ThemeShell />}>
            <Route element={<GuestOnly />}>
              <Route path="/" element={<SiteLayout />}>
                <Route index element={page(Home)} />
                <Route path="fonctionnalites" element={page(Features)} />
                <Route path="contact" element={page(Contact)} />
              </Route>
              <Route element={<AuthLayout />}>
                <Route path="connexion" element={page(Login)} />
                <Route path="inscription" element={page(Signup)} />
              </Route>
            </Route>
            <Route element={<RequireAuth />}>
              <Route path="app" element={<AppLayout />}>
                <Route index element={page(Dashboard)} />
                <Route path="taches" element={page(Tasks)} />
                <Route path="calendrier" element={page(Calendar)} />
                <Route path="budget" element={page(Budget)} />
                <Route path="objectifs" element={page(Goals)} />
                <Route path="habitudes" element={page(Habits)} />
                <Route path="bien-etre" element={page(Wellbeing)} />
                <Route path="bible" element={page(Bible)} />
                <Route path="souvenirs" element={page(Memories)} />
                <Route path="notifications" element={page(Notifications)} />
                <Route path="profil" element={page(Profile)} />
                <Route path="parametres" element={page(Settings)} />
                <Route path="contact" element={page(Contact)} />
              </Route>
            </Route>
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

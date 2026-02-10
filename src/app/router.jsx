import { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { Layout } from '../components/Layout';
import ProtectedRoute from '../components/ProtectedRoute';

const Home = lazy(() => import('../pages/Home'));
const Register = lazy(() => import('../pages/Register'));
const Assistance = lazy(() => import('../pages/Assistance'));
const Legal = lazy(() => import('../pages/Legal'));
const Admin = lazy(() => import('../pages/Admin'));
const Adminv1 = lazy(() => import('../pages/Adminv1'));
const Login = lazy(() => import('../pages/Login'));
const Signup = lazy(() => import('../pages/Signup'));
const Verified = lazy(() => import('../pages/Verified'));
const Forbidden = lazy(() => import('../pages/Forbidden'));
const BestMunDelhi = lazy(() => import('../pages/BestMunDelhi'));
const Committees = lazy(() => import('../pages/Committees'));
const NotFound = lazy(() => import('../pages/NotFound'));

const withShell = (node) => <Layout><Suspense fallback={<div className='container'>Loading...</div>}>{node}</Suspense></Layout>;

export const router = createBrowserRouter([
  { path: '/', element: withShell(<Home />) },
  { path: '/register', element: withShell(<Register />) },
  { path: '/assistance', element: withShell(<Assistance />) },
  { path: '/legal', element: withShell(<Legal />) },
  { path: '/admin', element: withShell(<ProtectedRoute><Admin /></ProtectedRoute>) },
  { path: '/adminv1', element: withShell(<Adminv1 />) },
  { path: '/login', element: withShell(<Login />) },
  { path: '/signup', element: withShell(<Signup />) },
  { path: '/verified', element: withShell(<Verified />) },
  { path: '/403', element: withShell(<Forbidden />) },
  { path: '/best-mun-delhi-faridabad', element: withShell(<BestMunDelhi />) },
  { path: '/committees', element: withShell(<Committees />) },
  { path: '*', element: withShell(<NotFound />) },
]);

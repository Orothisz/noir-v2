import { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { Layout } from '../components/Layout';

const Home = lazy(() => import('../pages/Home'));
const Register = lazy(() => import('../pages/Register'));
const Assistance = lazy(() => import('../pages/Assistance'));
const Legal = lazy(() => import('../pages/Legal'));
const Admin = lazy(() => import('../pages/Admin'));

const withShell = (node) => <Layout><Suspense fallback={<div className='container'>Loading...</div>}>{node}</Suspense></Layout>;

export const router = createBrowserRouter([
  { path: '/', element: withShell(<Home />) },
  { path: '/register', element: withShell(<Register />) },
  { path: '/assistance', element: withShell(<Assistance />) },
  { path: '/legal', element: withShell(<Legal />) },
  { path: '/admin', element: withShell(<Admin />) },
]);

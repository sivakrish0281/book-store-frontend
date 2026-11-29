
import { createBrowserRouter, Navigate } from 'react-router';

import Login from './pages/Login';
import Home from './pages/Home';
import Register from './pages/Register';
import MainLayout from './layouts/MainLayout';
import ProtectedRoute from './auth/ProtectedRoute';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/login" replace />,
  },
  {
    path:"login",
    element: <Login />
  },
  {
    path: "signin",
    element:<Register />
  },
  {
    element: <ProtectedRoute />,
    children:[{
      element: <MainLayout />,
      children: [
        {
          path: "home",
          element: <Home />
        }
      ]
    }]
  }
]);

export default router;

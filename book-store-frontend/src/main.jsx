import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AuthProvider from './auth/AuthProvider.jsx'
import { RouterProvider } from 'react-router'
import router from './Router.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
      
    </AuthProvider>
  </StrictMode>
)

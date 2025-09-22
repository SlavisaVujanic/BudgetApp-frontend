import { AuthProvider } from './context/AuthContext.jsx'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import React from 'react'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
)

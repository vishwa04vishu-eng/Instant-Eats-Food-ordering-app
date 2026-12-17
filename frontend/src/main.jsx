// This is the very first file React runs. It mounts <App /> into the
// <div id="root"> from index.html, and wraps it with BrowserRouter (for
// page navigation) and AuthProvider (so every component can know who's
// logged in without passing props down manually).
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
)

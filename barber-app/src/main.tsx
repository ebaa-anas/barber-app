import React from 'react'
import ReactDOM from 'react-dom/client'
// 1. Point to the correct folder for your App component
import App from './app/app' 
// 2. Import the CSS files that actually exist in your project
import './App.css'
import './styles/theme.css' 

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
import React from 'react'
import ReactDOM from 'react-dom/client'
import { CssBaseline, ThemeProvider } from '@mui/material'
import { theme } from './app/theme'
import Routes from './app/routes'
import './styles/globals.css'
import { Log } from '@affordmed/logging' // our package

Log('frontend', 'info', 'config', 'App boot')

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Routes />
    </ThemeProvider>
  </React.StrictMode>
)

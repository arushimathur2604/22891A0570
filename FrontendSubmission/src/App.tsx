import { Outlet, Link, useLocation } from 'react-router-dom'
import { AppBar, Toolbar, Typography, Button, Container } from '@mui/material'

export default function App() {
  const loc = useLocation()

  return (
    <>
      <AppBar position="sticky" color="primary">
        <Toolbar sx={{ gap: 2 }}>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            URL Shortener
          </Typography>
          <Button
            component={Link}
            to="/"
            variant={loc.pathname === '/' ? 'contained' : 'outlined'}
            color="secondary"
          >
            Shorten
          </Button>
          <Button
            component={Link}
            to="/stats"
            variant={loc.pathname.startsWith('/stats') ? 'contained' : 'outlined'}
            color="secondary"
          >
            Stats
          </Button>
        </Toolbar>
      </AppBar>

      <Container sx={{ py: 3 }}>
        <Outlet />
      </Container>
    </>
  )
}

import { createTheme } from '@mui/material/styles'
export const theme = createTheme({
    palette: {
        mode: 'light',
        primary: { main: '#800000' },  // maroon
        secondary: { main: '#FFB300' } // amber
    },
    shape: { borderRadius: 12 }
})

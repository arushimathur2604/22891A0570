import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { resolveShortcode, recordClick } from '../services/shortener'
import { Alert, Button, Stack, Typography } from '@mui/material'

export default function Redirector() {
    const { shortcode = '' } = useParams()
    const [status, setStatus] = useState<'loading' | 'ok' | 'fail'>('loading')

    useEffect(() => {
        const link = resolveShortcode(shortcode)
        if (!link) { setStatus('fail'); return }
        recordClick(shortcode)
        window.location.replace(link.originalUrl)
        setStatus('ok')
    }, [shortcode])

    if (status === 'loading') return <Typography>Redirecting…</Typography>
    if (status === 'fail') return (
        <Stack spacing={2}>
            <Alert severity="warning">Link not found or expired.</Alert>
            <Stack direction="row" spacing={2}>
                <Button component={Link} to="/" variant="contained">Go Home</Button>
                <Button component={Link} to="/stats" variant="outlined">View Stats</Button>
            </Stack>
        </Stack>
    )
    return null
}

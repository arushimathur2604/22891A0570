import { useState } from 'react'
import { Box, Button, Paper, Stack, TextField, Typography, Snackbar, Alert } from '@mui/material'
import { createShortLinks, listShortLinks } from '../services/shortener'
import ShortLinkCard from '../components/ShortLinkCard'

type Row = { url: string; minutes?: number; shortcode?: string }

export default function ShortenerPage() {
    const [rows, setRows] = useState<Row[]>([{ url: '' }])
    const [snack, setSnack] = useState<{ open: boolean; msg: string; sev: 'success' | 'error' | 'warning' | 'info' }>({ open: false, msg: '', sev: 'info' })
    const [result, setResult] = useState(listShortLinks())

    const addRow = () => setRows(r => (r.length >= 5 ? r : [...r, { url: '' }]))
    const update = (i: number, patch: Partial<Row>) => setRows(r => r.map((row, idx) => idx === i ? { ...row, ...patch } : row))
    const remove = (i: number) => setRows(r => r.length === 1 ? r : r.filter((_, idx) => idx !== i))

    const submit = () => {
        const payload = rows.map(r => ({ url: r.url.trim(), minutes: r.minutes, shortcode: (r.shortcode || '').trim() }))
        const res = createShortLinks(payload)
        if (res.ok) {
            setSnack({ open: true, msg: `Created ${res.data?.length || 0} links`, sev: 'success' })
            setResult(listShortLinks())
        } else {
            setSnack({ open: true, msg: (res.errors || ['Validation failed']).join(' | '), sev: 'warning' })
        }
    }

    return (
        <Stack spacing={2}>
            <Typography variant="h5">Shorten up to 5 URLs</Typography>

            <Stack spacing={1}>
                {rows.map((r, i) => (
                    <Paper key={i} sx={{ p: 2 }}>
                        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
                            <TextField label="Long URL" fullWidth value={r.url} onChange={e => update(i, { url: e.target.value })} />
                            <TextField label="Validity (min)" type="number" value={r.minutes ?? ''} onChange={e => update(i, { minutes: e.target.value ? Number(e.target.value) : undefined })} />
                            <TextField label="Custom Shortcode (optional)" value={r.shortcode ?? ''} onChange={e => update(i, { shortcode: e.target.value })} />
                            <Button variant="outlined" color="secondary" onClick={() => remove(i)}>Remove</Button>
                        </Stack>
                    </Paper>
                ))}
                <Stack direction="row" spacing={2}>
                    <Button disabled={rows.length >= 5} onClick={addRow} variant="outlined">Add Row</Button>
                    <Button onClick={submit} variant="contained" color="primary">Shorten</Button>
                </Stack>
            </Stack>

            <Typography variant="h6" sx={{ mt: 3 }}>Your Links</Typography>
            <Stack spacing={2}>
                {result.map(link => <ShortLinkCard key={link.id} link={link} />)}
            </Stack>

            <Snackbar open={snack.open} autoHideDuration={4000} onClose={() => setSnack(s => ({ ...s, open: false }))}>
                <Alert severity={snack.sev} variant="filled">{snack.msg}</Alert>
            </Snackbar>
        </Stack>
    )
}

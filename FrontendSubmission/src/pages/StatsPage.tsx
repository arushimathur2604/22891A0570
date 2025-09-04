import { listShortLinks } from '../services/shortener'
import { useEffect, useState } from 'react'
import { Typography, Stack, Divider } from '@mui/material'
import ShortLinkCard from '../components/ShortLinkCard'

export default function StatsPage() {
    const [all, setAll] = useState(listShortLinks())
    useEffect(() => { setAll(listShortLinks()) }, [])
    return (
        <Stack spacing={2}>
            <Typography variant="h5">Statistics</Typography>
            <Divider />
            {all.map(l => <ShortLinkCard key={l.id} link={l} />)}
        </Stack>
    )
}

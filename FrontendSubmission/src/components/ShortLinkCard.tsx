import { Card, CardContent, Stack, Typography, Chip, IconButton, Tooltip } from '@mui/material'
import ContentCopyIcon from '@mui/icons-material/ContentCopy'
import dayjs from 'dayjs'
import type { ShortLink } from '../services/shortener'

export default function ShortLinkCard({ link }: { link: ShortLink }) {
    const shortUrl = `${location.origin}/${link.shortcode}`
    const active = Date.now() <= link.expiresAt
    return (
        <Card>
            <CardContent>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Stack spacing={0.5}>
                        <Stack direction="row" spacing={1} alignItems="center">
                            <Typography variant="h6" color="primary">{shortUrl}</Typography>
                            <Tooltip title="Copy">
                                <IconButton onClick={() => navigator.clipboard.writeText(shortUrl)}><ContentCopyIcon /></IconButton>
                            </Tooltip>
                        </Stack>
                        <Typography variant="body2" color="text.secondary">{link.originalUrl}</Typography>
                    </Stack>
                    <Stack direction="row" spacing={1}>
                        <Chip label={`Created ${dayjs(link.createdAt).format('YYYY-MM-DD HH:mm')}`} />
                        <Chip label={`Expires ${dayjs(link.expiresAt).format('YYYY-MM-DD HH:mm')}`} color={active ? 'success' : 'default'} />
                        <Chip label={`${link.clicks.length} clicks`} color="secondary" />
                    </Stack>
                </Stack>
            </CardContent>
        </Card>
    )
}

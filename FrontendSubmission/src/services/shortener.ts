import { loadAll, saveAll } from './persistence'
import { isValidUrl, isValidMinutes, isValidShortcode } from './validation'
import { Log } from './loggingClient'

export type ClickEntry = { ts: number; source?: string; geo?: string }
export type ShortLink = {
    id: string
    originalUrl: string
    shortcode: string
    createdAt: number
    expiresAt: number
    clicks: ClickEntry[]
}

function genCode(len = 6) {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
    let s = ''; for (let i = 0; i < len; i++) s += chars[Math.floor(Math.random() * chars.length)]
    return s
}

export function listShortLinks(): ShortLink[] {
    return loadAll().sort((a, b) => b.createdAt - a.createdAt)
}

export function createShortLinks(rows: Array<{ url: string; minutes?: number; shortcode?: string }>): { ok: boolean; data?: ShortLink[]; errors?: string[] } {
    const errors: string[] = []
    const existing = listShortLinks()
    const codes = new Set(existing.map(x => x.shortcode))

    const out: ShortLink[] = []
    for (let i = 0; i < rows.length; i++) {
        const r = rows[i]
        if (!isValidUrl(r.url)) { errors.push(`Row ${i + 1}: invalid URL`); continue }
        const mins = r.minutes && isValidMinutes(r.minutes) ? Number(r.minutes) : 30
        let code = (r.shortcode || '').trim()
        if (code) {
            if (!isValidShortcode(code)) { errors.push(`Row ${i + 1}: invalid shortcode`); continue }
            if (codes.has(code)) { errors.push(`Row ${i + 1}: shortcode already exists`); continue }
        } else {
            do { code = genCode(7) } while (codes.has(code))
        }
        codes.add(code)
        const now = Date.now()
        out.push({
            id: crypto.randomUUID(),
            originalUrl: r.url,
            shortcode: code,
            createdAt: now,
            expiresAt: now + mins * 60 * 1000,
            clicks: []
        })
    }

    if (out.length) {
        saveAll([...existing, ...out])
        Log('frontend', 'info', 'api', `Created ${out.length} short links`)
    }
    if (errors.length) Log('frontend', 'warn', 'page', `Validation: ${errors.join('; ')}`)
    return { ok: errors.length === 0, data: out, errors: errors.length ? errors : undefined }
}

export function resolveShortcode(code: string): ShortLink | undefined {
    const all = listShortLinks()
    const found = all.find(x => x.shortcode === code)
    if (!found) { Log('frontend', 'warn', 'middleware', `Shortcode ${code} not found`); return undefined }
    if (Date.now() > found.expiresAt) { Log('frontend', 'warn', 'middleware', `Shortcode ${code} expired`); return undefined }
    return found
}

export function recordClick(code: string, source?: string, geo?: string) {
    const all = listShortLinks()
    const idx = all.findIndex(x => x.shortcode === code)
    if (idx === -1) return
    all[idx].clicks.push({ ts: Date.now(), source: source || document.referrer || 'direct', geo: geo || 'unknown' })
    saveAll(all)
    Log('frontend', 'info', 'middleware', `Click recorded for /${code}`)
}

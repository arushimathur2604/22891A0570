import type { ShortLink } from './shortener'
const KEY = 'aff_shortlinks'
export function loadAll(): ShortLink[] {
    const raw = localStorage.getItem(KEY)
    if (!raw) return []
    try { return JSON.parse(raw) } catch { return [] }
}
export function saveAll(arr: ShortLink[]) {
    localStorage.setItem(KEY, JSON.stringify(arr))
}

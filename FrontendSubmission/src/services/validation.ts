export function isValidUrl(s: string) {
    try { const u = new URL(s); return ['http:', 'https:'].includes(u.protocol) } catch { return false }
}
export function isValidMinutes(n: any) {
    const v = Number(n)
    return Number.isInteger(v) && v >= 1
}
export const shortcodeRegex = /^[A-Za-z0-9_-]{3,20}$/
export function isValidShortcode(s: string) { return shortcodeRegex.test(s) }

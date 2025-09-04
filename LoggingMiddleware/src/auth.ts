import axios from 'axios'

const BASE = 'http://20.244.56.144/evaluation-service'

let token: string | null = null
let exp = 0

export async function getAccessToken(config: {
    email: string
    name: string
    rollNo: string
    accessCode: string
    clientID: string
    clientSecret: string
}): Promise<string> {
    const now = Math.floor(Date.now() / 1000)
    if (token && now < exp - 30) return token

    const { data } = await axios.post(`${BASE}/auth`, config, {
        headers: { 'Content-Type': 'application/json' }
    })

    token = data.access_token
    exp = Number(data.expires_in || 0) // already a timestamp
    return token!
}

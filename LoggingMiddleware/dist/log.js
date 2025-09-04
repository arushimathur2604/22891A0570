import axios from 'axios';
import { getAccessToken } from './auth';
const BASE = 'http://20.244.56.144/evaluation-service';
export async function Log(stack, level, pkg, message) {
    try {
        const t = await getAccessToken();
        const { data } = await axios.post(`${BASE}/logs`, { stack, level, package: pkg, message }, { headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${t}` } });
        return { ok: true, logID: data.logID };
    }
    catch (e) {
        return { ok: false, error: e?.response?.data ?? e?.message ?? 'log_failed' };
    }
}
//# sourceMappingURL=log.js.map
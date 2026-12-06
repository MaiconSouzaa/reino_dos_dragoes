import AsyncStorage from '@react-native-async-storage/async-storage';
import { FIREBASE } from './online-config';
import { Game, score } from './game';

// Ranking mundial pelo Firebase (login anônimo + Firestore), via REST, sem biblioteca.
// Qualquer falha de rede é ignorada: o jogo nunca depende do online.
export type Row = { code: string; name: string; score: number; lvl: number; dragons: number; me?: boolean };

export const enabled = () => !!FIREBASE.apiKey && !!FIREBASE.projectId;
const STORE = 'rd_online_auth';
const DOCS = () => `https://firestore.googleapis.com/v1/projects/${FIREBASE.projectId}/databases/(default)/documents`;

let cache: { uid: string; token: string; exp: number } | null = null;

async function post(url: string, body: any, token?: string) {
  const r = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}) },
    body: JSON.stringify(body),
  });
  if (!r.ok) throw new Error('http ' + r.status);
  return r.json();
}

async function auth(): Promise<{ uid: string; token: string } | null> {
  if (!enabled()) return null;
  try {
    if (cache && cache.exp > Date.now() + 60000) return cache;
    const saved = JSON.parse((await AsyncStorage.getItem(STORE)) || 'null');
    let res: any = null;
    if (saved?.refreshToken) {
      try {
        const r = await fetch(`https://securetoken.googleapis.com/v1/token?key=${FIREBASE.apiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: `grant_type=refresh_token&refresh_token=${encodeURIComponent(saved.refreshToken)}`,
        });
        if (r.ok) { const j = await r.json(); res = { localId: j.user_id, idToken: j.id_token, refreshToken: j.refresh_token, expiresIn: j.expires_in }; }
      } catch (e) {}
    }
    if (!res) res = await post(`https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${FIREBASE.apiKey}`, { returnSecureToken: true });
    cache = { uid: res.localId, token: res.idToken, exp: Date.now() + Number(res.expiresIn || 3600) * 1000 };
    await AsyncStorage.setItem(STORE, JSON.stringify({ refreshToken: res.refreshToken, uid: res.localId }));
    return cache;
  } catch (e) { return null; }
}

export const codeOf = (uid: string) => uid.slice(0, 6).toUpperCase();
const sv = (v: any) => (typeof v === 'number' ? { integerValue: String(Math.max(0, Math.floor(v))) } : { stringValue: String(v) });
const fromDoc = (d: any, me?: string): Row => {
  const f = d.fields || {};
  const code = f.code?.stringValue || '';
  return { code, name: f.name?.stringValue || 'Jogador', score: Number(f.score?.integerValue || 0), lvl: Number(f.lvl?.integerValue || 0), dragons: Number(f.dragons?.integerValue || 0), me: code === me };
};

// Envia a pontuação deste jogador. Devolve o código de amigo, ou '' se offline.
export async function sync(g: Game): Promise<string> {
  const a = await auth();
  if (!a) return '';
  try {
    const code = codeOf(a.uid);
    const fields = { name: g.name || 'Jogador', score: Math.min(score(g), 100000), lvl: g.lvl, dragons: g.dragons.length, code, updated: Date.now() };
    const mask = Object.keys(fields).map((k) => 'updateMask.fieldPaths=' + k).join('&');
    const r = await fetch(`${DOCS()}/players/${a.uid}?${mask}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + a.token },
      body: JSON.stringify({ fields: Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, sv(v)])) }),
    });
    return r.ok ? code : '';
  } catch (e) { return ''; }
}

async function query(structuredQuery: any): Promise<any[]> {
  const a = await auth();
  if (!a) return [];
  try {
    const rows = await post(`${DOCS()}:runQuery`, { structuredQuery }, a.token);
    return (rows as any[]).filter((x) => x.document).map((x) => x.document);
  } catch (e) { return []; }
}

export async function top(me: string): Promise<Row[]> {
  const docs = await query({ from: [{ collectionId: 'players' }], orderBy: [{ field: { fieldPath: 'score' }, direction: 'DESCENDING' }], limit: 20 });
  return docs.map((d) => fromDoc(d, me));
}

export async function byCode(code: string, me: string): Promise<Row | null> {
  const docs = await query({ from: [{ collectionId: 'players' }], where: { fieldFilter: { field: { fieldPath: 'code' }, op: 'EQUAL', value: { stringValue: code.trim().toUpperCase() } } }, limit: 1 });
  return docs[0] ? fromDoc(docs[0], me) : null;
}

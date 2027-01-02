// A piece of a body: which of its points hang on which bones, and only the triangles that are wanted.
import { unpack } from '../../people/crowd.js';
/** A body's points unpacked. on(i, bones): whether point i hangs mostly on those bones. */
export const opened = b => { const n = b.n, G = { p: new Float32Array(n * 3), n: new Int8Array(n * 4), uv: new Uint16Array(n * 2), b: new Uint8Array(n * 4), w: new Uint8Array(n * 4) }; unpack(b, G, 0); G.on = (i, bones) => { let s = 0; for (let k = 0; k < 4; k++) if (bones.includes(G.b[i * 4 + k])) s += G.w[i * 4 + k]; return s > 60; }; return G; };
/** Leaves only the triangles of the nearest shape whose every point passes. */
export const part = (b, keep) => { const I = []; for (let i = 0; i < b.idx[0]; i += 3) if (keep(b.i[i]) && keep(b.i[i + 1]) && keep(b.i[i + 2])) I.push(b.i[i], b.i[i + 1], b.i[i + 2]); b.i = Uint32Array.from(I); b.idx = [I.length, 0, 0]; };

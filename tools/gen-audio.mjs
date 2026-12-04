// ElevenLabs ile ders anlatımlarını MP3 olarak üretir.
// Kullanım:  node tools/gen-audio.mjs            (sadece değişen/eksik adımlar)
//            node tools/gen-audio.mjs --force    (hepsini yeniden üret)
//            node tools/gen-audio.mjs k1-1 k2-3  (sadece belirtilen adımlar)
// API anahtarı: ELEVENLABS_API_KEY ortam değişkeni ya da üst klasörlerdeki .env dosyası.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
for (const f of fs.readdirSync(path.join(ROOT, 'lessons')).filter(f => f.endsWith('.js')).sort()) require(path.join(ROOT, 'lessons', f));
const LESSON = globalThis.LESSON;

const VOICE_ID = process.env.ELEVEN_VOICE_ID || 'KAGDtM2gzDrjWlUp2KNe'; // "Deniz" — Türkçe anlatıcı
const MODEL_ID = process.env.ELEVEN_MODEL_ID || 'eleven_multilingual_v2';
const VOICE_SETTINGS = { stability: 0.5, similarity_boost: 0.8, style: 0.15, use_speaker_boost: true, speed: 0.95 };

function findKey() {
  if (process.env.ELEVENLABS_API_KEY) return process.env.ELEVENLABS_API_KEY.trim();
  for (let d = ROOT; ; d = path.dirname(d)) {
    const f = path.join(d, '.env');
    if (fs.existsSync(f)) {
      const m = fs.readFileSync(f, 'utf8').match(/^\s*ELEVENLABS_API_KEY\s*=\s*(.+)\s*$/m);
      if (m) return m[1].trim().replace(/^["']|["']$/g, '');
    }
    if (path.dirname(d) === d) break;
  }
  throw new Error('ELEVENLABS_API_KEY bulunamadı (.env ya da ortam değişkeni).');
}

const KEY = findKey();
const AUDIO_DIR = path.join(ROOT, 'audio');
const STATE_FILE = path.join(AUDIO_DIR, 'state.json');
fs.mkdirSync(AUDIO_DIR, { recursive: true });
const state = fs.existsSync(STATE_FILE) ? JSON.parse(fs.readFileSync(STATE_FILE, 'utf8')) : {};

const args = process.argv.slice(2);
const force = args.includes('--force');
const only = args.filter(a => !a.startsWith('--'));

const hash = s => crypto.createHash('sha1').update(VOICE_ID + MODEL_ID + JSON.stringify(VOICE_SETTINGS) + s).digest('hex').slice(0, 10);

async function tts(text, prev, next) {
  const url = `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}?output_format=mp3_44100_128`;
  for (let attempt = 1; attempt <= 4; attempt++) {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'xi-api-key': KEY, 'Content-Type': 'application/json', Accept: 'audio/mpeg' },
      body: JSON.stringify({ text, model_id: MODEL_ID, language_code: 'tr', voice_settings: VOICE_SETTINGS, previous_text: prev || undefined, next_text: next || undefined })
    });
    if (res.ok) return Buffer.from(await res.arrayBuffer());
    const body = await res.text();
    if ((res.status === 429 || res.status >= 500) && attempt < 4) { await new Promise(r => setTimeout(r, 2000 * attempt)); continue; }
    throw new Error(`HTTP ${res.status}: ${body.slice(0, 300)}`);
  }
}

let made = 0, skipped = 0, chars = 0;
for (const ch of LESSON) {
  for (let i = 0; i < ch.steps.length; i++) {
    const s = ch.steps[i], h = hash(s.say), file = path.join(AUDIO_DIR, `${s.id}.mp3`);
    const want = only.length ? only.includes(s.id) : (force || state[s.id] !== h || !fs.existsSync(file));
    if (!want) { skipped++; continue; }
    process.stdout.write(`${s.id} (${s.say.length} krk) … `);
    const buf = await tts(s.say, ch.steps[i - 1]?.say, ch.steps[i + 1]?.say);
    fs.writeFileSync(file, buf);
    state[s.id] = h; made++; chars += s.say.length;
    fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2));
    console.log(`${(buf.length / 1024).toFixed(0)} KB`);
  }
}

// tarayıcı için manifest (file:// altında da çalışsın diye .js)
const man = {};
for (const ch of LESSON) for (const s of ch.steps) if (fs.existsSync(path.join(AUDIO_DIR, `${s.id}.mp3`)) && state[s.id]) man[s.id] = `audio/${s.id}.mp3?v=${state[s.id]}`;
fs.writeFileSync(path.join(ROOT, 'audio-manifest.js'), `// tools/gen-audio.mjs tarafından üretildi\nwindow.AUDIO_MANIFEST = ${JSON.stringify(man, null, 2)};\n`);
console.log(`\nBitti: ${made} yeni (${chars} karakter), ${skipped} atlandı. Manifest: ${Object.keys(man).length} dosya.`);

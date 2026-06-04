// ElevenLabs Ate Jane VO with timestamps -> vo.mp3 + vo-align.json
import fs from 'node:fs';
const VOICE = '2WM58lWaTXuuBkN1puHx';
const key = process.env.ELEVENLABS_API_KEY;
const text = "AI Tools for VAs — the modern differentiator. Master ChatGPT and Claude to draft, summarize, and automate your workflows. Pass, and your certificate becomes an NFT on Polygon — tamper-proof and verifiable.";
const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE}/with-timestamps`, {
  method: 'POST',
  headers: { 'xi-api-key': key, 'Content-Type': 'application/json' },
  body: JSON.stringify({
    text,
    model_id: 'eleven_multilingual_v2',
    voice_settings: { stability: 0.5, similarity_boost: 0.75, speed: 1.2 },
  }),
});
if (!r.ok) { console.error('HTTP', r.status, (await r.text()).slice(0,500)); process.exit(1); }
const j = await r.json();
fs.mkdirSync('gen', { recursive: true });
fs.writeFileSync('gen/vo.mp3', Buffer.from(j.audio_base64, 'base64'));
fs.writeFileSync('gen/vo-align.json', JSON.stringify(j.alignment || j.normalized_alignment || {}, null, 2));
console.log('WROTE gen/vo.mp3', fs.statSync('gen/vo.mp3').size, 'bytes');
const al = j.alignment || j.normalized_alignment;
if (al) console.log('VO duration ~', al.character_end_times_seconds?.at(-1)?.toFixed(2), 's');

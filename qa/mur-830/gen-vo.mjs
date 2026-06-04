// ElevenLabs Ate Jane VO with timestamps. Outputs mp3 + alignment json. (MUR-830)
import fs from 'node:fs';
const VOICE = '2WM58lWaTXuuBkN1puHx';
const key = process.env.ELEVENLABS_API_KEY;
const text = "Customer Support Specialist — master ticket triage, live chat, and SLA discipline in Zendesk. Five modules, then a live-chat and ticket simulation. Pass to mint your certificate on the Polygon blockchain — tamper-proof, valid two years.";
console.log('chars:', text.length);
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
fs.writeFileSync('qa/mur-830/gen/vo.mp3', Buffer.from(j.audio_base64, 'base64'));
fs.writeFileSync('qa/mur-830/gen/vo-align.json', JSON.stringify(j.alignment || j.normalized_alignment || {}, null, 2));
console.log('WROTE vo.mp3', fs.statSync('qa/mur-830/gen/vo.mp3').size, 'bytes');
const al = j.alignment || j.normalized_alignment;
if (al) console.log('VO duration ~', al.character_end_times_seconds?.at(-1)?.toFixed(2), 's');

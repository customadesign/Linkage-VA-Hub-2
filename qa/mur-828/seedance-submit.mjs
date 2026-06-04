// Submit a Seedance 2.0 video gen job to OpenRouter. Usage: node seedance-submit.mjs "<prompt>" <seconds> <outfile.json>
import fs from 'node:fs';
const [,, prompt, secs, outfile] = process.argv;
if (!prompt || !secs || !outfile) { console.error('usage: seedance-submit.mjs "<prompt>" <seconds> <out.json>'); process.exit(1); }
const key = process.env.OPENROUTER_API_KEY;
const body = {
  model: 'bytedance/seedance-2.0',
  prompt,
  duration: Number(secs),
  resolution: '720p',
  aspect_ratio: '16:9',
  generate_audio: false,
};
const r = await fetch('https://openrouter.ai/api/v1/videos', {
  method: 'POST',
  headers: { 'Authorization': `Bearer ${key}`, 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
});
const txt = await r.text();
fs.writeFileSync(outfile, txt);
console.log('HTTP', r.status);
console.log(txt.slice(0, 600));

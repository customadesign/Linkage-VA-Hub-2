// Generate an image via OpenRouter gpt-5.4-image-2. Usage: node gen-image.mjs "<prompt>" <outfile>
import fs from 'node:fs';
const [,, prompt, outfile] = process.argv;
if (!prompt || !outfile) { console.error('usage: gen-image.mjs "<prompt>" <outfile>'); process.exit(1); }
const key = process.env.OPENROUTER_API_KEY;
const body = {
  model: 'openai/gpt-5.4-image-2',
  modalities: ['image', 'text'],
  messages: [{ role: 'user', content: prompt }],
};
const r = await fetch('https://openrouter.ai/api/v1/chat/completions', {
  method: 'POST',
  headers: { 'Authorization': `Bearer ${key}`, 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
});
const j = await r.json();
if (!r.ok) { console.error('HTTP', r.status, JSON.stringify(j).slice(0,800)); process.exit(1); }
const msg = j.choices?.[0]?.message;
const imgs = msg?.images || [];
if (!imgs.length) { console.error('NO IMAGES. keys=', Object.keys(msg||{}), JSON.stringify(j).slice(0,600)); process.exit(1); }
const url = imgs[0].image_url?.url || imgs[0].url || imgs[0];
const b64 = url.split(',')[1] || url;
fs.writeFileSync(outfile, Buffer.from(b64, 'base64'));
console.log('WROTE', outfile, fs.statSync(outfile).size, 'bytes');
console.log('usage:', JSON.stringify(j.usage||{}));

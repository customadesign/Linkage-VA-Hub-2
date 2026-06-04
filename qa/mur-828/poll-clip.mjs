// Poll a Seedance job until done, then download mp4. Usage: node poll-clip.mjs <submit.json> <out.mp4>
import fs from 'node:fs';
const [,, submitFile, outFile] = process.argv;
const key = process.env.OPENROUTER_API_KEY;
const id = JSON.parse(fs.readFileSync(submitFile, 'utf8').trim()).id;
const url = `https://openrouter.ai/api/v1/videos/${id}`;
for (let i = 0; i < 120; i++) {
  const r = await fetch(url, { headers: { 'Authorization': `Bearer ${key}` } });
  const j = await r.json();
  if (j.status === 'completed' || j.status === 'succeeded') {
    const vurl = j.video?.url || j.output?.[0] || j.url || j.videos?.[0]?.url;
    console.log('DONE status, video url:', vurl);
    const vr = await fetch(vurl);
    const buf = Buffer.from(await vr.arrayBuffer());
    fs.writeFileSync(outFile, buf);
    console.log('WROTE', outFile, buf.length, 'bytes');
    console.log('FULL_JSON', JSON.stringify(j).slice(0, 500));
    process.exit(0);
  }
  if (j.status === 'failed' || j.error) {
    console.error('FAILED', JSON.stringify(j).slice(0, 500));
    process.exit(1);
  }
  await new Promise((res) => setTimeout(res, 8000));
}
console.error('TIMEOUT after polling');
process.exit(2);

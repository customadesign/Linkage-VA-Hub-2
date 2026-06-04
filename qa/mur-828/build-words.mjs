// Convert ElevenLabs char alignment -> word tokens [{text,start,end}]
import fs from 'node:fs';
const al = JSON.parse(fs.readFileSync('gen/vo-align.json', 'utf8'));
const chars = al.characters;
const starts = al.character_start_times_seconds;
const ends = al.character_end_times_seconds;
const words = [];
let cur = null;
for (let i = 0; i < chars.length; i++) {
  const c = chars[i];
  if (/\s/.test(c)) { if (cur) { words.push(cur); cur = null; } continue; }
  if (!cur) cur = { text: '', start: starts[i], end: ends[i] };
  cur.text += c;
  cur.end = ends[i];
}
if (cur) words.push(cur);
// strip em-dashes that are standalone tokens
const clean = words.filter(w => w.text.replace(/[—–-]/g,'').length > 0);
fs.writeFileSync('gen/words.json', JSON.stringify(clean));
console.log(clean.length, 'words');
console.log(clean.map((w,i)=>`${i}:${w.text}@${w.start.toFixed(2)}`).join(' '));

import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

import { parse } from '../catalog/parser.mjs';
export { parse } from '../catalog/parser.mjs';
const section = r => `${r.platform} / ${r.category}`;
const key = r => `${section(r)} / ${r.name}`;
const cmp = (a,b) => a.toLowerCase() < b.toLowerCase() ? -1 : a.toLowerCase() > b.toLowerCase() ? 1 : 0;
const norm = url => { try { const u = new URL(url); u.hash=''; return u.href.replace(/\/$/,''); } catch { return url; } };
export function diagnostics(rows) {
  const result = [], seen = new Map(), prev = new Map();
  const add = (r, message) => result.push(`${key(r)}: ${message}`);
  for (const r of rows) {
    if (r.cells.length !== r.header.length) add(r, 'incorrect number of columns');
    if (!r.name || !r.cells[1]) add(r, 'missing name or description');
    if (!r.source.length) add(r, 'missing HTTP(S) source link');
    for (const l of r.source) {
      const k = `${section(r)} ${norm(l.url)}`;
      if (seen.has(k)) add(r, `duplicate source URL in category: ${l.url}`);
      seen.set(k,r);
    }
    const p = prev.get(section(r));
    if (p && cmp(p.name,r.name)>0) add(r, `alphabetical order after ${p.name}`);
    prev.set(section(r),r);
  }
  return result;
}
export function introduced(before, after) {
  const counts = new Map();
  for (const d of diagnostics(before)) counts.set(d,(counts.get(d)||0)+1);
  return diagnostics(after).filter(d => { const n=counts.get(d)||0; if(n) counts.set(d,n-1); return !n; });
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const text = readFileSync('README.md','utf8'), rows = parse(text);
  if (!rows.length) throw Error('No catalog rows found; check the README format.');
  const [mode, base] = process.argv.slice(2);
  if (mode === 'links') {
    console.log([...new Set(rows.flatMap(r=>[...r.source,...r.play].filter(l=>!l.label.startsWith('!')).map(l=>l.url)))].join('\n'));
  } else if (mode === 'validate') {
    if (!base || !/^[a-f0-9]{40}$/i.test(base)) throw Error('Expected base commit SHA');
    const old = parse(execFileSync('git',['show',`${base}:README.md`],{encoding:'utf8'}));
    if (!old.length) throw Error('No catalog rows in base README');
    const errors = introduced(old,rows);
    if(errors.length){ console.error(errors.join('\n')); process.exitCode=1; }
    else console.log(`No new catalog violations (${rows.length} entries).`);
  } else if (mode === 'audit') console.log(diagnostics(rows).join('\n') || 'No catalog violations.');
  else throw Error('Use links, validate <base SHA>, or audit');
}

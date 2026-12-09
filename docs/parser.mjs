const platforms = new Set(['Browser-Based', 'Desktop', 'Mobile']);
const split = line => line.trim().replace(/^\|/, '').replace(/(?<!\\)\|$/, '').split(/(?<!\\)\|/).map(x => x.trim().replace(/\\\|/g, '|'));
export const links = cell => [...(cell || '').matchAll(/\[([^\]]+)\]\(\s*(https?:\/\/[^\s)]+)\s*\)/gi)].map(([,label,url]) => ({label,url}));
export function parse(text) {
  let platform = '', category = '', header = null;
  const rows = [];
  for (const [i, line] of text.split(/\r?\n/).entries()) {
    const h = line.match(/^(#{1,2})\s+(.+?)\s*$/);
    if (h) {
      header = null;
      if (h[1] === '#') { platform = platforms.has(h[2]) ? h[2] : ''; category = ''; }
      else category = h[2];
      continue;
    }
    if (!platform || !category) continue;
    if (!line.trim().startsWith('|')) { if (line.trim()) header = null; continue; }
    const cells = split(line);
    if (cells[0] === 'Name' && cells.includes('Source')) { header = cells; continue; }
    if (!header || cells.every(c => /^:?-{3,}:?$/.test(c))) continue;
    rows.push({platform,category,header,cells,line:i+1,name:cells[0],source:links(cells[header.indexOf('Source')]),play:links(cells[header.findIndex(c=>/^(Play|Store)/i.test(c))])});
  }
  return rows;
}

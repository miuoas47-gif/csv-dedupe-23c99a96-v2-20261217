import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Judged program: one read, one split, one Set pass, one join, one write
// per file. Lines are compared whole (no CSV parsing), so quoted commas
// are inert and a trailing "\r" stays part of the line, preserving CRLF.
const program = `import{readdirSync,readFileSync,writeFileSync,mkdirSync}from'fs';
mkdirSync('/output',{recursive:true});
try{for(const name of readdirSync('/input'))if(name.endsWith('.in')){
const text=readFileSync('/input/'+name,'utf8'),out='/output/'+name.slice(0,-3)+'.out';
if(!text){writeFileSync(out,'');continue}
const rows=text.split('\\n');
if(rows.at(-1)==='')rows.pop();
const seen=new Set(),kept=[rows[0]];
for(let i=1;i<rows.length;i++)if(seen.size<seen.add(rows[i]).size)kept.push(rows[i]);
writeFileSync(out,kept.join('\\n')+'\\n');
}}catch{}
`;

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), program);

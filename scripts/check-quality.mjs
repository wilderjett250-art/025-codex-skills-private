#!/usr/bin/env node
// No LLM, remote connection, test writes or transcript access. Compare a single
// installed version only when its root is supplied intentionally.
import { readFileSync, existsSync,readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { isDeepStrictEqual } from 'node:util';
import assert from 'node:assert/strict';

const root=fileURLToPath(new URL('../',import.meta.url));
const args=process.argv.slice(2);
if(args.length && (args[0]!=='--installed'||args.length!==2)) throw new Error('Usage: node scripts/check-quality.mjs [--installed CODEX_HOME]');
const load=(dir,file)=>JSON.parse(readFileSync(path.join(dir,file),'utf8').replace(/^\uFEFF/,''));
const portable=load(root,'skill-library/catalog.portable.json');
const problems=[];
const inspect=(dir,items)=>{
  const expected=new Map(items.map(item=>[item.name,item]));
  const onDisk=new Set();
  for(const [sub,source] of [['skills','active'],['skill-library/leaves','library']]){
    for(const entry of readdirSync(path.join(dir,sub),{withFileTypes:true})){
      if(entry.name.startsWith('.')||(!entry.isDirectory()&&!entry.isSymbolicLink())) continue;
      const file=path.resolve(dir,sub,entry.name,'SKILL.md');
      if(!existsSync(file)) continue;
      const name=readFileSync(file,'utf8').match(/^name:\s*["']?([\p{L}\p{N}_.-]+)["']?\s*$/mu)?.[1];
      if(!name||onDisk.has(name)||!expected.has(name)) {problems.push('Unindexed or duplicate entry in '+sub);continue;}
      const item=expected.get(name);
      if(item.source!==source||path.resolve(dir,item.skillPath)!==file) problems.push('Entrypoint mismatch '+name);
      onDisk.add(name);
    }
  }
  for(const key of expected.keys()) if(!onDisk.has(key)) problems.push('Missing entry '+key);
};
inspect(root,portable.skills);
const run=(where,flags)=>{
  const result=spawnSync(process.execPath,[path.join(where,'skill-library/scripts/quality-gates.test.mjs'),...flags],
    {encoding:'utf8',windowsHide:true,timeout:60000});
  if(result.status!==0) throw new Error(result.stderr||'Quality checks failed');
  return JSON.parse(result.stdout);
};
const summary=run(root,['--portable']);
const controls=load(root,'quality/release-files.json');
for (const file of controls) {
  assert.ok(!path.isAbsolute(file)&&!file.includes('..')&&existsSync(path.join(root,file)),file);
  if(!file.endsWith('.md')) continue;
  const here=path.join(root,file);
  for(const m of readFileSync(here,'utf8').matchAll(/\]\(([^)\s]+)\)/g)){
    const ref=m[1].split('#')[0];
    if(ref && !/^[a-z]+:/i.test(ref)&&!existsSync(path.resolve(path.dirname(here),ref)))
      problems.push('Missing local reference '+file+' -> '+ref);
  }
}
if(args.length){
  const dir=path.resolve(args[1]);
  const actual=load(dir,'skill-library/catalog.json');
  inspect(dir,actual.skills);
  const byName=new Map(actual.skills.map(x=>[x.name,x]));
  for(const item of portable.skills){
    const active=byName.get(item.name);
    if(!active||!isDeepStrictEqual({...active,skillPath:item.skillPath},item)) problems.push('Metadata changed '+item.name);
  }
  if(byName.size!==portable.skills.length) problems.push('Catalog size changed');
  const normalized=x=>readFileSync(x,'utf8').replace(/^\uFEFF/,'').replaceAll('\r\n','\n');
  for(const file of controls){
    const installed=path.join(dir,file);
    if(!existsSync(installed)||normalized(installed)!==normalized(path.join(root,file))) problems.push('Changed release file '+file);
  }
  // The installed copy is data, never an untrusted executable.
}
console.log(JSON.stringify({indexSize:portable.skills.length,active:portable.skills.filter(s=>s.source==='active').length,
  ...summary,comparedInstalled:Boolean(args.length),releaseFiles:controls.length,problems},null,2));
if(problems.length) process.exitCode=1;

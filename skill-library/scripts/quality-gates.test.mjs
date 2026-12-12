import {existsSync,readFileSync} from 'node:fs';
import {searchSkills,browseSkills} from './search-skills.mjs';
import {routeTask,isDirectBaiduUpload} from './route-core.mjs';
import assert from 'node:assert/strict';
const load = name => JSON.parse(readFileSync(new URL('../'+name+'.json',import.meta.url),'utf8').replace(/^\uFEFF/,''));
const c=load(existsSync(new URL('../catalog.portable.json',import.meta.url)) && process.argv.includes('--portable') ? 'catalog.portable' : 'catalog'), d=load('discovery-profile'), r=load('routing-profile');
const search=(query, options={})=>searchSkills(query,c,d,{routingProfile:r,...options});
const route=q=>routeTask(q,c,r,12,{discovery:d}).workUnits.map(x=>x.owner.name);
const examples=[
  [
    "老板现在用Excel管仓库，首版做什么才值得他换过来？",
    "product-discovery"
  ],
  [
    "收货要在三个页面来回跳，能不能让我扫完一件直接扫下一件？",
    "interaction-design"
  ],
  [
    "这个后台长得太像模板了，帮我重新定一套视觉风格",
    "frontend-design"
  ],
  [
    "原来的布局保留，表格太挤了，金额看着不齐，调舒服点",
    "impeccable"
  ],
  [
    "微信开发者工具里正常，真机点保存一直转圈",
    "wechat-miniprogram-engineering"
  ],
  [
    "Spring Boot 入库接口超时后重试，库存加了两回，帮我修好",
    "springboot-engineering"
  ],
  [
    "服务器上已经发了新版，客户打开还是昨天的页面，帮我查原因",
    "deployment-patterns|systematic-debugging"
  ],
  [
    "这个版本能让客户明天直接用了么，替我把关键业务跑一遍",
    "evidence-based-acceptance|qa-methodology|e2e-testing"
  ],
  [
    "把现有 PPT 放进百度网盘那个文件夹，里面的动画要保留",
    "skip"
  ],
  [
    "帮我做个能给店员用的收银系统，从功能规划到上线验收",
    "software-development-workflow|product-discovery"
  ]
];
const results=examples.map(([query,want])=>{
  const candidates=search(query).candidates.map(x=>x.name);
  const ok=want==='skip' ? !candidates.length && isDirectBaiduUpload(query) : candidates.some(s=>want.split('|').includes(s));
  return {query,want,candidates,ok};
});
const families=[...new Map(c.skills.map(({discipline,family})=>[discipline+'/'+family,{discipline,family}])).values()];
const summary={passed:results.filter(x=>x.ok).length,total:results.length,families:families.length,
  emptyNonemptyFamilies:families.filter(scope=>{const b=browseSkills(c,d,scope);return b.candidateCount && !b.candidates.length}).length,results};
if(process.argv.includes('--report-only')){ console.log(JSON.stringify(summary,null,2));process.exit(0); }

const baseline = load('scripts/quality-baseline');
const allowed = new Set(c.skills.map(s=>s.name));
assert.equal(allowed.size,c.skills.length);
for(const skill of c.skills){
  assert.ok(skill.trigger.trim(),skill.name);
  assert.equal(skill.canonicalPath,[skill.plane,skill.domain,skill.discipline,skill.family,skill.name].join('/'));
  const target=process.argv.includes('--portable') ? new URL('../../'+skill.skillPath,import.meta.url) : skill.skillPath;
  assert.ok(existsSync(target),skill.name);
}
assert.deepEqual(baseline.results.map(x=>[x.query,x.want]),examples, 'Do not change the scored inputs silently');
assert.equal(summary.passed,examples.length,JSON.stringify(results.filter(x=>!x.ok)));
assert.equal(summary.emptyNonemptyFamilies,0);
for(const scope of families){
  const all=browseSkills(c,d,{...scope,limit:20});
  assert.ok(all.candidateCount<=20,'Expand this fixture for a larger family');
  for(const limit of [1,3,6]){
    let offset=0, items=[];
    do {
      const page=browseSkills(c,d,{...scope,limit,offset});
      assert.equal(page.candidateCount,all.candidateCount);
      assert.ok(page.candidates.length<=limit);
      assert.ok(page.nextOffset===null || page.nextOffset>offset);
      items.push(...page.candidates); offset=page.nextOffset;
    }while(offset!==null);
    assert.deepEqual(items,all.candidates,scope.family);
    assert.equal(new Set(items.map(v=>v.name)).size,items.length);
  }
}
assert.throws(()=>browseSkills(c,d,{family:'visual-design',offset:-1}),/offset/);
assert.throws(()=>browseSkills(c,d,{family:'visual-design',offset:500}),/offset/);
const positive=[
  ['连续扫码收货，每次都要点输入框','interaction-design'],
  ['保留旧版式，把数字列对齐','impeccable'],
  ['仪表盘像模板，帮忙换套风格','frontend-design'],
  ['部署后页面没更新，先帮我定位','deployment-patterns'],
  ['请检查网页按钮的可访问性','web-design-guidelines'],
  ['新版本客户能用了吗，帮我走一遍主流程','evidence-based-acceptance'],
  ['从需求到验收做一个进销存软件','software-development-workflow'],
  ['这个系统的关键业务只要列测试用例，别跑一遍','qa-methodology'],
  ['我想做个产品，先梳理需求','product-discovery'],
  ['小程序文字和图标对齐','impeccable']
];
const negative=[
 ['Excel里金额没对齐，改下表格','impeccable'],
 ['只写这个版本的关键业务测试计划，不要运行','evidence-based-acceptance'],
 ['不要调整界面，我只想解释一下页面为什么挤','impeccable'],
 ['网页后台已经有了，只做设计不部署','software-development-workflow'],
 ['小程序金额不齐但真机还白屏','ui-density'],
 ['只改颜色，不改流程，收货要在几个页面来回跳','repeat-interaction']
];
for(const [q,n] of positive){
  assert.equal(search(q).candidates[0]?.name,n,q);
  assert.ok(route(q).includes(n),q);
}
for(const [q,n] of negative){
  const all=routeTask(q,c,r,12,{discovery:d});
  assert.ok(!all.routes.includes(n)&&!all.workUnits.some(x=>x.owner.name===n)&&!search(q).candidates.some(x=>x.name===n||x.route===n),q);
}
for(const q of ['先修改 PPT 再放进百度网盘','不要放到百度网盘','把PPT放到百度网盘后分享','把文件放进百度网盘，再做一个PPT','从百度网盘下载表格']){
  assert.equal(isDirectBaiduUpload(q),false,q);
}
for(const q of ['把PPT放入百度网盘，保留原动画','只把文件存到百度网盘，别改文件','Excel里金额没对齐，改下表格']){
  assert.equal(search(q).directTool,true,q);
  assert.deepEqual(route(q),[],q);
}
assert.deepEqual(search('请用 impeccable 调整 Excel 风格页面').candidates.map(x=>x.name),['impeccable']);
for(const [q,names] of [
 ['先修复FastAPI然后部署到服务器',['fastapi-patterns','deployment-patterns']],
 ['小程序图标和文字对齐后再部署到服务器',['impeccable','deployment-patterns']]
]){
  assert.deepEqual(search(q).candidates.map(x=>x.name),names,q);
  assert.deepEqual(route(q),names,q);
}
const valid=new Set(c.skills.map(s=>s.name));
for(const rule of d.actionRules){
  assert.equal(rule.ownerSkills.length,1);
  assert.ok(valid.has(rule.ownerSkills[0]));
  assert.ok(rule.aliasGroups.length>=2&&rule.aliasGroups.every(group=>group.length));
}
console.log(JSON.stringify({referenceCases:summary.passed,was:baseline.passed,positive:positive.length,
  exclusion:negative.length,allFamilies:families.length,unreachablePages:summary.emptyNonemptyFamilies,
  previousEmpty:baseline.emptyNonemptyFamilies,scope:'Local retrieval checks only. No model invocation or real user acceptance.'}));

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { searchSkills, readRoutingProfile, browseSkills } from './search-skills.mjs';
import { isDirectBaiduUpload, routeTask } from './route-core.mjs';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => JSON.parse(fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, ''));
const catalogPath = path.join(root, 'catalog.json'), discoveryPath = path.join(root, 'discovery-profile.json');
const catalog = read(catalogPath), discovery = read(discoveryPath);
// Targeted phrasings and known-miss regressions. This is a small local retrieval
// evaluation, not a blind benchmark or measurement of model selection/UX quality.
const cases = [
  ['已经有 PRD，帮我把进销存的入库需求拆成业务能力、接口约束和验收证据', 'product-capability'],
  ['根据 PRD 为入库接口设计测试用例', 'qa-methodology'],
  ['给创业想法确定目标用户和首版范围', 'product-discovery'],
  ['用户访谈应该询问哪些过去的行为', 'product-discovery'],
  ['数据库和服务之间的技术选型与 ADR', 'architecture-decisions'],
  ['单体还是微服务，比较维护成本', 'architecture-decisions'],
  ['注册表单的错误反馈和返回流程', 'interaction-design'],
  ['让用户流程减少重复操作', 'interaction-design'],
  ['为新网站建立视觉风格和排版', 'frontend-design'],
  ['React 组件的重复渲染问题', 'react-engineering'],
  ['Next.js 请求瀑布导致页面变慢', 'react-engineering'],
  ['Node Express 服务端错误处理', 'backend-patterns'],
  ['Playwright 购物流程自动化验收', 'e2e-testing'],
  ['先写失败测试再实现的 TDD', 'tdd-workflow'],
  ['定位间歇性故障根因并复现', 'systematic-debugging'],
  ['我有 Java 基础，想从项目业务和调用链学会读懂陌生源码', 'code-explanation'],
  ['请在 VS Code 里逐步讲解这个类负责什么、谁调用它、为什么这样写', 'code-explanation'],
  ['我想做一个App，先帮我确定给谁用和第一版做什么', 'product-discovery'],
  ['Vue页面里数据改了但是视图不更新', 'vue-engineering'],
  ['Pinia 解构出来的变量丢失响应式', 'vue-engineering'],
  ['Vue Router 改参数不重新加载数据', 'vue-engineering'],
  ['用 Vitest 验证 Vue 组件异步行为', 'vue-engineering'],
  ['Next.js Server Components 的缓存如何失效', 'nextjs-engineering'],
  ['shadcn 的 Radix 和 Base UI 弹窗如何组合', 'shadcn-ui'],
  ['Postgres 查询很慢，需要检查索引和 EXPLAIN', 'postgres-patterns'],
  ['制定上线前的测试计划和风险覆盖范围', 'qa-methodology'],
  ['为中文客户写项目方案和汇报PPT', 'cn-natural-business-writing'],
  ['为AI漫剧做分镜配音字幕剪辑并发布抖音', 'ai-manju'],
  ['给达芬奇视频做调色并导出竖屏', 'davinci-resolve-color'],
  ['用本机DaVinci Resolve建立LUT', 'davinci-resolve-color'],
  ['把口播视频加 B-roll 动效和高亮字幕', 'video-editor'],
  ['用Photoshop修RAW人像并在达芬奇调色', 'photoshop-editing'],
  ['Unity手游做离线本地服务器架构', 'unity-csharp-scripting'],
  ['我没有简历，帮我梳理职业经历，从零写一份', 'career-profile-builder'],
  ['根据这个岗位 JD 定制我的简历', 'resume-tailor'],
  ['检查我的简历能否通过 Workday ATS 解析', 'ats-resume-formatting'],
];
const checks = [];
const check = (name, passed, detail) => checks.push({ name, passed: !!passed, detail });
for (const [query, expected] of cases) {
  const result = searchSkills(query, catalog, discovery);
  check(query, result.candidates.some((s) => s.name === expected), { expected, actual: result.candidates.map((s) => s.name) });
  check(`bounded:${query}`, result.candidates.length <= 3 && result.candidates.every((s) => fs.existsSync(s.path)));
}
for (const query of ['给达芬奇视频做调色并导出竖屏', '用本机DaVinci Resolve建立LUT']) {
  const result = searchSkills(query, catalog, discovery);
  check(`explicit DaVinci owner:${query}`, result.candidates[0]?.name === 'davinci-resolve-color', result.candidates);
}
for (const [query, expected] of [['taste-skill', 'frontend-design'], ['$tdd-workflow', 'tdd-workflow'], ['open-design', 'open-design']]) {
  const result = searchSkills(query, catalog, discovery);
  check(`exact:${query}`, result.candidates.length === 1 && result.candidates[0].name === expected);
}
check('unrelated has no candidate', searchSkills('石头重量谜语', catalog, discovery).candidates.length === 0);
check('generic exclusions', !searchSkills('design coding standards', catalog, discovery).candidates.some((s) => discovery.excludeDefault.includes(s.name)));
const vueSpecific = searchSkills('Vue 3 组合式API组件最佳实践', catalog, discovery);
check('negative boundary terms do not outrank Vue owner', vueSpecific.candidates[0]?.name === 'vue-engineering'
  && !vueSpecific.candidates.find((s) => s.name === 'react-engineering')?.matched.includes('vue'), vueSpecific.candidates);
const filtered = searchSkills('React', catalog, discovery, { discipline: 'code-engineering' });
check('discipline filter', filtered.candidates.every((s) => catalog.skills.find((x) => x.name === s.name).discipline === 'code-engineering'));
for (const query of ['用户访谈 MVP', 'taste-skill', 'literal $(echo unsafe) `text` "quotes"']) {
  const request = { query, catalogPath, discoveryPath };
  const child = spawnSync(process.execPath, [path.join(root, 'scripts/search-skills.mjs')], { input: JSON.stringify(request), encoding: 'utf8' });
  let result; try { result = JSON.parse(child.stdout); } catch {}
  check(`CLI:${query}`, child.status === 0 && result?.query === query && JSON.stringify(result) === JSON.stringify(searchSkills(query, catalog, discovery)));
}
if (process.platform === 'win32') {
  for (const shell of ['C:/Windows/System32/WindowsPowerShell/v1.0/powershell.exe', 'pwsh']) {
    for (const query of ['目标用户 首版范围', 'taste-skill', 'literal $(echo unsafe) `text` "quotes"']) {
      const command = `$ProgressPreference='SilentlyContinue'; [Console]::OutputEncoding = New-Object Text.UTF8Encoding($false); & '${path.join(root, 'scripts/find-skills.ps1').replaceAll("'", "''")}' -CatalogPath '${catalogPath.replaceAll("'", "''")}' -DiscoveryPath '${discoveryPath.replaceAll("'", "''")}' -Query '${query.replaceAll("'", "''")}' -AsJson`;
      const child = spawnSync(shell, ['-NoProfile', '-EncodedCommand', Buffer.from(command, 'utf16le').toString('base64')],
        { encoding: 'utf8', timeout: 20000, windowsHide: true });
      let result; try { result = JSON.parse(child.stdout); } catch {}
      check(`${shell}:${query}`, child.status === 0 && result?.query === query
        && JSON.stringify(result.candidates.map((s) => s.name)) === JSON.stringify(searchSkills(query, catalog, discovery).candidates.map((s) => s.name)));
    }
  }
}
// Cross-entry regressions for direct uploads, compound tasks, and explicit choices.
const routingProfile = readRoutingProfile(catalogPath);
const lookup = (query) => searchSkills(query, catalog, discovery, {routingProfile});
const picked = (result) => result.candidates.map((s) => s.name);
const directUploads = ['PPT 上传百度网盘，保留动画', '只上传 PPT 到百度网盘，不改文件',
  '把制作好的 PPT 传上去，上传到百度网盘后核对文件名'];
for (const query of directUploads) {
  check(`direct-tool:${query}`, lookup(query).status === 'no-match' && !routeTask(query, catalog, routingProfile).candidates.length);
}
for (const query of ['先润色 PPT 再上传百度网盘', '先修改 PPT 然后上传百度网盘', '排查百度网盘上传失败', '不要上传百度网盘，先编辑 PPT']) {
  check(`mixed-or-negated:${query}`, !isDirectBaiduUpload(query));
}
check('named skill remains available during upload', picked(lookup('用 $office-business-design，PPT 上传百度网盘')).includes('office-business-design'));
const combined = '修复 FastAPI 然后部署到服务器';
const expectedOwners = ['fastapi-patterns', 'deployment-patterns'];
check('compound owners in current-stage order', JSON.stringify(picked(lookup(combined))) === JSON.stringify(expectedOwners));
check('optional lexical entry agrees with compound search', JSON.stringify(routeTask(combined,catalog,routingProfile).workUnits.map(u=>u.owner.name)) === JSON.stringify(expectedOwners));
for (const [query, expected] of [[directUploads[0], []], [combined, expectedOwners]]) {
  const command = spawnSync(process.execPath, [path.join(root,'scripts/find-skills.mjs'), '--catalog',catalogPath,
    '--discovery',discoveryPath,'--query',query], {encoding:'utf8',windowsHide:true,timeout:10000});
  check(`default Node entry:${query}`,command.status===0 && JSON.stringify(picked(JSON.parse(command.stdout)))===JSON.stringify(expected), command.stderr);
  if (process.platform === 'win32') {
    const args = ['-NoProfile','-File',path.join(root,'scripts/find-skills.ps1'),'-CatalogPath',catalogPath,'-DiscoveryPath',discoveryPath,'-Query',query,'-AsJson'];
    const win = spawnSync('pwsh',args,{encoding:'utf8',windowsHide:true,timeout:15000});
    check(`PowerShell entry:${query}`,win.status===0 && JSON.stringify(picked(JSON.parse(win.stdout)))===JSON.stringify(expected),win.stderr);
  }
}
for (const name of ['humanizer','humanizer-zh','lieflat-less-ai-tone']) {
  check(`reconciled active lookup:${name}`, lookup(name).candidates[0]?.source === 'active');
}
const proseScope = {discipline:'documents-media',family:'prose-writing',limit:6};
const proseNames = ['article-writing','cn-natural-business-writing','humanizer','humanizer-zh','lieflat-less-ai-tone'];
check('browse writing descriptions without word overlap', JSON.stringify(picked(browseSkills(catalog,discovery,proseScope))) === JSON.stringify(proseNames));
check('oversized category is not silently truncated', browseSkills(catalog,discovery,{...proseScope,limit:2}).candidateCount === proseNames.length
 && browseSkills(catalog,discovery,{...proseScope,limit:2}).candidates.length === 2
 && browseSkills(catalog,discovery,{...proseScope,limit:2}).nextOffset === 2
 && browseSkills(catalog,discovery,{...proseScope,limit:2}).truncated === true);
check('retired manual does not reappear in its group', !picked(browseSkills(catalog,discovery,{family:'continuity-memory',limit:20})).includes('local-experience'));
const narrow = searchSkills('修复 FastAPI 然后部署到服务器',catalog,discovery,{discipline:'backend-api',family:'framework-services',routingProfile});
check('current backend stage stays in chosen capability scope', narrow.candidates[0]?.name === 'fastapi-patterns'
 && narrow.candidates.every(s=>s.canonicalPath.includes('/backend-api/framework-services/')));
const browseCli = spawnSync(process.execPath,[path.join(root,'scripts/find-skills.mjs'),'--catalog',catalogPath,'--discovery',discoveryPath,
  '--browse','--discipline','documents-media','--family','prose-writing','--limit','6'],{encoding:'utf8',windowsHide:true,timeout:10000});
check('default Node entry supports capability browse', browseCli.status===0 && JSON.stringify(picked(JSON.parse(browseCli.stdout)))===JSON.stringify(proseNames),browseCli.stderr);
const findCli = (args) => spawnSync(process.execPath,[path.join(root,'scripts/find-skills.mjs'),'--catalog',catalogPath,
  '--discovery',discoveryPath,...args],{encoding:'utf8',windowsHide:true,timeout:10000});
const choices = browseSkills(catalog,discovery,{family:'authenticated-session',limit:6});
check('category browse shows unavailable bridge conditions without a keyword', choices.candidates.some(s => s.name === 'external-browser'
  && s.eligibility === 'conditional' && s.conditions.fallbackOnly && s.conditions.anyOfPerGroup.length));
check('category browse distinguishes a satisfied condition', browseSkills(catalog,discovery,{family:'authenticated-session',query:'已登录 Edge 浏览器',
  primaryRuntimeUnavailable:true,limit:6}).candidates.some(s => s.name === 'external-browser' && s.eligibility === 'eligible'));
check('fallback does not silently resurrect retired manual', !picked(browseSkills(catalog,discovery,{family:'continuity-memory',query:'Windows 本机经验',
  primaryRuntimeUnavailable:true,limit:10})).includes('local-experience'));
check('two entrypoints obey the same fallback and exact-name exclusions', ['操作已登录 Edge 浏览器', 'Windows 本机经验', '$local-experience', '$external-browser'].every(query => {
  const names = picked(lookup(query));
  const lexical = picked(routeTask(query,catalog,routingProfile,20,{discovery}));
  return ['external-browser','local-experience'].every(name => names.includes(name) === lexical.includes(name));
}));
check('Render is discoverable within deploy category', searchSkills('部署 Render',catalog,discovery,{family:'deployment-runtime'}).candidates[0]?.name==='render-deploy');
check('CodeQL is removed from database and discoverable within security analysis', !picked(browseSkills(catalog,discovery,{family:'database-schema',limit:20})).includes('codeql')
  && searchSkills('CodeQL 静态扫描',catalog,discovery,{family:'static-analysis'}).candidates[0]?.name==='codeql');
check('resume family lists only three complementary steps', JSON.stringify(picked(browseSkills(catalog,discovery,{family:'resume-career',limit:6}))) ===
  JSON.stringify(['ats-resume-formatting','career-profile-builder','resume-tailor']));
const taxonomyCli = findCli(['--list-taxonomy']);
check('taxonomy listing matches the canonical index and shows the reclassified options', taxonomyCli.status===0 && (() => {
  const t=JSON.parse(taxonomyCli.stdout);return t.skillCount===catalog.skills.length && t.groups.some(g=>g.family==='resume-career' && g.count===3);
})(),taxonomyCli.stderr);
check('explicit user order is respected in both entrypoints', (() => {
  const q='先部署到服务器，然后修复 FastAPI';
  const expected=['deployment-patterns','fastapi-patterns'];
  return JSON.stringify(picked(lookup(q)))===JSON.stringify(expected)
    && JSON.stringify(routeTask(q,catalog,routingProfile,20,{discovery}).workUnits.map(x=>x.owner.name))===JSON.stringify(expected);
})());
check('an old Skill mentioned in discussion is not a direct invocation', [
  ['这条 local-experience 规则过时了，先修 FastAPI','local-experience'],
  ['比较 external-browser 和内置浏览器','external-browser'],
].every(([q,n])=>!picked(lookup(q)).includes(n) && !picked(routeTask(q,catalog,routingProfile,20,{discovery})).includes(n)));
check('explicit named commands still work without dollar sign', picked(lookup('请调用 external-browser 检查现有 Edge')).includes('external-browser'));
check('create PPT before upload does not trigger upload-only shortcut', !isDirectBaiduUpload('把 PPT 做好后上传百度网盘'));
check('preflight specific workflow ranks ahead of broad suite', lookup('做一份文献综述').candidates[0]?.name==='literature-review');
check('preflight colloquial polishing request selects applicable Skill', lookup('去掉这封中文邮件的套话').candidates[0]?.name==='humanizer-zh');
check('preflight everyday browser work gets the route chooser on top', lookup('当前浏览器已登录 Edge，点击表单').candidates[0]?.name==='tool-session-optimizer');
const softwareBranches = ['产品设计', 'UI 设计', '前端开发', '后端开发', '运维', '测试'];
for (const routeName of ['软件开发能力', '软件能力开发', 'software-development']) {
  const found = lookup(routeName);
  const routed = routeTask(routeName, catalog, routingProfile, 20, { discovery });
  check(`software overview is not an invocation: ${routeName}`, found.status === 'overview' && routed.status === 'overview'
    && JSON.stringify(found.entry.branches.map(b => b.label)) === JSON.stringify(softwareBranches)
    && !found.candidates.length && !routed.candidates.length && !routed.workUnits.length);
}
const branchCli = findCli(['--query', '软件开发能力/前端开发']);
check('an exact branch opens its role and output without loading any Skill', branchCli.status === 0 && (() => {
  const result = JSON.parse(branchCli.stdout);
  return result.status === 'overview' && result.entry.parent === '软件开发能力' && result.entry.label === '前端开发'
    && result.entry.outputs.length > 0 && !result.candidates.length;
})(), branchCli.stderr);
const entryCli = findCli(['--list-capabilities']);
check('capability menu documents every domain and control entry, and examples resolve', entryCli.status === 0 && (() => {
  const entries = JSON.parse(entryCli.stdout).entries;
  const ids = new Set(entries.map(e => e.id));
  const known = new Set(catalog.skills.map(s => s.name));
  return ids.size === entries.length && [...catalog.domains, ...catalog.controlDomains, 'software-development'].every(id => ids.has(id))
    && entries.flatMap(e => [e, ...(e.branches ?? [])]).every(e => e.role && e.tasks.length
      && e.boundary && (e.skills ?? []).every(name => known.has(name)));
})(), entryCli.stderr);
check('specific work mentioning the overview is still a task, not a directory request',
  lookup('按软件开发能力分工，修复 Vue 3 后台 Pinia 状态').status !== 'overview'
    && routeTask('不需要软件开发能力目录，先修复 FastAPI 接口', catalog, routingProfile, 20, { discovery }).workUnits[0]?.owner.name === 'fastapi-patterns');
for (const [query, owner] of [
  ['现有小程序只改文字图标对齐，保留原白蓝风格', 'impeccable'],
  ['uni-app 微信小程序首页点击后进入空白页，排查编译和 DevTools 真机行为', 'wechat-miniprogram-engineering'],
  ['Spring Boot MySQL 接口重复提交，请修正事务和幂等性', 'springboot-engineering'],
  ['Node Express 服务端错误处理', 'backend-patterns'],
  ['单台京东云 Spring Boot 部署和健康检查，保留可回滚版本', 'deployment-patterns'],
]) check(`task before keyword: ${owner}`, lookup(query).candidates[0]?.name === owner);
const report = { passed: checks.filter((s) => s.passed).length, failed: checks.filter((s) => !s.passed).length,
  retrievalCases: cases.length, hitAt3: checks.slice(0, cases.length * 2).filter((s, i) => i % 2 === 0 && s.passed).length / cases.length,
  checks };
const index = process.argv.indexOf('--report');
if (index >= 0) fs.writeFileSync(process.argv[index + 1], JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
process.exitCode = report.failed ? 1 : 0;

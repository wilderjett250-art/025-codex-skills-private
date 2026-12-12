// Shared by the submit hook and the PowerShell entrypoint. No Skill bodies or tools run here.
const list = (value) => value == null ? [] : Array.isArray(value) ? value : [value];
const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const normalize = (value) => String(value ?? '').toLowerCase().trim();

// Directory navigation is not a work unit. Exact labels/IDs (or a subpath)
// opt into an overview; ordinary task sentences keep their normal routing.
export function capabilityOverview(query, discovery = {}, scope = {}) {
  if (['plane', 'domain', 'discipline', 'family'].some(key => scope[key])) return undefined;
  const [entryKey, branchKey, ...extra] = normalize(query).split(/[/／]/).map(normalize);
  if (!entryKey || extra.length || branchKey === '') return undefined;
  const matches = (item, key) => [item.id, item.label, ...list(item.aliases)].some(value => normalize(value) === key);
  const entry = list(discovery.capabilityEntries).find(item => matches(item, entryKey));
  if (!entry || branchKey === undefined) return entry;
  const branch = list(entry.branches).find(item => matches(item, branchKey));
  return branch && { ...branch, parent: entry.label };
}

export function hasTerm(text, term) {
  const value = normalize(term);
  if (!value) return false;
  // ASCII boundaries keep word out of password, java out of javascript, and ai out of email.
  // Chinese adjacency is intentional: "设计UI" and "FastAPI接口" remain searchable.
  const left = /^[a-z0-9_]/.test(value) ? '(?<![a-z0-9_+-])' : '';
  const right = /[a-z0-9_+#-]$/.test(value) ? '(?![a-z0-9_+#-])' : '';
  const pattern = new RegExp(left + escapeRegex(value) + right, 'g');
  const source = normalize(text);
  for (const match of source.matchAll(pattern)) {
    const prefix = source.slice(Math.max(0, match.index - 30), match.index);
    if (!/不$|(?:不要|不需要|无需|不用|暂不|别)[^，,。;；]{0,8}$|(?:do not|don't|without)\s+(?:use\s+|using\s+)?$/i.test(prefix)) return true;
  }
  return false;
}

// One policy for category browsing, ranked search and the optional lexical router.
export function createSkillPolicy(query, discovery = {}, options = {}) {
  const requested = normalize(query).replace(/^\$/, '');
  const exactName = discovery.redirects?.[requested] ?? requested;
  const excluded = new Set(discovery.excludeDefault ?? []);
  const named = (skill) => {
    if (normalize(skill.name) === exactName || hasTerm(query, `$${skill.name}`)) return true;
    if (!hasTerm(query, skill.name)) return false;
    return new RegExp(`(?:^|[^a-z0-9_])(?:使用|调用|请用|用|采用|invoke|use)\\s*[\u0060"“]?${escapeRegex(normalize(skill.name))}(?![a-z0-9_+-])`, 'i').test(query);
  };
  const withinScope = (skill) => ['plane', 'domain', 'discipline', 'family']
    .every(key => !options[key] || skill[key] === options[key]);
  const eligibility = (skill, { browse = false } = {}) => {
    if (!withinScope(skill)) return { status: 'hidden' };
    const entry = discovery.entries?.[skill.name] ?? {};
    const requestedByName = !browse && named(skill);
    // Never hide a whole category or override a user who explicitly named a Skill.
    if (!browse && !requestedByName && list(entry.skipWhen).some(rule =>
      list(rule.any).some(term => normalize(query).includes(normalize(term))) &&
      !list(rule.unless).some(term => hasTerm(query, term)))) return { status: 'hidden' };
    if (excluded.has(skill.name) && !requestedByName) return { status: 'hidden' };
    const explicit = requestedByName || list(entry.explicitTerms).some(term => hasTerm(query, term));
    const fallback = (entry.fallback === true || entry.fallbackOnly === true) && options.primaryRuntimeUnavailable === true;
    if (skill.allowImplicitInvocation === false && !explicit && !fallback) return { status: 'hidden' };
    const groups = [...(entry.requiresAny?.length ? [entry.requiresAny] : []), ...list(entry.requiresGroups)];
    const matchesConditions = groups.every(group => list(group).some(term => hasTerm(query, term)));
    const needsFallback = entry.fallbackOnly === true && !explicit && !fallback;
    const conditions = { ...(groups.length ? { anyOfPerGroup: groups } : {}),
      ...(entry.fallbackOnly ? { fallbackOnly: true } : {}) };
    const status = !requestedByName && ((!matchesConditions && !explicit) || needsFallback) ? 'conditional' : 'eligible';
    return { status, ...(Object.keys(conditions).length ? { conditions } : {}), ...(entry.boundary ? { boundary: entry.boundary } : {}) };
  };
  return { exactName, named, eligibility };
}

function clausesFor(prompt) {
  // A conservative lexical aid, not a semantic parser. Existing conversation still governs scope.
  return normalize(prompt).split(/[。！？!?;；\n]+|\.(?=\s|$)/).flatMap((sentence) => {
    const example = sentence.search(/比如|例如|举例|假设|for example/);
    const requested = example < 0 ? sentence : sentence.slice(0, example);
    return requested.split(/[，,]+/).map((part) => part.trim()).filter(Boolean);
  });
}

function matchesDefinition(text, definition) {
  const aliasHit = list(definition.aliases).some((alias) => hasTerm(text, alias));
  const groups = list(definition.aliasGroups);
  const groupedHit = groups.length > 0 && groups.every((group) => list(group).some((alias) => hasTerm(text, alias)));
  return (aliasHit || groupedHit) && !list(definition.excludeAliases).some((alias) => hasTerm(text, alias));
}

const reference = (skill) => Object.fromEntries(
  ['name', 'plane', 'domain', 'discipline', 'family', 'canonicalPath', 'source', 'skillPath'].map((key) => [key, String(skill[key] ?? '')]),
);

// An existing spreadsheet's ordinary formatting belongs to the native spreadsheet tool.
// A web grid, a macro or a conversion request still needs full selection.
export function directToolReason(prompt) {
  if (isDirectBaiduUpload(prompt)) return 'Use an available Baidu Netdisk upload tool and verify the destination.';
  const value = normalize(prompt);
  if (/(?:\bexcel|\.xlsx|电子表格|工作簿)/i.test(value) && /对齐|行高|列宽|数字格式|小数位|字体|改颜色/.test(value)
      && !/网页|后端|网站|小程序|前端|界面|组件|代码|宏|脚本|vba|ui|设计稿|生成|导出|转换|然后|接着|上传|下载|批量|教程|排错|修复/.test(value))
    return 'Use the available spreadsheet tool for existing cell formatting and verify the workbook.';
  return null;
}

// A narrow direct-tool case. Leave mixed operations, other platforms and named Skills to routing.
export function isDirectBaiduUpload(prompt) {
  const text = normalize(prompt);
  const destination = /百度网盘|baidu\s+netdisk/i;
  if (!destination.test(text)) return false;
  const transfer = /(?:上传|放进|放到|放入|存到|存进|存入|传到|传进|传上|备份到|拷到|保存到|移到|移入|转存到|传至|保存至)/;
  // A destination is required for implicit transfer verbs. Do not swallow downloads or mixed jobs.
  const directional = text.split(/[。！？!?；;\n]/).some(s => {
    const action = transfer.exec(s);
    return action && destination.test(s.slice(action.index + action[0].length));
  });
  if (!directional && !/上传|\bupload\b/i.test(text)) return false;
  if (/下载|取回|拉取|提取|从百度网盘|搬出|移动到本地|检索|查找|搜索|找一下|不要.{0,4}(?:放|传|存|移|拷)|(?:别|不用|无需|不必|禁止|不)(?:再)?(?:放|传|存|移|拷)/.test(text)) return false;
  if (/(?:不(?:要|用|必|需要)?|无需|别|禁止)\s*(?:再\s*)?(?:上传|upload)|\b(?:do not|don't|never)\s+upload\b/i.test(text)) return false;
  const withoutNegativeEdits = text.replace(/(?:不得|不要|不用|无需|不必|不需要|不会|别|禁止|不)\s*(?:做|进行)?\s*(?:任何\s*)?(?:修改|改动|更改|编辑|重做|重新制作|润色|美化|调整|优化|转换|转格式|改)|\b(?:do not|don't|never)\s+(?:edit|modify|convert)\b/gi, ' ');
  const pendingActions = withoutNegativeEdits.replace(/(?:制作|生成|创建|设计|编辑|修改|润色|压缩|打包|导出)好(?:的|了)/g, ' ');
  return !/(?:制作|生成|创建|设计|编辑|润色|美化|调整|优化|修改|改动|更改|重做|转换|改成|重新排版|压缩|打包|导出|渲染|播放|演示|修复|部署|排障|排查|失败|故障|出错|报错|诊断|脚本|自动化|批量|测试|分享|重命名|改名|删除|同步|替换|覆盖|新建|建个文件夹|建一个文件夹|剪辑|做成|另存为|转成|解压|加密|添加动画|加上动画|改一下|改完|整理内容|配色|转换格式)|做好后|做完后|做(?:一份|一套|一个|这份|这个)|\b(?:edit|modify|convert|create|repair|test|automate|share|rename|delete|sync|replace|overwrite)\b/i.test(pendingActions);
}

export function splitTaskSequence(prompt) {
  return String(prompt ?? '').split(/(?:然后|之后(?:再)?|完成后(?:再)?|修好后(?:再)?|修完后(?:再)?|接着|(?=再(?:部署|发布|验收))|\bthen\b)/i);
}

export function routeTask(prompt, catalog, profile, limit = 5, options = {}) {
  if (!Number.isInteger(limit) || limit < 1 || limit > 20) throw new Error('Limit must be an integer from 1 to 20');
  const entry = capabilityOverview(prompt, options.discovery, options);
  if (entry) {
    return { schemaVersion: 2, advisory: true, status: 'overview', entry, projectTypes: [], phases: [], domains: [],
      disciplines: [], families: [], routes: [], workUnits: [], accessSkills: [], controlSkills: [],
      candidateCount: 0, candidates: [], truncated: false };
  }
  const stages = splitTaskSequence(prompt);
  const clauses = clausesFor(prompt);
  const text = clauses.join('，');
  const namesFor = (definitions) => list(definitions).filter((d) => clauses.some((c) => matchesDefinition(c, d))).map((d) => d.name);
  const phases = namesFor(profile.phases);
  const policy = createSkillPolicy(prompt, options.discovery, options);
  const eligible = (skill) => policy.eligibility(skill).status === 'eligible';
  const skillMap = new Map();
  for (const skill of list(catalog.skills)) {
    if (skillMap.has(skill.name)) throw new Error(`Duplicate Skill name: ${skill.name}`);
    skillMap.set(skill.name, skill);
  }
  if (directToolReason(prompt) && ![...skillMap.values()].some(policy.named)) {
    return { schemaVersion: 2, advisory: true, status: 'no-match', projectTypes: [], phases: [], domains: [],
      disciplines: [], families: [], routes: [], workUnits: [], accessSkills: [], controlSkills: [],
      candidateCount: 0, candidates: [], truncated: false };
  }
  const getSkill = (name) => {
    const skill = skillMap.get(name);
    if (!skill) throw new Error(`Unknown routed Skill: ${name}`);
    return reference(skill);
  };
  const applies = (support) => (!list(support.whenPhases).length || list(support.whenPhases).some((p) => phases.includes(p)))
    && (!list(support.whenAliases).length || list(support.whenAliases).some((a) => hasTerm(text, a)));

  // Opt-in submit rules also serve metadata lookup. Their action, object and
  // exclusions live together in discovery-profile.json.
  const definitions = [...list(profile.routes), ...list(options.discovery?.promptHints)
    .filter(hint => hint.route)
    .map(({ skill, groups, exclude, route }) => ({
      ...route, ownerSkills: [skill], aliasGroups: groups, excludeAliases: exclude,
      excludePromptAliases: ['skill', 'skills', '技能'],
    }))];

  // Suppression is per clause: a screenshot task must not suppress a separate new-page request.
  const chosen = new Map();
  for (const [stage, fragment] of stages.entries()) {
    // Match a problem + context across adjacent clauses in a single sentence.
    // Do not combine an example or an independent later stage with this one.
    const fragments = fragment.split(/[。！？!?;；\n]+/);
    for (const sentence of fragments) {
      const clauses = clausesFor(sentence);
      const whole = clauses.join('，');
      const matchedRules = list(options.discovery?.actionRules).filter(rule =>
        matchesDefinition(whole, rule)
        && !list(rule.excludePromptAliases).some(a => normalize(whole).includes(normalize(a)))
        && skillMap.has(rule.ownerSkills[0]) && eligible(skillMap.get(rule.ownerSkills[0])));
      const dominated = new Set(matchedRules.flatMap(rule => list(rule.dominates)));
      for (const rule of matchedRules) {
        if (!dominated.has(rule.name) && !chosen.has(rule.name)) chosen.set(rule.name, {route:rule, stage});
      }
      for (const clause of clauses) {
        const matched = definitions.filter((r) => !dominated.has(r.name) && matchesDefinition(clause, r)
          && !list(r.excludePromptAliases).some((a) => hasTerm(text, a))
          && (!skillMap.has(r.ownerSkills?.[0]) || eligible(skillMap.get(r.ownerSkills[0]))));
        const matchedNames = new Set(matched.map((r) => r.name));
        for (const route of matched) {
          if (!chosen.has(route.name) && !list(route.suppressedByRoutes).some((name) => matchedNames.has(name))) {
            chosen.set(route.name, {route, stage});
          }
        }
      }
    }
  }
  const routes = [...chosen.values()].sort((a, b) => a.stage - b.stage
    || (a.route.sequence ?? 50) - (b.route.sequence ?? 50) || a.route.name.localeCompare(b.route.name)).map(x => x.route);
  const workUnits = [], accessSkills = [], controlSkills = [];
  const candidates = new Map();
  const order = { owner: 0, access: 1, control: 2, support: 3, candidate: 4 };
  const add = (skill, role, matched) => {
    const previous = candidates.get(skill.name);
    if (!previous || order[role] < order[previous.role]) {
      candidates.set(skill.name, { ...skill, role, matched, score: 100 - 10 * order[role] });
    }
  };
  for (const route of routes) {
    if (list(route.ownerSkills).length !== 1) throw new Error(`Route must have one owner: ${route.name}`);
    const owner = getSkill(route.ownerSkills[0]);
    const sameOwner = workUnits.find(unit => unit.owner.name === owner.name &&
      chosen.get(unit.route).stage === chosen.get(route.name).stage);
    const supports = list(route.supportingSkills).filter(applies).filter(s => !skillMap.has(s.name) || eligible(skillMap.get(s.name))).map((s) => getSkill(s.name));
    const kind = route.kind || 'capability';
    if (kind === 'capability') {
      if (sameOwner) {
        for (const support of supports) if (!sameOwner.supportingSkills.some(s=>s.name===support.name)) sameOwner.supportingSkills.push(support);
      } else workUnits.push({ route: route.name, plane: owner.plane, domain: owner.domain, discipline: owner.discipline,
        family: owner.family, owner, supportingSkills: supports });
      add(owner, 'owner', `route:${route.name}`);
    } else if (kind === 'access') {
      accessSkills.push(owner);
      add(owner, 'access', `route:${route.name}`);
    } else if (kind === 'control') {
      controlSkills.push(owner);
      add(owner, 'control', `route:${route.name}`);
    } else throw new Error(`Unknown route kind: ${kind}`);
    for (const support of supports) {
      if (support.plane === 'control') controlSkills.push(support);
      add(support, support.plane === 'control' ? 'control' : 'support', `support:${route.name}`);
    }
  }

  for (const skill of skillMap.values()) {
    if (!eligible(skill)) continue;
    const explicit = hasTerm(text, `$${skill.name}`);
    if (explicit || policy.named(skill)) add(reference(skill), 'candidate', 'explicit-name');
    // Do not fill a valid route with loosely related extras. Names like "design" are ordinary words.
    if (routes.length) continue;
    const alias = list(skill.aliases).find((a) => hasTerm(text, a));
    if (alias) add(reference(skill), 'candidate', `alias:${alias}`);
  }
  const all = [...candidates.values()].sort((a, b) => order[a.role] - order[b.role] || (a.role === 'owner' ? 0 : a.name.localeCompare(b.name)));
  const unique = (items) => [...new Map(items.map((item) => [item.name, item])).values()];
  const classified = [...workUnits.map(unit => unit.owner), ...accessSkills, ...controlSkills];
  const category = (key, hints) => [...new Set(classified.length ? classified.map(owner => owner[key]) : namesFor(hints))];
  return {
    schemaVersion: 2, advisory: true, status: all.length ? (routes.length ? 'matched' : 'candidates-only') : 'no-match',
    projectTypes: namesFor(profile.projectTypes), phases, domains: category('domain', [...list(profile.domains), ...list(profile.controlDomains)]),
    disciplines: category('discipline', profile.disciplines), families: category('family', profile.families),
    routes: routes.map((r) => r.name), workUnits, accessSkills: unique(accessSkills), controlSkills: unique(controlSkills),
    candidateCount: all.length, candidates: all.slice(0, limit).map((c, index) => ({ ...c, rank: index + 1 })),
    truncated: all.length > limit,
  };
}

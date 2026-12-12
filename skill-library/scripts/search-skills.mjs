// On-demand metadata search. Never reads Skill bodies, calls a model, or writes task history.
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { capabilityOverview, createSkillPolicy, directToolReason, routeTask, splitTaskSequence } from './route-core.mjs';

const segmenter = new Intl.Segmenter('zh', { granularity: 'word' });
const stop = new Set(['the','and','for','with','this','that','from','skill','skills','帮我','一下','一个','我们','这个','如何','怎么','需要','可以','进行','是否','什么','的','了','帮助','用户','已有']);
const normalize = (s) => String(s ?? '').normalize('NFKC').toLowerCase();
function positiveDescription(text) {
  return String(text ?? '').split(/(?<=[.!?。！？;；])\s*/)
    .filter((part) => !/^\s*(?:not\b|do not\b|don't\b|does not\b|not for\b|不用于|不要用于|并非用于)/i.test(part))
    .join(' ');
}
function tokens(text) {
  const normalized = normalize(text);
  const segmented = [...segmenter.segment(normalized)].filter((s) => s.isWordLike)
    .map((s) => s.segment).filter((s) => s.length > 1 && !stop.has(s));
  // Segmenter does not consistently preserve specialist Chinese compounds such as
  // "漫剧" or "达芬奇". Add adjacent CJK pairs as retrieval terms without loading
  // any Skill bodies. This improves multilingual lookup while keeping normal
  // token matching and the bounded top-k result unchanged.
  const cjkBigrams = [];
  for (const run of normalized.match(/[\u3400-\u9fff]{2,}/gu) ?? []) {
    for (let index = 0; index < run.length - 1; index += 1) {
      const term = run.slice(index, index + 2);
      if (!stop.has(term)) cjkBigrams.push(term);
    }
  }
  return [...new Set([...segmented, ...cjkBigrams])];
}
const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, ''));
export function readRoutingProfile(catalogPath) {
  const file = path.join(path.dirname(catalogPath), 'routing-profile.json');
  return fs.existsSync(file) ? readJson(file) : undefined;
}

function response(query, candidates, limit, next) {
  return { schemaVersion: 1, advisory: true, query, status: candidates.length ? 'candidates-only' : 'no-match',
    candidateCount: candidates.length, candidates: candidates.slice(0, limit), next };
}

export function browseSkills(catalog, discovery = {}, options = {}) {
  const limit = options.limit ?? 3;
  if (!Number.isInteger(limit) || limit < 1 || limit > 20) throw new Error('Limit must be 1..20');
  if (!options.discipline && !options.family) throw new Error('Choose a discipline or family before browsing Skills');
  // Inspect descriptions in a known capability area without ranking word overlap.
  const policy = createSkillPolicy(options.query ?? '', discovery, options);
  const candidates = catalog.skills.map(skill => ({skill, state: policy.eligibility(skill, { browse: true })}))
    .filter(({state}) => state.status !== 'hidden')
    .map(({skill: {name, trigger, skillPath, canonicalPath, source}, state}) => ({name, description: trigger,
      path: skillPath, canonicalPath, source, eligibility: state.status,
      ...(state.conditions ? {conditions: state.conditions} : {}), ...(state.boundary ? {boundary: state.boundary} : {})}))
    .sort((a,b) => a.name.localeCompare(b.name));
  const offset = options.offset ?? 0;
  if (!Number.isSafeInteger(offset) || offset < 0 || (offset && offset >= candidates.length))
    throw new Error('Use a valid zero-based browse offset from nextOffset');
  const page = candidates.slice(offset, offset + limit);
  const nextOffset = offset + page.length < candidates.length ? offset + page.length : null;
  return { schemaVersion: 1, advisory: true, mode: 'browse', candidateCount: candidates.length,
    offset, nextOffset, truncated: nextOffset !== null, candidates: page,
    next: nextOffset !== null ? 'More descriptions available. Continue with --offset ' + nextOffset + ' or refine this family.'
      : 'Choose by task and conditions. A conditional Skill requires its stated prerequisites.' };
}

export function searchSkills(query, catalog, discovery = {}, options = {}) {
  const limit = options.limit ?? 3;
  if (!Number.isInteger(limit) || limit < 1 || limit > 20) throw new Error('Limit must be 1..20');
  const entry = capabilityOverview(query, discovery, options);
  if (entry) return {
    ...response(query, [], limit, '目录只说明分工。具体任务按当前目标和平台选择专项。'),
    status: 'overview', entry,
  };
  const policy = createSkillPolicy(query, discovery, options);
  const { exactName } = policy;
  const queryTokens = [...new Set(tokens(query))];
  const anyNamed = catalog.skills.some(policy.named);
  const direct = !anyNamed && directToolReason(query);
  if (direct) return { ...response(query, [], limit, direct), directTool: true };
  const eligible = catalog.skills.filter(skill => policy.eligibility(skill).status === 'eligible');
  if (anyNamed) {
    const explicit = eligible.filter(policy.named);
    if (explicit.length) return response(query, explicit.map(s => ({
      name:s.name, description:s.trigger, path:s.skillPath, canonicalPath:s.canonicalPath, source:s.source,
      ...(discovery.entries?.[s.name]?.boundary ? {boundary:discovery.entries[s.name].boundary} : {}),
      exact:s.name===exactName, matched:[], score:100
    })), limit, 'Explicitly requested. Apply scope, tools and platform requirements.');
  }
  // Prefer a curated single-task route with a clear action/object match, or an
  // ordered pair of known work units. Explicit names and scoped lookups still win.
  if ((options.routingProfile || discovery.actionRules?.length) && !anyNamed && !options.plane && !options.domain && !options.discipline && !options.family) {
    const sequenced = splitTaskSequence(query).filter(stage => stage.trim()).length > 1;
    const profile = options.routingProfile ?? {routes: []};
    const routes = sequenced ? profile.routes : (profile.routes ?? []).filter(route => route.preferForSearch === true);
    const units = (routes?.length || discovery.actionRules?.length)
      ? routeTask(query, catalog, { ...profile, routes }, 20, { ...options, discovery }).workUnits
      : [];
    const byName = new Map(eligible.map((skill) => [skill.name, skill]));
    const owners = [...new Set(units.map(({owner}) => owner.name))];
    if ((sequenced ? owners.length > 1 : owners.length === 1) && owners.every((name) => byName.has(name))) {
      return response(query, owners.map((name) => {
        const s = byName.get(name);
        return { name, description: s.trigger, path: s.skillPath, canonicalPath: s.canonicalPath, source: s.source,
          ...(discovery.entries?.[name]?.boundary ? {boundary: discovery.entries[name].boundary} : {}),
          score: 100, matched: [], exact: false, route: units.find(({owner}) => owner.name === name).route };
      }), limit, 'These work units are advisory. Load the owner of the current step only and verify task scope before execution.');
    }
  }
  const docs = eligible.map((skill) => {
    const terms = discovery.entries?.[skill.name]?.terms ?? [];
    const descriptions = new Set([skill.trigger, skill.searchDescription].filter(Boolean));
    const descriptionTerms = [...new Set([...descriptions].flatMap(text => tokens(positiveDescription(text))))];
    const weighted = [...tokens(skill.name), ...tokens(skill.name), ...descriptionTerms,
        ...tokens(terms.join(' ')), ...tokens(terms.join(' ')), ...tokens((skill.aliases ?? []).join(' '))];
      const frequencies = new Map();
      for (const term of weighted) frequencies.set(term, (frequencies.get(term) ?? 0) + 1);
      return { skill, frequencies, length: weighted.length };
    });
  const averageLength = docs.reduce((total, d) => total + d.length, 0) / (docs.length || 1) || 1;
  const frequency = new Map(queryTokens.map((term) => [term, docs.filter((d) => d.frequencies.has(term)).length]));
  let ranked = docs.map(({ skill, frequencies, length }) => {
    const matched = queryTokens.filter((term) => frequencies.has(term));
    let score = 0;
    for (const term of matched) {
      const tf = frequencies.get(term), df = frequency.get(term);
      const idf = Math.log(1 + (docs.length - df + 0.5) / (df + 0.5));
      score += idf * (tf * 2.2) / (tf + 1.2 * (0.25 + 0.75 * length / averageLength));
    }
    const exact = normalize(skill.name) === exactName;
    if (exact) score += 100;
    return { name: skill.name, description: skill.trigger, path: skill.skillPath,
      canonicalPath: skill.canonicalPath, source: skill.source,
      ...(discovery.entries?.[skill.name]?.boundary ? {boundary: discovery.entries[skill.name].boundary} : {}),
      score: Math.round(score * 100) / 100, matched, exact };
  }).filter((s) => s.score > 0).sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
  // An exact name is a lookup, not a request for other vaguely similar workflows.
  if (ranked.some((s) => s.exact)) ranked = ranked.filter((s) => s.exact);
  return { schemaVersion: 1, advisory: true, query, status: ranked.length ? 'candidates-only' : 'no-match',
    candidateCount: ranked.length, candidates: ranked.slice(0, limit),
    next: ranked.length ? 'Compare descriptions with the actual task and platform before loading one current-stage owner.'
      : 'Rephrase once with task + object + platform when a specialist is needed; otherwise continue with available capabilities.' };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const request = JSON.parse(fs.readFileSync(0, 'utf8').replace(/^\uFEFF/, ''));
    const catalog = readJson(request.catalogPath), discovery = readJson(request.discoveryPath);
    process.stdout.write(JSON.stringify(searchSkills(request.query, catalog, discovery, { ...request.options, routingProfile: readRoutingProfile(request.catalogPath) }))
      .replace(/[^\x00-\x7f]/g, (character) => `\\u${character.charCodeAt(0).toString(16).padStart(4, '0')}`));
  } catch (error) { process.stderr.write(`Skill search failed: ${error.message}\n`); process.exitCode = 1; }
}

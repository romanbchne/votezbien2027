/*
 * Exploration for docs/phase-3-methodology-proposal.md.
 * These models are compared offline; scoring.js is deliberately untouched.
 */
const { DIMENSIONS, DIM_KEYS, PARTIES } = require('../data.js');

const formulas = {
  legacy: (u, p) => 1 - Math.abs(u - p) / 4,
  directional: (u, p) => 0.5 + (u * p) / 8,
  hybrid: (u, p) => 0.5 * (1 - Math.abs(u - p) / 4) + 0.5 * (0.5 + (u * p) / 8)
};

function rank(profile, formula, weightsOverride) {
  return PARTIES.map(party => {
    let sum = 0, weight = 0;
    for (const dim of DIM_KEYS) {
      const position = party.positions?.[dim];
      const user = profile[dim];
      if (typeof position !== 'number' || typeof user !== 'number') continue;
      const w = weightsOverride?.[dim] ?? DIMENSIONS[dim].weight;
      sum += formula(user, position) * w;
      weight += w;
    }
    const knownDims = DIM_KEYS.filter(k => typeof party.positions?.[k] === 'number' && typeof profile[k] === 'number').length;
    return { id: party.id, short: party.short, score: knownDims >= 4 && weight ? sum / weight : null, knownDims };
  }).filter(x => x.score !== null).sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
}

function topSet(ranked) {
  if (!ranked.length) return [];
  const top = ranked[0].score;
  return ranked.filter(x => Math.abs(x.score - top) < 1e-10).map(x => x.short);
}

function best3(ranked) {
  return ranked.slice(0, 3).map(x => `${x.short} ${(x.score * 100).toFixed(1)}%`).join(', ');
}

const archetypes = {
  neutral: Object.fromEntries(DIM_KEYS.map(k => [k, 0])),
  left: Object.fromEntries(DIM_KEYS.map(k => [k, -2])),
  right: Object.fromEntries(DIM_KEYS.map(k => [k, 2])),
  composite: { eco: -1.5, soc: -1, auth: 1.5, europe: -1, immig: 1, ecology: -2 }
};

const result = { formulas: {}, archetypes: {}, partyClones: {}, random: {} };
for (const [name, formula] of Object.entries(formulas)) {
  result.formulas[name] = {
    neutralRange: (() => {
      const values = rank(archetypes.neutral, formula).map(x => x.score * 100);
      return { min: Math.min(...values), max: Math.max(...values), top: best3(rank(archetypes.neutral, formula)) };
    })()
  };
  result.archetypes[name] = Object.fromEntries(Object.entries(archetypes).map(([profileName, profile]) => [profileName, best3(rank(profile, formula))]));
  let selfTop = 0;
  for (const party of PARTIES) {
    const profile = Object.fromEntries(DIM_KEYS.map(k => [k, party.positions?.[k]]));
    const tops = topSet(rank(profile, formula));
    if (tops.includes(party.short)) selfTop++;
  }
  result.partyClones[name] = { topForOwnProfile: selfTop, count: PARTIES.length };
}

let state = 0x5eed1234;
const random = () => {
  state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
  return state / 0x100000000;
};
const winnerCounts = Object.fromEntries(Object.keys(formulas).map(k => [k, {}]));
let hybridChangedTop = 0;
let totalTiedTop = 0;
const n = 10000;
for (let i = 0; i < n; i++) {
  const profile = Object.fromEntries(DIM_KEYS.map(k => [k, Math.floor(random() * 5) - 2]));
  const rankings = Object.fromEntries(Object.entries(formulas).map(([name, fn]) => [name, rank(profile, fn)]));
  const legacyTop = topSet(rankings.legacy);
  const hybridTop = topSet(rankings.hybrid);
  if (legacyTop.length > 1 || hybridTop.length > 1) totalTiedTop++;
  if (legacyTop.length !== hybridTop.length || legacyTop.some(id => !hybridTop.includes(id))) hybridChangedTop++;
  for (const name of Object.keys(formulas)) {
    const top = topSet(rankings[name]);
    for (const short of top) winnerCounts[name][short] = (winnerCounts[name][short] || 0) + 1 / top.length;
  }
}
result.random = { profiles: n, note: 'Partis avec moins de 4 dimensions documentées exclus comme dans scoring.js.', topSharePercent: Object.fromEntries(Object.entries(winnerCounts).map(([name, counts]) => [name, Object.fromEntries(Object.entries(counts).map(([party, count]) => [party, +(count / n * 100).toFixed(2)]))])), hybridChangedTopPercent: +(hybridChangedTop / n * 100).toFixed(2), profilesWithTiePercent: +(totalTiedTop / n * 100).toFixed(2) };

const sensitivityRuns = 1000;
result.weightSensitivity = {};
for (const [name, formula] of Object.entries(formulas)) {
  result.weightSensitivity[name] = {};
  for (const [profileName, profile] of Object.entries(archetypes)) {
    const baselineTop = topSet(rank(profile, formula));
    let unchanged = 0;
    for (let i = 0; i < sensitivityRuns; i++) {
      const weights = Object.fromEntries(DIM_KEYS.map(k => [k, DIMENSIONS[k].weight * (0.8 + random() * 0.4)]));
      const changedTop = topSet(rank(profile, formula, weights));
      if (baselineTop.length === changedTop.length && baselineTop.every(id => changedTop.includes(id))) unchanged++;
    }
    result.weightSensitivity[name][profileName] = +(unchanged / sensitivityRuns * 100).toFixed(1);
  }
}
result.weightSensitivity.runsPerProfile = sensitivityRuns;

console.log(JSON.stringify(result, null, 2));


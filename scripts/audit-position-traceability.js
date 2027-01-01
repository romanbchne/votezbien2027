/* Inventory legacy and migrated position records. --strict is intended to
 * become the CI gate once every retained non-null position is migrated. */
const { PARTIES, DEPARTAGE } = require('../data.js');

const validTypes = new Set(['programme', 'communique', 'vote', 'declaration', 'presse']);
const isoDate = /^\d{4}-\d{2}-\d{2}$/;
const failures = [];
let coded = 0;
let fractional = 0;
let notes = 0;
let migrated = 0;
const questionRows = [];
const partyRows = [];

function valueFor(question, partyId) {
  const record = question.positionRecords?.[partyId];
  if (record && typeof record === 'object') return { record, value: record.value, migrated: true };
  const legacyValue = question.stances?.[partyId];
  return { record: null, value: legacyValue, migrated: false };
}
function isCoded(value) {
  return typeof value === 'number' || (Array.isArray(value) && value.length > 0);
}

for (const question of DEPARTAGE) {
  let qCoded = 0, qFractional = 0, qNotes = 0, qMigrated = 0;
  for (const party of PARTIES) {
    const item = valueFor(question, party.id);
    const record = item.record;
    const value = item.value;
    if (!isCoded(value)) continue;
    coded++;
    qCoded++;
    if (typeof value === 'number' && !Number.isInteger(value)) { fractional++; qFractional++; }
    if (record) migrated++;
    else if (question.stanceNotes?.[party.id]) { notes++; qNotes++; }
    if (record) {
      qMigrated++;
      const optionPositions = new Set((question.options || []).map(option => option.pos));
      if (typeof value === 'number' && (!Number.isFinite(value) || !optionPositions.has(Math.floor(value)) || !optionPositions.has(Math.ceil(value)))) {
        failures.push(`${question.id}.${party.id}: value hors échelle`);
      }
      if (Array.isArray(value) && (!value.length || value.some(optionPos => !optionPositions.has(optionPos)) || new Set(value).size !== value.length)) {
        failures.push(`${question.id}.${party.id}: ensemble catégoriel invalide`);
      }
      if (!record.sourceUrl) failures.push(`${question.id}.${party.id}: sourceUrl absent`);
      if (!validTypes.has(record.sourceType)) failures.push(`${question.id}.${party.id}: sourceType invalide`);
      if (!isoDate.test(record.sourceDate || '')) failures.push(`${question.id}.${party.id}: sourceDate absente ou invalide`);
      if (!isoDate.test(record.checkedOn || '')) failures.push(`${question.id}.${party.id}: checkedOn absent ou invalide`);
      if (!record.confidence || !['explicite', 'deduite'].includes(record.confidence)) failures.push(`${question.id}.${party.id}: confidence absente ou invalide`);
      if (!record.excerpt || record.excerpt.trim().split(/\s+/).length >= 15) failures.push(`${question.id}.${party.id}: excerpt absent ou de 15 mots ou plus`);
    } else failures.push(`${question.id}.${party.id}: valeur héritée sans enregistrement de source individuel`);
  }
  questionRows.push({ id: question.id, coded: qCoded, fractional: qFractional, notes: qNotes, migrated: qMigrated });
}

for (const party of PARTIES) {
  const values = DEPARTAGE.map(q => valueFor(q, party.id));
  partyRows.push({
    id: party.id,
    short: party.short,
    coded: values.filter(x => isCoded(x.value)).length,
    fractional: values.filter(x => typeof x.value === 'number' && !Number.isInteger(x.value)).length,
    migrated: values.filter(x => x.migrated && isCoded(x.value)).length
  });
}

const report = {
  detailedQuestions: DEPARTAGE.length,
  parties: PARTIES.length,
  coded,
  fractional,
  notesOnLegacyValues: notes,
  migrated,
  traceabilityFailures: failures.length,
  questionRows,
  partyRows,
  failures: process.argv.includes('--strict') ? failures : failures.slice(0, 25)
};
console.log(JSON.stringify(report, null, 2));
if (process.argv.includes('--strict') && failures.length) process.exitCode = 1;


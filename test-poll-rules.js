'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = __dirname;
const PollRules = require('./poll-rules.js');
const dataSource = fs.readFileSync(path.join(root, 'data.js'), 'utf8');
const context = { module: { exports: {} }, exports: {} };
vm.runInNewContext(dataSource + '\nmodule.exports = { POLLS };', context, { filename: 'data.js' });
const { POLLS } = context.module.exports;

function assertEmbargoed(iso, expected, label) {
  assert.equal(PollRules.isEmbargoed(new Date(iso)), expected, label + ' (' + iso + ')');
}

// Paris local-time boundaries: Saturday 00:00 begins the blackout.
assertEmbargoed('2027-04-09T21:59:59Z', false, 'first-round eve before midnight');
assertEmbargoed('2027-04-09T22:00:00Z', true, 'first-round eve at midnight');
assertEmbargoed('2027-04-11T17:59:59Z', true, 'first-round election day before polls close');
assertEmbargoed('2027-04-11T22:00:00Z', false, 'first-round blackout ends at local Monday midnight');
assertEmbargoed('2027-04-23T21:59:59Z', false, 'second-round eve before midnight');
assertEmbargoed('2027-04-23T22:00:00Z', true, 'second-round eve at midnight');
assertEmbargoed('2027-04-25T17:59:59Z', true, 'second-round election day before polls close');
assertEmbargoed('2027-04-25T22:00:00Z', false, 'second-round blackout ends at local Monday midnight');
assertEmbargoed('2027-04-05T12:00:00Z', false, 'ordinary date');

assert.equal(POLLS.waves.length, 14, 'expected all 14 published survey entries');
for (const wave of POLLS.waves) {
  assert.ok(wave.institute, wave.id + ': institute missing');
  assert.ok(wave.sponsor, wave.id + ': sponsor missing');
  assert.ok(wave.terrain, wave.id + ': field dates missing');
  assert.ok(wave.sampleLabel, wave.id + ': sample size missing');
  assert.ok(wave.marginNote, wave.id + ': margin note missing');
  assert.ok(Array.isArray(wave.marginRange) && wave.marginRange.length === 2 && wave.marginRange.every(Number.isFinite), wave.id + ': margin envelope missing');
  assert.ok(wave.questionNote, wave.id + ': question or notice reference missing');
  assert.match(wave.notice, /^https:\/\/commission-des-sondages\.fr\/files\/notices\//, wave.id + ': expected official notice URL');
}
for (const duel of POLLS.secondRoundDuels) {
  assert.ok(duel.detail.length, duel.duel + ': no supporting survey details');
  for (const item of duel.detail) {
    assert.match(item.notice, /^https:\/\/(?:www\.)?commission-des-sondages\.fr\/files\/notices\//, duel.duel + ': non-official notice URL');
  }
}

console.log('Règles de période testées aux limites de minuit à Paris; les 14 fiches et notices officielles des duels ont les champs requis.');


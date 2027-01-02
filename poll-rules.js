(function (root) {
  'use strict';

  // Article 11: mask from 00:00 on Saturday before each round through all of
  // Sunday. Masking the full election day is conservative; reopening after
  // the last metropolitan polling station closes would need a verified cutoff.
  const ELECTION_DAYS = Object.freeze(['2027-04-11', '2027-04-25']);
  const EMBARGO_DAYS = new Set(ELECTION_DAYS.flatMap(function (day) {
    const noonUtc = new Date(day + 'T12:00:00Z');
    const previous = new Date(noonUtc.getTime() - 24 * 60 * 60 * 1000);
    return [day, previous.toISOString().slice(0, 10)];
  }));

  function parisDateKey(date) {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(date instanceof Date ? date : new Date(date));
    const values = Object.fromEntries(parts.map(function (part) { return [part.type, part.value]; }));
    return values.year + '-' + values.month + '-' + values.day;
  }

  function isEmbargoed(date) {
    return EMBARGO_DAYS.has(parisDateKey(date));
  }

  const api = Object.freeze({ isEmbargoed: isEmbargoed, parisDateKey: parisDateKey });
  root.PollRules = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);


const { test } = require('node:test');
const assert = require('node:assert/strict');
const { toEvents } = require('./scrapeEvents');

test('imports home games with full opponent names and exact start times', () => {
  const games = [
    { homeTeam: { abbrev: 'SEA' }, awayTeam: { abbrev: 'CGY' }, startTimeUTC: '2026-09-22T02:00:00Z' },
    { homeTeam: { abbrev: 'CGY' }, awayTeam: { placeName: { default: 'Vancouver' }, commonName: { default: 'Canucks' } }, startTimeUTC: '2026-10-04T02:00:00Z' },
    { homeTeam: { abbrev: 'CGY' }, awayTeam: { placeName: { default: 'Seattle' }, commonName: { default: 'Kraken' } }, startTimeUTC: '2026-09-21T00:00:00Z' },
  ];
  assert.deepEqual(toEvents({ games }), [
    { datetime: '2026-09-21T00:00:00.000Z', opponent: 'Seattle Kraken' },
    { datetime: '2026-10-04T02:00:00.000Z', opponent: 'Vancouver Canucks' },
  ]);
});
test('rejects an upstream error instead of saving malformed events', () => {
  assert.throws(() => toEvents({ error: 'unavailable' }), /games array/);
  assert.throws(() => toEvents({ games: [{ homeTeam: { abbrev: 'CGY' }, startTimeUTC: 'bad-date' }] }), /opponent or start time/);
});

// Preserve the schedule import format while using the NHL's current JSON feed.
function toEvents(schedule) {
  if (!Array.isArray(schedule.games)) throw new Error('NHL schedule has no games array');
  return schedule.games
    .filter(game => game.homeTeam?.abbrev === 'CGY' && game.startTimeUTC)
    .map(game => {
      const opponent = [game.awayTeam?.placeName?.default, game.awayTeam?.commonName?.default].filter(Boolean).join(' ');
      const datetime = new Date(game.startTimeUTC);
      if (!opponent || Number.isNaN(datetime.getTime())) throw new Error('NHL game is missing its opponent or start time');
      return { datetime: datetime.toISOString(), opponent };
    })
    .sort((a, b) => a.datetime.localeCompare(b.datetime));
}
async function scrapeEvents(year) {
  const seasonYear = Number(year);
  if (!Number.isInteger(seasonYear) || seasonYear < 1900 || seasonYear > 2200) throw new Error('Invalid season year');
  const response = await fetch(`https://api-web.nhle.com/v1/club-schedule-season/CGY/${seasonYear}${seasonYear + 1}`, { signal: AbortSignal.timeout(10000) });
  if (!response.ok) throw new Error(`NHL schedule request failed (${response.status})`);
  return toEvents(await response.json());
}
module.exports = scrapeEvents;
module.exports.toEvents = toEvents;

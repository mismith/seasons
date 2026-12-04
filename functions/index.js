const { onRequest } = require('firebase-functions/v2/https');
const { requiresRole } = require('firebase-functions/v2');
const scrapeEvents = require('./scrapeEvents');

requiresRole('roles/logging.logWriter');
exports.seasonsScrapeEvents = onRequest({ region: 'us-central1', cpu: 'gcf_gen1', maxInstances: 2, timeoutSeconds: 30, invoker: 'public' }, async (req, res) => {
  const year = req.query.year || new Date().getFullYear();
  if (!/^\d{4}$/.test(String(year))) return res.status(400).json({ error: 'Invalid season year' });
  try {
    return res.json(await scrapeEvents(year));
  } catch (error) {
    console.error('Schedule import failed:', error.message);
    return res.status(502).json({ error: 'Schedule is temporarily unavailable' });
  }
});

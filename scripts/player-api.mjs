// Run behind HTTPS on a host with a stable, allowlisted outbound IP.
import http from 'node:http';
const {
  COC_TOKEN,
  PORT = 8787,
  PORTFOLIO_ORIGIN = 'https://sudotron.github.io',
} = process.env;
if (!COC_TOKEN) throw Error('Set COC_TOKEN in the server environment');
let budget = 40;
setInterval(() => (budget = 40), 60000).unref();
http
  .createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost'),
      tag = (url.searchParams.get('tag') || '').replace(/^#/, '').toUpperCase();
    const send = (status, value = {}) => {
      res.writeHead(status, {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': PORTFOLIO_ORIGIN,
        'X-Content-Type-Options': 'nosniff',
      });
      res.end(JSON.stringify(value));
    };
    if (
      req.method !== 'GET' ||
      url.pathname !== '/player' ||
      !/^([0289PYLQGRJCUV]{3,15})$/.test(tag)
    )
      return send(400);
    if (req.headers.origin !== PORTFOLIO_ORIGIN) return send(403);
    if (budget-- <= 0) return send(429);
    try {
      const r = await fetch(
        'https://api.clashofclans.com/v1/players/%23' + tag,
        {
          headers: { Authorization: 'Bearer ' + COC_TOKEN },
          signal: AbortSignal.timeout(6500),
          redirect: 'error',
        },
      );
      if (!r.ok) return send(r.status === 404 ? 404 : 502);
      const { name, townHallLevel, trophies, donations, warStars, clan } =
        await r.json();
      send(200, {
        name,
        townHallLevel,
        trophies,
        donations,
        warStars,
        clan: clan?.name || 'No clan',
      });
    } catch {
      send(502);
    }
  })
  .listen(Number(PORT));

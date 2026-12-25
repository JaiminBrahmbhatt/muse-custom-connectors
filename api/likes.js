// Shared like counts, stored in the Redis database connected to this Vercel project.
// GET returns {"counts": {"jellyfin": 3}}. POST {"id", "visitor", "on"} adds or removes one like.
// With no database connected it answers 503 and the website hides likes.
const crypto = require('node:crypto');
const catalog = require('../catalog.json');

const ids = new Set(catalog.connectors.map(c => c.id));
const base = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const CHANGES_PER_HOUR = 60;

async function redis(...commands) {
  const r = await fetch(`${base}/pipeline`, {
    method: 'POST', headers: {Authorization: `Bearer ${token}`}, body: JSON.stringify(commands),
  });
  if (!r.ok) throw new Error(`redis ${r.status}`);
  return (await r.json()).map(x => { if (x.error) throw new Error(x.error); return x.result; });
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!base || !token) return res.status(503).json({error: 'Likes are not set up yet.'});
  try {
    if (req.method === 'GET') {
      // One command per visit, however many connectors there are.
      const [flat] = await redis(['HGETALL', 'likes']);
      const counts = {};
      for (let i = 0; i < flat.length; i += 2) if (ids.has(flat[i])) counts[flat[i]] = Number(flat[i + 1]);
      return res.status(200).json({counts});
    }
    if (req.method !== 'POST') { res.setHeader('Allow', 'GET, POST'); return res.status(405).json({error: 'Use GET or POST.'}); }

    const {id, visitor, on} = req.body || {};
    if (!ids.has(id) || !/^[0-9a-f-]{36}$/.test(visitor) || typeof on !== 'boolean') {
      return res.status(400).json({error: 'Unknown connector or visitor.'});
    }
    // The address is only kept as a keyed hash, for an hour, to slow down vote stuffing.
    const ip = String(req.headers['x-real-ip'] || '');
    const key = `rate:${crypto.createHmac('sha256', token).update(ip).digest('hex').slice(0, 24)}`;
    const [, tries] = await redis(['SET', key, 0, 'EX', 3600, 'NX'], ['INCR', key]);
    if (tries > CHANGES_PER_HOUR) return res.status(429).json({error: 'Too many changes. Try again later.'});

    const [, count] = await redis([on ? 'SADD' : 'SREM', `likes:${id}`, visitor], ['SCARD', `likes:${id}`]);
    await redis(['HSET', 'likes', id, count]); // the total each visit reads
    return res.status(200).json({id, count});
  } catch (e) {
    console.error(e);
    return res.status(502).json({error: 'Likes are unavailable right now.'});
  }
};

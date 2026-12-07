const WINDOW_MS = 15 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((stamp) => now - stamp < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);

  if (hits.size > 500) {
    for (const [key, stamps] of hits) {
      if (!stamps.some((stamp) => now - stamp < WINDOW_MS)) hits.delete(key);
    }
  }

  return recent.length > MAX_PER_WINDOW;
}

function clean(value, limit) {
  return typeof value === 'string' ? value.trim().slice(0, limit) : '';
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  // Same-origin only: the endpoint should never work as an open mail relay.
  const origin = req.headers.origin;
  const host = req.headers.host;
  if (origin && host) {
    let originHost;
    try {
      originHost = new URL(origin).host;
    } catch {
      return res.status(403).json({ error: 'Invalid origin.' });
    }
    if (originHost !== host) {
      return res.status(403).json({ error: 'This endpoint only accepts messages from the portfolio.' });
    }
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error: 'Contact delivery is not configured yet.',
      code: 'not_configured',
    });
  }

  const ip =
    (req.headers['x-forwarded-for'] || '').split(',')[0].trim() ||
    req.socket?.remoteAddress ||
    'unknown';

  if (isRateLimited(ip)) {
    return res.status(429).json({ error: 'Too many messages. Try again in a few minutes.' });
  }

  let body = req.body ?? {};
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body || '{}');
    } catch {
      body = {};
    }
  }
  const name = clean(body.name, 120).replace(/\s+/g, ' ');
  const email = clean(body.email, 200).replace(/\s+/g, '');
  const message = clean(body.message, 5000);

  // Hidden honeypot field — bots fill it, people never see it.
  if (clean(body.company, 200)) {
    return res.status(200).json({ ok: true });
  }

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Please include your name, a valid email and a message.' });
  }

  const to = process.env.CONTACT_TO || 'ebubepeter919@gmail.com';
  const from = process.env.CONTACT_FROM || 'Ebube Peter <onboarding@resend.dev>';

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `New project enquiry — ${name}`,
        text: `${message}\n\n— ${name}\n${email}`,
      }),
    });

    if (!response.ok) {
      const detail = await response.text().catch(() => '');
      console.error('Resend rejected the message:', response.status, detail.slice(0, 300));
      return res.status(502).json({ error: 'The mail service rejected the message.' });
    }

    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error('Contact delivery failed:', error);
    return res.status(502).json({ error: 'The message could not be delivered.' });
  }
}

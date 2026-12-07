const ENV_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
const API_BASE = ENV_BASE;

const EMAILJS = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || '',
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '',
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '',
};

const emailjsConfigured = Boolean(EMAILJS.serviceId && EMAILJS.templateId && EMAILJS.publicKey);

export class ContactError extends Error {
  constructor(message, code = 'failed') {
    super(message);
    this.name = 'ContactError';
    this.code = code;
  }
}

/**
 * Delivery order: your own API, then EmailJS, then the same-origin
 * `/api/contact` function. Nothing calls `localhost` from a deployed build.
 */
export const contactTransport = API_BASE ? 'api' : emailjsConfigured ? 'emailjs' : 'function';

async function sendViaApi({ name, email, message }) {
  const res = await fetch(`${API_BASE}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, message }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new ContactError(data.error || 'Failed to send message.');
  return data;
}

async function sendViaEmailJs({ name, email, message }) {
  const { default: emailjs } = await import('@emailjs/browser');
  const result = await emailjs.send(
    EMAILJS.serviceId,
    EMAILJS.templateId,
    { from_name: name, reply_to: email, message, to_name: 'Ebube Peter' },
    { publicKey: EMAILJS.publicKey }
  );
  if (result.status !== 200) throw new ContactError('The mail service rejected the message.');
  return result;
}

async function sendViaFunction(payload) {
  const res = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const type = res.headers.get('content-type') || '';

  // Dev servers and hosts without the function answer with HTML, not JSON.
  if (!type.includes('application/json')) {
    throw new ContactError('Direct sending is not set up on this host.', 'not_configured');
  }

  const data = await res.json().catch(() => ({}));
  if (res.status === 503 || data.code === 'not_configured') {
    throw new ContactError(data.error || 'Direct sending is not set up on this host.', 'not_configured');
  }
  if (!res.ok) throw new ContactError(data.error || 'The message could not be delivered.');
  return data;
}

export async function submitContactForm(payload) {
  try {
    if (contactTransport === 'api') return await sendViaApi(payload);
    if (contactTransport === 'emailjs') return await sendViaEmailJs(payload);
    return await sendViaFunction(payload);
  } catch (error) {
    if (error instanceof ContactError) throw error;
    if (error?.name === 'TypeError') {
      throw new ContactError('The message could not reach the server. Please try again.');
    }
    throw new ContactError(error?.message || 'Something went wrong. Please try again.');
  }
}

export async function registerVisit() {
  if (!API_BASE) return null;

  try {
    const res = await fetch(`${API_BASE}/api/visits`, { method: 'POST' });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

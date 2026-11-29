const ENV_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
const API_BASE = ENV_BASE || (import.meta.env.DEV ? 'http://localhost:5000' : '');

/**
 * True when a contact backend is reachable. Without one, the form falls back
 * to composing the message in the visitor's email client.
 */
export const apiConfigured = Boolean(API_BASE);

export async function submitContactForm({ name, email, message }) {
  if (!API_BASE) {
    throw new Error('Form delivery is not configured yet — please email me directly.');
  }

  try {
    const res = await fetch(`${API_BASE}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, message }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'Failed to send message.');
    return data;
  } catch (error) {
    if (error.name === 'TypeError') {
      throw new Error('The form could not reach the server right now.');
    }
    throw error;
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

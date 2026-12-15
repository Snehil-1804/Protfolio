import { CONTACT_CONFIG, getActiveContactProvider } from '../config/contact';

export interface ContactPayload {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  website?: string;
}

export interface ContactSubmissionResult {
  ok: boolean;
  provider: string;
  message: string;
}

const SUCCESS_MESSAGE =
  "Your message has been sent successfully! I'll get back to you soon.";
const FAILURE_MESSAGE =
  'Unable to send your message right now. Please try again later.';

export async function submitContactForm(
  payload: ContactPayload,
): Promise<ContactSubmissionResult> {
  const provider = getActiveContactProvider();
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 15000);

  try {
    if (provider === 'web3forms') {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          access_key: CONTACT_CONFIG.web3formsAccessKey,
          name: payload.fullName,
          email: payload.email,
          replyto: payload.email,
          subject: `[Portfolio] ${payload.subject}`,
          message: payload.message,
          botcheck: payload.website || '',
          from_name: 'Snehil Priyam Portfolio',
        }),
      });

      const data = (await response.json()) as { success?: boolean };
      if (!response.ok || !data.success) {
        return { ok: false, provider: 'Web3Forms', message: FAILURE_MESSAGE };
      }

      return { ok: true, provider: 'Web3Forms', message: SUCCESS_MESSAGE };
    }

    if (provider === 'formspree') {
      const response = await fetch(CONTACT_CONFIG.formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          name: payload.fullName,
          email: payload.email,
          subject: payload.subject,
          message: payload.message,
        }),
      });

      if (!response.ok) {
        return { ok: false, provider: 'Formspree', message: FAILURE_MESSAGE };
      }

      return { ok: true, provider: 'Formspree', message: SUCCESS_MESSAGE };
    }

    // Default: FastAPI backend (/api/contact or VITE_CONTACT_API_URL)
    const response = await fetch(CONTACT_CONFIG.customApiEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      signal: controller.signal,
      body: JSON.stringify({
        fullName: payload.fullName,
        email: payload.email,
        subject: payload.subject,
        message: payload.message,
        website: payload.website || '',
      }),
    });

    const data = (await response.json().catch(() => ({}))) as {
      ok?: boolean;
      message?: string;
    };

    if (!response.ok || data.ok === false) {
      return { ok: false, provider: 'FastAPI', message: FAILURE_MESSAGE };
    }

    return { ok: true, provider: 'FastAPI', message: SUCCESS_MESSAGE };
  } catch {
    return {
      ok: false,
      provider,
      message: FAILURE_MESSAGE,
    };
  } finally {
    window.clearTimeout(timeoutId);
  }
}

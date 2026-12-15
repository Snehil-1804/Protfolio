/**
 * Modular Contact Form Configuration.
 * Defaults to the FastAPI backend endpoint (`/api/contact`, proxied by Vite in dev),
 * or uses explicit environment overrides when provided.
 */
export type ContactProvider = 'custom_api' | 'web3forms' | 'formspree';

export const CONTACT_CONFIG = {
  recipientEmail: 'snehilpriyam.in@gmail.com',
  web3formsAccessKey: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim() || '',
  formspreeEndpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim() || '',
  customApiEndpoint: import.meta.env.VITE_CONTACT_API_URL?.trim() || '/api/contact',
};

export function getActiveContactProvider(): ContactProvider {
  if (CONTACT_CONFIG.web3formsAccessKey) return 'web3forms';
  if (CONTACT_CONFIG.formspreeEndpoint) return 'formspree';
  return 'custom_api';
}

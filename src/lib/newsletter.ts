/**
 * Email signup settings.
 *
 * The signup form posts straight to Kit (kit.com) with a plain HTML form.
 * No Kit script loads on our pages. Set the repo variable PUBLIC_KIT_FORM_ID
 * to the numeric Kit form ID to switch the form on. Until then the box stays a
 * "coming soon" note, and the privacy page says no form is live.
 */
const raw = (import.meta.env.PUBLIC_KIT_FORM_ID ?? '').trim();

export const kitFormId = /^\d+$/.test(raw) ? raw : '';
export const newsletterLive = kitFormId !== '';
export const kitFormAction = newsletterLive ? `https://app.kit.com/forms/${kitFormId}/subscriptions` : '';

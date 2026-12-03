/**
 * Central business configuration for Yash Modular World.
 *
 * Only verified information belongs here. Anything marked `null` is rendered as
 * an explicit "to be confirmed" state in the UI instead of an invented detail.
 * Update these values once the company confirms them, then rebuild.
 */
export interface BusinessConfig {
  readonly name: string;
  readonly legalName: string;
  readonly city: string;
  readonly region: string;
  readonly country: string;
  /** Storefront / studio address line. `null` until verified by the company. */
  readonly streetAddress: string | null;
  /** Display phone number, e.g. "+91 98490 00000". `null` until verified. */
  readonly phone: string | null;
  /** E.164 number used for tel: and WhatsApp links, e.g. "919849000000". */
  readonly phoneRaw: string | null;
  /** Contact email address. `null` until verified. */
  readonly email: string | null;
  readonly mapsUrl: string | null;
}

export const business: BusinessConfig = {
  name: 'Yash Modular World',
  legalName: 'Yash Modular World',
  city: 'Hyderabad',
  region: 'Telangana',
  country: 'India',
  streetAddress: null,
  phone: null,
  phoneRaw: null,
  email: null,
  mapsUrl: null,
};

export const locationLine = `${business.city}, ${business.region}, ${business.country}`;

/** True while the company has not yet supplied verified contact channels. */
export const contactPending = !business.phone && !business.email;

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

export const locationLine = `${business.city}, ${business.region}`;

/** True while the company has not yet supplied verified contact channels. */
export const contactPending = !business.phone && !business.email;

/* -------------------------------------------------------------------------
   Team
   -------------------------------------------------------------------------
   Real names, biographies and portraits must be supplied by the business.
   While a value is `null`, the site shows a clearly labelled placeholder in
   demonstration mode. Put portraits at:
     public/images/team/owner.webp
     public/images/team/lead-architect.webp
   and set `image` to "/images/team/owner.webp" (etc.).
   ------------------------------------------------------------------------- */

export interface TeamMember {
  readonly name: string | null;
  readonly role: string;
  /** Maximum ~25 words. `null` renders a placeholder sentence. */
  readonly bio: string | null;
  readonly image: string | null;
  readonly imageAlt: string;
}

export const team: readonly TeamMember[] = [
  {
    name: null,
    role: 'Owner',
    bio: null,
    image: null,
    imageAlt: 'Portrait of the owner of Yash Modular World',
  },
  {
    name: null,
    role: 'Lead Architect',
    bio: null,
    image: null,
    imageAlt: 'Portrait of the lead architect at Yash Modular World',
  },
];

/** True while any profile is still a demonstration placeholder. */
export const teamPending = team.some((member) => !member.name || !member.bio || !member.image);

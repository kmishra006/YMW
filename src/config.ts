/**
 * Central business configuration for Yash Modular World.
 *
 * Every public business detail lives here exactly once. Values were supplied
 * as publicly listed research and remain subject to owner confirmation before
 * the site is approved for public launch.
 *
 * Anything marked `null` is rendered as an explicit "to be confirmed" state
 * instead of an invented detail.
 */
export interface BusinessHours {
  readonly days: string;
  readonly time: string;
}

export interface BusinessConfig {
  readonly name: string;
  readonly shortName: string;
  readonly legalName: string;
  /** Neighbourhood / locality. */
  readonly area: string;
  readonly city: string;
  readonly region: string;
  readonly country: string;
  /** Full listed street address. `null` until verified by the company. */
  readonly streetAddress: string | null;
  /** Display phone number, e.g. "+91 98490 00000". `null` until verified. */
  readonly phone: string | null;
  /** E.164 number used for tel: and WhatsApp links, e.g. "919849000000". */
  readonly phoneRaw: string | null;
  /** Contact email address. `null` until verified. */
  readonly email: string | null;
  readonly mapsUrl: string | null;
  readonly hours: readonly BusinessHours[];
}

export const business: BusinessConfig = {
  name: 'Yash Modular World',
  shortName: 'YMW',
  legalName: 'Yash Modular World',
  area: 'Hafeezpet',
  city: 'Hyderabad',
  region: 'Telangana',
  country: 'India',
  streetAddress:
    '4-1756, My Home Mangala Road, B Block, Prem Nagar, Hafeezpet, Hyderabad, Telangana 500049',
  phone: '+91 98668 90395',
  phoneRaw: '919866890395',
  email: null,
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Yash%20Modular%20World%2C%204-1756%2C%20My%20Home%20Mangala%20Road%2C%20B%20Block%2C%20Prem%20Nagar%2C%20Hafeezpet%2C%20Hyderabad%2C%20Telangana%20500049',
  hours: [
    { days: 'Monday – Saturday', time: '9 AM – 9 PM' },
    { days: 'Sunday', time: '9 AM – 5 PM' },
  ],
};

export const locationLine = `${business.area}, ${business.city}, ${business.region}`;

/** True while the company has not yet supplied verified contact channels. */
export const contactPending = !business.phone && !business.email;

/* -------------------------------------------------------------------------
   Secondary product categories
   ------------------------------------------------------------------------- */

export const secondaryCategories = [
  'Bedroom Furniture',
  'Custom Storage Solutions',
  'Study and Dressing Units',
  'Office Furniture and Workstations',
] as const;

/* -------------------------------------------------------------------------
   Public rating (optional)
   -------------------------------------------------------------------------
   The 4.9/5 figure is only rendered when both a named source and a review
   count are supplied. Ratings from different platforms are never combined.
   ------------------------------------------------------------------------- */

export interface RatingConfig {
  readonly value: number | null;
  readonly source: string | null;
  readonly count: number | null;
}

export const rating: RatingConfig = {
  value: 4.9,
  source: null,
  count: null,
};

export const ratingDisplayable =
  rating.value !== null && rating.source !== null && rating.count !== null;

/* -------------------------------------------------------------------------
   Team
   -------------------------------------------------------------------------
   Real names, biographies and portraits must be supplied by the business.
   While a value is `null`, the site shows a clearly labelled placeholder.
   Put portraits at:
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
    name: 'Anoop Kumar Mishra',
    role: 'Owner (pending confirmation)',
    bio: null,
    image: null,
    imageAlt: 'Portrait of Anoop Kumar Mishra, owner of Yash Modular World',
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
export const teamPending = team.some((member) => !member.bio || !member.image);

// Firm-wide details used across the site. Edit here, not in the pages.

export const site = {
  name: 'East Avenue Law',
  // Registered entity; East Avenue Law is its assumed business name (DBA).
  // Used ONLY in the footer disclosure below: the site is otherwise branded as the firm alone.
  legalName: 'The Law Office of John M. Kohl III, PLLC',
  url: 'https://eastavenue.law',
  tagline: 'Counsel and advocacy for businesses.',
  phone: '(208) 910-2377',
  phoneHref: 'tel:+12089102377',
  phoneSchema: '+1-208-910-2377',
  email: 'info@eastavenue.law',
  hours: 'Monday–Saturday, 8 a.m.–6 p.m.',
  // Matches the WordPress footer ("COPYRIGHTS 2018"). TODO(confirm): keep 2018 or use the current year?
  copyrightYear: 2018,
  // Contact form (Formspree). Paste the form ID from formspree.io, e.g. 'xyzabcde'.
  // Empty = form not connected yet (the page shows phone/email instead).
  formspreeId: 'mzegpvol',
  // DRAFT, adapted from the kohl.law notice. Rule 1.18 sentence added (2026-12-04).
  contactNotice: [
    'Submitting this form does not create an attorney-client relationship with East Avenue Law. The firm will represent you only if you sign a written engagement agreement with the firm.',
    'Information you send through this form will not be treated as confidential and will not prevent East Avenue Law from representing anyone else, including someone whose interests are adverse to yours.',
    'Please provide only your contact information and a brief, general description of the help you’re seeking. Do not include confidential or sensitive information or send documents through this form.',
    'If you have a filing deadline, hearing date, or other urgent matter, please seek legal assistance promptly. Do not wait for a response to this form.',
  ].join('\n\n'),
  // Microsoft Bookings page (2-day minimum lead time is set in Bookings, not here).
  // Shown on /schedule/ in a frame, with a direct link as a fallback.
  bookingUrl: 'https://bookings.cloud.microsoft/book/EastAvenueLaw1@kohl.law/?ismsaljsauthenabled',
  // DRAFT, adapted from contactNotice for the booking form (Rule 1.18).
  bookingNotice: [
    'Booking a consultation does not create an attorney-client relationship with East Avenue Law. The firm will represent you only if you sign a written engagement agreement with the firm.',
    'Information you enter when booking will not be treated as confidential and will not prevent East Avenue Law from representing anyone else, including someone whose interests are adverse to yours. Please provide only your contact information and a brief, general description of the help you’re seeking.',
    'If you have a filing deadline, hearing date, or other urgent matter, please call the office rather than waiting for a scheduled consultation.',
  ],
  mailing: {
    label: 'Sun Valley Office',
    lines: ['220 East Avenue #171', 'Ketchum, Idaho 83340'],
  },
};

export const nav = [
  { label: 'Litigation', href: '/civil-litigation-business-disputes/' },
  { label: 'Business Law', href: '/business-law-commercial-transactions/' },
  { label: 'Intellectual Property', href: '/intellectual-property/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];

// `address` is the display line; street/city/postalCode feed the structured data.
// Ketchum / Sun Valley is the main office.
export const offices = [
  {
    key: 'sun-valley', name: 'Ketchum / Sun Valley', href: '/ketchum/',
    address: '220 East Avenue #171, Ketchum, Idaho 83340',
    byAppointment: true,
    street: '220 East Avenue #171', city: 'Ketchum', postalCode: '83340',
  },
  {
    key: 'boise', name: 'Boise / Meridian', href: '/boise-business-attorney/',
    address: '1120 S. Rackham Way, Meridian, Idaho 83642',
    byAppointment: true,
    street: '1120 S. Rackham Way', city: 'Meridian', postalCode: '83642',
  },
  {
    key: 'coeur-dalene', name: "Coeur d'Alene", href: '/coeur-dalene/',
    address: "1801 N 3rd St, Coeur d'Alene, Idaho 83814",
    byAppointment: true,
    street: '1801 N 3rd St', city: "Coeur d'Alene", postalCode: '83814',
  },
] as const;

export type OfficeKey = (typeof offices)[number]['key'];

// Footer notice. DRAFT wording pending attorney review (Idaho RPC 7.2(d) asks for a
// responsible lawyer or firm and an office address).
export const advertisingNotice = [
  `Attorney Advertising. This website is a communication about legal services from ${site.name}, ${site.mailing.lines.join(', ')}, which is responsible for its content. ${site.name} is a DBA of ${site.legalName}.`,
  'The information on this website is general in nature and is not legal advice. Viewing this website or contacting the firm does not create an attorney-client relationship. Every matter is different, and nothing on this website is a promise or guarantee of any outcome.',
];

export const practiceAreas = [
  {
    key: 'litigation',
    numeral: 'I',
    title: 'Civil Litigation & Business Disputes',
    short: 'Civil Litigation',
    href: '/civil-litigation-business-disputes/',
    summary:
      'Representing businesses and individuals in contract disputes, partnership and shareholder conflicts, breach of fiduciary duty claims, business torts, and other commercial litigation, combining rigorous legal analysis with decisive advocacy to enforce contractual rights, and pursue favorable outcomes through negotiation, mediation, and litigation.',
  },
  {
    key: 'business',
    numeral: 'II',
    title: 'Business Law & Commercial Transactions',
    short: 'Business Law',
    href: '/business-law-commercial-transactions/',
    summary:
      'Advising businesses and entrepreneurs on contract negotiations, mergers and acquisitions, business formations, corporate governance, and general counsel matters, while also representing clients in business disputes, providing practical legal guidance to manage risk, protect business interests, and navigate the legal challenges of operating and growing a business.',
  },
  {
    key: 'ip',
    numeral: 'III',
    title: 'Intellectual Property',
    short: 'Intellectual Property',
    href: '/intellectual-property/',
    summary:
      'Helping businesses and individuals protect, enforce, and defend their valuable intellectual property rights, including trademarks, copyrights, trade secrets, and other proprietary assets, with a focus on safeguarding the ideas, innovations, and competitive advantages that drive their success.',
  },
] as const;

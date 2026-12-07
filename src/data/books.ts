/**
 * Books by Creator Rogenie, published through Amazon KDP.
 * Links carry the IA Amazon Associates tracking ID, and every place that
 * shows a link also shows booksDisclosure (Amazon's required statement).
 */
export const associatesTag = 'intelligentiaantiqua82-20';

export type BookFormat = {
  label: 'Paperback' | 'Hardcover';
  price: number;
  asin: string;
};

export type Book = {
  id: string;
  title: string;
  subtitle: string;
  pitch: string;
  inside: string[];
  cover: string;
  coverAlt: string;
  formats: BookFormat[];
};

export const amazonUrl = (asin: string) => `https://www.amazon.com/dp/${asin}?tag=${associatesTag}`;

export const booksDisclosure =
  'Creator Rogenie wrote these books, and Intelligentia Antiqua earns royalties when one sells, so we have a financial interest. As an Amazon Associate I earn from qualifying purchases. Every guide on this site stays free and never requires buying anything.';

export const books: Book[] = [
  {
    id: 'our-family-safety-book',
    title: 'Our Family Safety Book',
    subtitle:
      'A Large-Print Organizer for Accounts, Trusted Contacts, Your Family Code Word, and What to Do If Something Happens',
    pitch:
      'A calm plan for the day a call sounds like someone you love, and one place to keep what your family would need on a hard day.',
    inside: [
      'A six-page safety plan: hang up, call back on a number you trust, and ask for your family code word.',
      'Scam red flags, and what to do fast if money was already sent.',
      'Fill-in pages for trusted contacts, call-back numbers, doctors and medicines, insurance, bills, devices, online accounts and legacy contacts.',
      'Your wishes, letters to the people you love, and a yearly review log.',
      'Large, clear print with room to write. Every safety tip names its public source.',
    ],
    cover: '/images/books/our-family-safety-book.webp',
    coverAlt: 'Cover of Our Family Safety Book by Creator Rogenie: cream lettering and the Intelligentia Antiqua seal on a dark cover.',
    formats: [
      { label: 'Paperback', price: 17.99, asin: 'B0HV39LHVL' },
      { label: 'Hardcover', price: 26.99, asin: 'B0HV34WMXN' },
    ],
  },
  {
    id: 'password-account-logbook',
    title: 'The Large-Print Password & Account Logbook',
    subtitle: 'With Your Family Code-Word Plan and Safe-Password Tips. A to Z Internet Address and Login Organizer',
    pitch: 'Every website and login in one place you can actually read, without squinting or hunting through sticky notes.',
    inside: [
      'A to Z pages, two for every letter plus an "Other" section, with room for 216 accounts.',
      'Pages for home Wi-Fi, devices, email, and where your two-step sign-in backup codes are kept.',
      '"Numbers I trust": call-back numbers for your bank, card company and family.',
      'Safe-password tips and the family code-word routine for calls that sound like a loved one in trouble.',
      'A "Keep this book safe" guide that shows how to write hints instead of passwords.',
    ],
    cover: '/images/books/password-account-logbook.webp',
    coverAlt: 'Cover of The Large-Print Password and Account Logbook by Creator Rogenie: cream lettering and the Intelligentia Antiqua seal on a dark cover.',
    formats: [{ label: 'Paperback', price: 9.99, asin: 'B0HV2WCNW9' }],
  },
];

/** Which book an article's callout shows, by pillar. */
export function bookForPillar(pillar: string): Book {
  const logbookPillars = ['privacy-and-data', 'using-assistants'];
  return books.find((b) => b.id === (logbookPillars.includes(pillar) ? 'password-account-logbook' : 'our-family-safety-book'))!;
}

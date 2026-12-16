/** Product catalogue. Add a new product here and it appears on Home and Products. */
export type ProductStatus = 'live' | 'soon';

export interface Product {
  slug: string;
  name: string;
  status: ProductStatus;
  summary: string;
  url?: string;
  /** Internal detail page, if one exists. */
  page?: string;
}

export const products: Product[] = [
  {
    slug: 'pegboard',
    name: 'Pegboard',
    status: 'live',
    summary:
      'More than 30 free tools for everyday tasks: convert PDFs and photos, run quick calculations, make QR codes and passwords, clean up text. Files are processed on your device, with no ads and no account.',
    url: 'https://pegboard.page',
    page: '/products/pegboard',
  },
  {
    slug: 'dino-run',
    name: 'Dino Run',
    status: 'live',
    summary:
      'A calm 2D runner for kids and grown-ups. Hop hurdles, catch stars, pick your dino and the weather. Plays in the browser on phones and computers, with no sign-up and nothing collected.',
    url: 'https://games.dino.pegboard.page/',
    page: '/products/dino-run',
  },
];

/** Placeholder cards for tools in development. Replace with real entries when announced. */
export const comingSoon = [
  {
    title: 'Next tool in development',
    text: 'We are building our next product now. Follow Updates to hear first.',
  },
  {
    title: 'Your idea here',
    text: 'Tell us the task you wish a simple web tool could handle.',
  },
];

/** Pegboard's tool shelves, as listed on pegboard.page (checked 2026-12-16). */
export const pegboardShelves = [
  {
    abbr: 'DAY', name: 'Everyday', tint: 'bg-sky-100',
    tools: ['Flip a coin', 'Random number generator', 'Stopwatch and timer', 'Spin the wheel', 'Typing speed test', 'Dice roller'],
  },
  {
    abbr: '123', name: 'Calculators', tint: 'bg-green-100',
    tools: ['Percentage calculator', 'Loan calculator', 'Age calculator', 'Time calculator', 'Days between dates'],
  },
  {
    abbr: 'QR', name: 'Generators', tint: 'bg-amber-100',
    tools: ['QR code generator', 'Barcode generator', 'Password generator'],
  },
  {
    abbr: 'Aa', name: 'Text', tint: 'bg-pink-100',
    tools: ['Word and character counter', 'Audio to text', 'Case converter'],
  },
  {
    abbr: 'PDF', name: 'PDF', tint: 'bg-blue-100',
    tools: ['Image to PDF', 'PDF to Word', 'Word to PDF', 'PDF to image', 'Merge PDF', 'Split PDF'],
  },
  {
    abbr: 'IMG', name: 'Images', tint: 'bg-indigo-100',
    tools: ['Background remover', 'HEIC to JPG', 'Image resizer', 'Image compressor', 'Image converter', 'Passport photo maker'],
  },
  {
    abbr: '</>', name: 'Web and developer', tint: 'bg-slate-200',
    tools: ['Color picker', 'JSON formatter', 'Base64 encoder and decoder', 'URL encoder and decoder', 'iFrame embed code generator'],
  },
];

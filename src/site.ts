import baisa from './assets/work/house-of-baisa.webp';
import nathlibai from './assets/work/nathlibai.webp';
import antariksh from './assets/work/antariksh-marbles.webp';
import shamdihatti from './assets/work/sham-di-hatti.webp';
import muskaan from './assets/work/muskaan-dental.webp';
import sanjeevani from './assets/work/sanjeevani-hospital.webp';
import rameshwaram from './assets/work/rameshwaram-homestay.jpg';
import aaranya from './assets/work/studio-aaranya.jpg';
import dream from './assets/work/dream-direction.jpg';
import hakimi from './assets/work/hakimi-dental.jpg';

// Single source for business details and service list. Placeholders are tracked in TODO-CONTENT.md.
export const site = {
  name: 'build.ish',
  url: 'https://buildish.in',
  tagline: 'Digital growth and creative studio',
  description:
    'build.ish is a founder-led studio for websites, Shopify, SEO, AI search optimization, Google and Meta ads, and AI automation.',
  email: 'build.ish1@gmail.com',
  phone: '+91 93433 53092',
  bookingUrl: '/contact/', // TODO: real booking link (Cal.com / Calendly)
  founder: 'Jay Paliwal',
};

// WhatsApp chat link with a ready-to-send first message.
export const whatsapp = {
  number: '919343353092',
  message: "Hi build.ish! I found you on your website and I'd like to talk about a project.",
};
export const whatsappUrl = (message = whatsapp.message) => `https://wa.me/${whatsapp.number}?text=${encodeURIComponent(message)}`;

export const nav = [
  { href: '/services/', label: 'Services' },
  { href: '/work/', label: 'Work' },
  { href: '/about/', label: 'About' },
  { href: '/blog/', label: 'Blog' },
  // Wedding invitation websites: a separate app (Cloudflare Worker "buildish-invites", source in Documents/AI wedding invitation)
  { href: 'https://invite.buildish.in/', label: 'Buildish Invites' },
  { href: '/contact/', label: 'Contact' },
];

export const services = [
  {
    no: '01',
    title: 'Websites and Shopify',
    tags: ['UX', 'UI', 'DEV'],
    blurb:
      'Fast, sharp websites and Shopify stores that turn visitors into customers. Built to rank from the first deploy, not patched later.',
    items: ['Website design', 'Web development', 'Shopify stores', 'Landing pages', 'Speed and Core Web Vitals', 'CMS setup'],
    links: [
      { href: '/services/website-design-development/', label: 'Website design and development' },
      { href: '/services/shopify-development/', label: 'Shopify development' },
    ],
  },
  {
    no: '02',
    title: 'SEO',
    tags: ['SEO'],
    blurb:
      'Get found when people search. Technical fixes, content that answers real questions, and links that actually count.',
    items: ['Technical SEO audits', 'Keyword and content strategy', 'On-page SEO', 'Local SEO', 'Link building', 'Monthly reporting'],
    links: [{ href: '/services/seo/', label: 'SEO services' }],
  },
  {
    no: '03',
    title: 'AI search (AEO + GEO)',
    tags: ['AEO', 'GEO'],
    blurb:
      'ChatGPT, Perplexity and Google AI answers are the new front page. We make your brand the one they quote.',
    items: ['AI visibility audit', 'Answer-ready content', 'Schema and structured data', 'llms.txt and entity setup', 'Brand mentions', 'AI citation tracking'],
    links: [{ href: '/services/ai-search-optimization/', label: 'AI search optimization' }],
  },
  {
    no: '04',
    title: 'Google and Meta ads',
    tags: ['ADS'],
    blurb:
      'Paid campaigns built around revenue, not vanity clicks. Sharp creative, clean tracking, and budgets that go where they work.',
    items: ['Google Search and Performance Max', 'Facebook and Instagram ads', 'Ad creative and copy', 'Conversion tracking', 'Landing page testing', 'Monthly reporting'],
    links: [
      { href: '/services/google-ads/', label: 'Google Ads management' },
      { href: '/services/meta-ads/', label: 'Meta Ads management' },
    ],
  },
  {
    no: '05',
    title: 'AI automation',
    tags: ['AI'],
    blurb:
      'Custom AI workflows that do the boring work for you. Automate the busywork, save your time, and spend it on the stuff that grows the business.',
    items: ['Workflow audits', 'Custom AI agents', 'CRM and lead automation', 'Content pipelines', 'Support chatbots', 'Zapier, Make and n8n builds'],
    links: [{ href: '/services/ai-automation/', label: 'AI automation services' }],
  },
];

export const work = [
  {
    slug: 'dream-direction',
    name: 'Dream Direction',
    url: 'https://buildish.in/dream-direction/',
    image: dream,
    alt: 'Dream Direction concept homepage: a modern family home lit up at dusk beside the headline We Design Homes Families Are Proud Of',
    summary: 'Concept website for a house design firm in Dhamnod: watch one plot go from chalk lines to a finished home.',
    brief: 'A sample build showing how a small-town architecture firm can look as good as a big-city studio, and turn a plot owner on WhatsApp into an enquiry.',
    did: 'Designed and built the full page: an opening where the drawing turns into the finished house, a scroll story from chalk lines to handover, a plot-size picker that redraws the floor plan, a 3D vs finished home slider, and an enquiry form that opens WhatsApp with the details filled in.',
    tags: ['CONCEPT', 'WEB', 'UI'],
    tint: 'blush',
  },
  {
    slug: 'hakimi-dental',
    name: 'Hakimi Dental',
    url: 'https://buildish.in/hakimi-dental/',
    image: hakimi,
    alt: 'Hakimi Dental concept homepage: a smiling young woman beside the headline Gentle, Trusted Dental Care in Dhamnod',
    summary: 'Concept website for a family dental clinic in Dhamnod: clear treatments, open hours and booking on WhatsApp.',
    brief: 'A sample build showing how a family dental clinic can calm a nervous patient, explain each treatment simply and make booking take one tap.',
    did: 'Designed and built the full page: an opening film that turns tooth pain into a smile, animated pictures for each treatment, clinic timings, answers to common questions, and call and WhatsApp buttons always within thumb reach.',
    tags: ['CONCEPT', 'WEB', 'UI'],
    tint: 'mint',
  },
  {
    slug: 'studio-aaranya',
    name: 'Studio Aaranya',
    url: 'https://buildish.in/studio-aaranya/',
    image: aaranya,
    alt: 'Studio Aaranya concept homepage: a sandstone villa at dusk under the headline Homes that feel like they were always meant to be there.',
    summary: 'Concept website for a luxury architecture and interiors studio in Indore: projects, honest pricing and a free-consultation form.',
    brief: 'A sample build showing how an architecture studio can look as premium as its work online, and turn a scroll through the portfolio into a booked consultation.',
    did: 'Designed and built the full site: full-screen project photography, a filterable portfolio with a page per project, a 3D render vs final photo slider, services with starting prices, a lead form that asks for budget, and WhatsApp on every page.',
    tags: ['CONCEPT', 'WEB', 'UI'],
    tint: 'butter',
  },
  {
    slug: 'sanjeevani-hospital',
    name: 'Sanjeevani Hospital',
    url: 'https://buildish.in/sanjeevani-hospital/',
    image: sanjeevani,
    alt: 'Sanjeevani Hospital concept homepage: the headline Advanced care, close to home beside a book-an-appointment panel',
    summary: 'Concept website for a multispeciality hospital: find a doctor, book in three steps, emergency one tap away.',
    brief: 'A sample build showing how a busy multispeciality hospital can make the essentials easy: finding the right doctor, booking a visit and reaching emergency care fast.',
    did: 'Designed and built the full site: specialities, doctors, facilities, health checks and patient stories, a three-step appointment flow that confirms on WhatsApp, and one-tap emergency and booking buttons on phones.',
    tags: ['CONCEPT', 'WEB', 'UI'],
    tint: 'butter',
  },
  {
    slug: 'rameshwaram-homestay',
    name: 'Rameshwaram Homestay',
    url: 'https://buildish.in/rameshwaram-homestay/',
    image: rameshwaram,
    alt: 'Rameshwaram Homestay homepage: a warm-lit bedroom under the headline Come for Kashi. Stay with Family.',
    summary: 'Website for a family homestay in Varanasi: rooms, guest videos and booking straight to WhatsApp.',
    brief: 'A family-run homestay in Shivpur, Varanasi needed a site that feels like the welcome guests get at the door, and that turns a look around into a booked stay.',
    did: 'Designed and built the site: a warm Kashi look with ghats and jaali artwork, the real rooms and kitchen, guest video reviews, a travel-desk section, FAQs, a map, and a booking form plus a phone dock that send the dates straight to WhatsApp.',
    tags: ['CONCEPT', 'WEB', 'UI'],
    tint: 'blush',
  },
  {
    slug: 'house-of-baisa',
    name: 'House of Baisa',
    url: 'https://www.houseofbaisa.com/',
    image: baisa,
    alt: 'House of Baisa homepage: a model in a black embroidered saree under the line Handcrafted Aangi Blouses, Sarees and Jaipuri Lehengas',
    summary: 'Shopify store for handcrafted Aangi blouses, sarees and Jaipuri lehengas.',
    brief: 'A handcrafted label needed a store that feels as rich as its Aangi blouses, sarees and Jaipuri lehengas, and that makes browsing the collections easy on a phone.',
    did: 'Designed and built the Shopify store: a bold editorial homepage, clear collections for blouses, sarees and lehengas, and product pages that let the handwork do the selling.',
    tags: ['SHOPIFY', 'UI'],
    tint: 'blush',
  },
  {
    slug: 'nathlibai',
    name: 'Nathlibai',
    url: 'https://nathlibai.com/',
    image: nathlibai,
    alt: 'Nathlibai homepage: a bride in an orange saree beside the headline Heirlooms of the Pink City',
    summary: 'Shopify store for bridal heirlooms from Jaipur, the Pink City.',
    brief: 'A bridal heirloom brand from the Pink City needed a store with the weight of a heritage label and the ease of modern shopping.',
    did: 'Designed and built the Shopify store around big bridal imagery, with the jewellery collections one tap from the homepage and the heritage feel carried onto every page.',
    tags: ['SHOPIFY', 'UI'],
    tint: 'butter',
  },
  {
    slug: 'antariksh-marbles',
    name: 'Antariksh Marbles',
    url: 'https://antarikshmarbles.com/',
    image: antariksh,
    alt: 'Antariksh Marbles homepage: a white marble reception desk and floor under the line Timeless Beauty in Every Vein',
    summary: 'Website for a premium marble gallery.',
    brief: 'A premium marble gallery needed a site that shows the stone at its best and makes it simple for architects and homeowners to get in touch.',
    did: 'Designed and built the website: large, quiet photography that lets the marble speak, a clear tour of what the gallery offers, and an easy way to make an enquiry.',
    tags: ['WEB', 'UI'],
    tint: 'sky',
  },
  {
    slug: 'sham-di-hatti',
    name: 'Sham Di Hatti',
    url: 'https://shamdihatti.com/',
    image: shamdihatti,
    alt: 'Sham Di Hatti homepage: floral china bowls and a grapefruit on a board, for a home and kitchen store since 1896',
    summary: 'Shopify store for a home, kitchen and dining shop open since 1896.',
    brief: 'A home, kitchen and dining shop trading since 1896 needed to bring its counter online without losing the old-shop warmth.',
    did: 'Designed and built the Shopify store: home, kitchen and dining categories that are quick to browse, with pan-India delivery called out up front.',
    tags: ['SHOPIFY', 'UI'],
    tint: 'mint',
  },
  // Concept builds: sites hosted at /studio-aaranya/, /sanjeevani-hospital/, /muskaan-dental/, /rameshwaram-homestay/, /dream-direction/ and /hakimi-dental/ (public/), tagged CONCEPT in the work lists.
  {
    slug: 'muskaan-dental-studio',
    name: 'Muskaan Dental Studio',
    url: 'https://buildish.in/muskaan-dental/',
    image: muskaan,
    alt: 'Muskaan Dental Studio concept homepage: a dentist at work beside the headline Gentle, painless care for a smile you’ll be proud of',
    summary: 'Concept website for a modern dental clinic: online booking, WhatsApp confirmations, built for phones.',
    brief: 'A sample build showing what a neighbourhood dental clinic’s site can do: feel calm and trustworthy, explain treatments plainly, and turn visits into booked appointments.',
    did: 'Designed and built the full site: treatments, doctors, smile gallery, patient stories, timings and FAQs, with an appointment form that confirms on WhatsApp and a phone layout made for one-thumb booking.',
    tags: ['CONCEPT', 'WEB', 'UI'],
    tint: 'sky',
  },
];

// JSON-LD BreadcrumbList for an inner page. Paths are site-relative with trailing slashes ('/services/').
export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Home', path: '/' }, ...items].map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: `${site.url}${it.path}`,
  })),
});

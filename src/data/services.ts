// Content for the seven service pages (/services/[slug]/). No invented stats, results or quotes:
// anything that needs Jay's real numbers is tracked in TODO-CONTENT.md, not shown on the page.

export type ServicePage = {
  slug: string;
  no: string;
  name: string; // short name for nav, cards and breadcrumbs
  h1: string; // carries the main keyword
  metaTitle: string; // ≤ 60 chars
  metaDesc: string; // ≤ 155 chars
  serviceType: string; // schema.org Service.serviceType
  tint: 'sky' | 'mint' | 'blush' | 'butter' | 'lime';
  lead: string;
  problem: { title: string; soft: string; text: string };
  what: { t: string; d: string }[];
  process: { t: string; d: string }[];
  deliverables: string[];
  work: string[]; // work slugs (src/site.ts)
  faq: { q: string; a: string }[];
  related: string[]; // service slugs
};

export const servicePages: ServicePage[] = [
  {
    slug: 'website-design-development',
    no: '01',
    name: 'Website design',
    h1: 'Website design and development',
    metaTitle: 'Website Design and Development Studio | build.ish',
    metaDesc:
      'Custom website design and development: fast, good-looking sites built to rank on Google and get cited by AI search. Founder-led studio, global clients.',
    serviceType: 'Website design and development',
    tint: 'sky',
    lead: 'Fast, sharp websites that look like nobody else and are built to rank from the first deploy, not patched for SEO later.',
    problem: {
      title: 'Most websites are pretty brochures.',
      soft: 'Nobody finds them.',
      text: 'A template site with stock photos, slow pages and no plan for search. It looks fine in the pitch, then sits there. Your site should be the hardest-working person on the team.',
    },
    what: [
      { t: 'Design that is yours', d: 'A look built around your brand, not a theme everyone else bought. Every page designed for the job it has to do.' },
      { t: 'Hand-built and fast', d: 'Clean code, tiny pages and images that load instantly. Speed is a ranking factor and a conversion factor.' },
      { t: 'SEO and AI search baked in', d: 'Structure, metadata, schema and content planned from day one, so Google and AI assistants understand you.' },
      { t: 'Easy to run', d: 'A setup your team can update without calling a developer for every comma.' },
    ],
    process: [
      { t: 'Dig in', d: 'Call, audit of what you have now, and who the site needs to win over.' },
      { t: 'Plan', d: 'Sitemap, page goals and the search terms each page should own.' },
      { t: 'Design', d: 'Full designs for every key page, signed off with you before code.' },
      { t: 'Build + launch', d: 'Hand-built, tested on every screen, tracked and handed over.' },
    ],
    deliverables: [
      'Sitemap and page plan',
      'Custom design for every key page',
      'Responsive, hand-built website',
      'On-page SEO and structured data',
      'Speed and Core Web Vitals tuning',
      'Analytics and conversion tracking',
      'CMS or easy content editing',
      'Launch support and handover',
    ],
    work: ['antariksh-marbles', 'house-of-baisa'],
    faq: [
      { q: 'How long does a website take?', a: 'It depends on how many pages and how much content is ready. We give you a clear timeline after the first call, and we stick to it.' },
      { q: 'Do you use templates?', a: 'No. Every site is designed for your brand and built by hand, so it is faster and nothing like your competitor down the road.' },
      { q: 'Will my site rank on Google?', a: 'We build every site with technical SEO, clean structure and schema from day one. Ranking also takes content and time, which our SEO service handles.' },
      { q: 'Can I update the site myself?', a: 'Yes. We set it up so your team can edit text, images and posts without touching code.' },
      { q: 'Do you work with clients outside India?', a: 'Yes. Most of our work is remote, with clients in the US and around the world.' },
    ],
    related: ['shopify-development', 'seo', 'ai-search-optimization'],
  },
  {
    slug: 'shopify-development',
    no: '02',
    name: 'Shopify',
    h1: 'Shopify development',
    metaTitle: 'Shopify Development and Store Design | build.ish',
    metaDesc:
      'Shopify store design and development for brands that want to sell more: custom themes, fast product pages, clean checkout and SEO built in from day one.',
    serviceType: 'Shopify store design and development',
    tint: 'mint',
    lead: 'Shopify stores that look like your brand, load fast and make buying easy. Built for selling, not just for showing products.',
    problem: {
      title: 'A theme gets you online.',
      soft: 'It doesn’t get you sales.',
      text: 'Default themes look like every other store, slow apps pile up, and product pages leave buyers with questions. Small fixes in the right places move real money.',
    },
    what: [
      { t: 'Custom store design', d: 'Home, collection and product pages designed around how your customers actually shop.' },
      { t: 'Theme development', d: 'A custom or heavily tailored theme, kept lean so pages stay fast on mobile.' },
      { t: 'Product pages that sell', d: 'Clear photos, sizing, reviews and answers right where people hesitate.' },
      { t: 'SEO for stores', d: 'Collection and product structure, schema and content that help shoppers find you.' },
    ],
    process: [
      { t: 'Dig in', d: 'Your products, your buyers, and where the current store loses them.' },
      { t: 'Plan', d: 'Store structure, collections, filters and the apps you really need.' },
      { t: 'Design', d: 'Every key template designed and signed off before build.' },
      { t: 'Build + launch', d: 'Theme build, product setup, testing and a smooth go-live.' },
    ],
    deliverables: [
      'Store structure and collection plan',
      'Custom home, collection and product pages',
      'Lean custom or tailored Shopify theme',
      'App audit and setup',
      'Product and collection SEO',
      'Analytics and conversion tracking',
      'Migration help if you are moving to Shopify',
      'Training for your team',
    ],
    work: ['house-of-baisa', 'nathlibai', 'sham-di-hatti'],
    faq: [
      { q: 'Can you redesign my existing Shopify store?', a: 'Yes. We can rebuild the theme or improve the pages that matter most first, depending on budget and goals.' },
      { q: 'Can you move my store to Shopify?', a: 'Yes. We plan the migration so products, customers and search rankings come across with as little disruption as possible.' },
      { q: 'Do you build custom Shopify themes?', a: 'Yes. Either fully custom or a premium theme tailored hard enough that it feels custom, whichever fits the project.' },
      { q: 'Will my store be fast?', a: 'Speed is part of the build. We keep apps and scripts lean and optimise images so pages load quickly on phones.' },
      { q: 'Do you handle Shopify SEO too?', a: 'The technical basics come with every build. For ongoing growth, our SEO service picks it up from there.' },
    ],
    related: ['website-design-development', 'meta-ads', 'seo'],
  },
  {
    slug: 'seo',
    no: '03',
    name: 'SEO',
    h1: 'SEO services',
    metaTitle: 'SEO Services That Get You Found | build.ish',
    metaDesc:
      'SEO services for brands that want to be found: technical audits, keyword strategy, on-page SEO, content and links that count. Clear monthly reporting.',
    serviceType: 'Search engine optimization',
    tint: 'mint',
    lead: 'Get found when people search for what you sell. Technical fixes, content that answers real questions, and links that actually count.',
    problem: {
      title: 'You’re good at what you do.',
      soft: 'Google just doesn’t know it yet.',
      text: 'Slow pages, thin content and a site Google struggles to read. Meanwhile competitors with worse products take the clicks. SEO fixes the gap between how good you are and how visible you are.',
    },
    what: [
      { t: 'Technical SEO', d: 'Crawling, indexing, speed, structure and schema: the foundations Google needs to trust your site.' },
      { t: 'Keyword and content strategy', d: 'The searches your buyers make, mapped to pages that answer them better than anyone else.' },
      { t: 'On-page SEO', d: 'Titles, headings, internal links and copy tuned so every page has one clear job.' },
      { t: 'Links and local SEO', d: 'Earning mentions that matter, and showing up in maps and local results where it counts.' },
    ],
    process: [
      { t: 'Audit', d: 'A full technical and content audit of where you stand today.' },
      { t: 'Strategy', d: 'Keywords, priorities and a plan ranked by impact.' },
      { t: 'Fix + create', d: 'Technical fixes first, then pages and content that win searches.' },
      { t: 'Report + repeat', d: 'Monthly reports in plain language, then the next round of priorities.' },
    ],
    deliverables: [
      'Technical SEO audit',
      'Keyword research and content map',
      'On-page optimisation',
      'Schema and structured data',
      'New and refreshed content',
      'Link and mention building',
      'Local SEO and Google Business Profile',
      'Monthly report in plain language',
    ],
    work: ['house-of-baisa', 'antariksh-marbles'],
    faq: [
      { q: 'How long does SEO take to work?', a: 'Technical fixes can help within weeks. Ranking for competitive searches usually takes months of steady work. We show progress every month so you are never guessing.' },
      { q: 'Do you guarantee first place on Google?', a: 'No, and be careful of anyone who does. We guarantee the work, the plan and honest reporting.' },
      { q: 'Do you write the content?', a: 'Yes. We plan and write content built around what your buyers search for, and you approve everything before it goes live.' },
      { q: 'What does monthly SEO include?', a: 'Ongoing technical health, new and improved content, link building and a clear report on what moved and what is next.' },
      { q: 'How is SEO different from AI search optimisation?', a: 'SEO gets you ranked in search results. AI search optimisation gets you quoted in AI answers. They overlap a lot and work best together.' },
    ],
    related: ['ai-search-optimization', 'website-design-development', 'google-ads'],
  },
  {
    slug: 'ai-search-optimization',
    no: '04',
    name: 'AI search',
    h1: 'AI search optimization (AEO + GEO)',
    metaTitle: 'AI Search Optimization: AEO and GEO | build.ish',
    metaDesc:
      'AI search optimization (AEO and GEO): get your brand found, quoted and recommended by ChatGPT, Perplexity, Gemini and Google AI answers.',
    serviceType: 'AI search optimization (AEO and GEO)',
    tint: 'blush',
    lead: 'ChatGPT, Perplexity and Google’s AI answers are the new front page. We make your brand the one they find, quote and recommend.',
    problem: {
      title: 'People ask AI before they Google.',
      soft: 'Does it know you exist?',
      text: 'More buyers ask an AI assistant for recommendations before they ever click a link. If your brand isn’t in the sources those assistants trust, you’re not in the answer.',
    },
    what: [
      { t: 'AI visibility audit', d: 'How AI assistants describe your brand and competitors today, and where you’re missing.' },
      { t: 'Answer-ready content', d: 'Clear, quotable pages that answer the exact questions people ask AI about your category.' },
      { t: 'Entities and structured data', d: 'Schema, consistent brand facts and llms.txt so machines understand who you are.' },
      { t: 'Mentions where AI looks', d: 'Getting your brand into the reviews, lists and sources AI assistants pull from.' },
    ],
    process: [
      { t: 'Audit', d: 'We test the questions buyers ask AI and record where you show up.' },
      { t: 'Fix the facts', d: 'Clean up brand details, schema and the pages AI reads first.' },
      { t: 'Create + earn', d: 'Answer-first content and mentions in trusted sources.' },
      { t: 'Track', d: 'Re-test AI answers regularly and report what changed.' },
    ],
    deliverables: [
      'AI visibility audit across major assistants',
      'Question and prompt research',
      'Answer-first content',
      'Schema and entity setup',
      'llms.txt and AI-friendly site structure',
      'Brand mention outreach',
      'AI citation tracking',
      'Regular report on AI answers',
    ],
    work: ['nathlibai', 'sham-di-hatti'],
    faq: [
      { q: 'What are AEO and GEO?', a: 'Answer engine optimisation (AEO) and generative engine optimisation (GEO) both mean the same goal: getting your brand quoted and recommended inside AI answers, not just ranked in search results.' },
      { q: 'Which AI assistants do you optimise for?', a: 'ChatGPT, Perplexity, Gemini, Claude, Copilot and Google’s AI answers. They read the web differently, so we test across all of them.' },
      { q: 'Can you guarantee ChatGPT will recommend us?', a: 'No one can. AI answers change constantly. We make your brand far easier to find, understand and trust, and we track what changes.' },
      { q: 'Do I still need regular SEO?', a: 'Yes. Most AI assistants lean on search results and trusted web pages, so strong SEO is the base that AI visibility is built on.' },
      { q: 'What is llms.txt?', a: 'A simple file that tells AI tools what your site is about and which pages matter most. It’s a small, cheap win, and we set it up for you.' },
    ],
    related: ['seo', 'website-design-development', 'ai-automation'],
  },
  {
    slug: 'google-ads',
    no: '05',
    name: 'Google Ads',
    h1: 'Google Ads management',
    metaTitle: 'Google Ads Management and PPC | build.ish',
    metaDesc:
      'Google Ads management built around revenue: Search and Performance Max campaigns, sharp ad copy, clean conversion tracking and honest monthly reporting.',
    serviceType: 'Google Ads management',
    tint: 'butter',
    lead: 'Google Ads built around revenue, not vanity clicks. The right searches, sharp ads, clean tracking and budgets that go where they work.',
    problem: {
      title: 'Ads are easy to switch on.',
      soft: 'And easy to waste.',
      text: 'Broad keywords, weak landing pages and tracking that counts the wrong things. The budget disappears and nobody can say what it bought. Good ads start with knowing exactly what a sale is worth.',
    },
    what: [
      { t: 'Search campaigns', d: 'Tight keyword targeting so you pay for people looking to buy, not browse.' },
      { t: 'Performance Max and Shopping', d: 'Product and multi-channel campaigns set up with clean feeds and clear goals.' },
      { t: 'Ad copy that gets clicked', d: 'Ads written to stand out on the page and match what people searched for.' },
      { t: 'Tracking you can trust', d: 'Conversion tracking set up properly, so every decision is based on real numbers.' },
    ],
    process: [
      { t: 'Audit', d: 'Your account, tracking and landing pages, and where money leaks.' },
      { t: 'Set up', d: 'Tracking first, then campaign structure, keywords and ads.' },
      { t: 'Launch', d: 'Go live with tight budgets, then scale what works.' },
      { t: 'Optimise', d: 'Weekly tuning, testing and a monthly report you can actually read.' },
    ],
    deliverables: [
      'Account and tracking audit',
      'Conversion tracking setup',
      'Search, Shopping and Performance Max campaigns',
      'Keyword research and negative keywords',
      'Ad copy and asset creation',
      'Landing page recommendations',
      'Ongoing bid and budget management',
      'Monthly performance report',
    ],
    work: ['house-of-baisa', 'sham-di-hatti'],
    faq: [
      { q: 'How much should I spend on Google Ads?', a: 'It depends on your market and goals. We recommend a starting budget after the audit, and only scale it once the numbers prove it out.' },
      { q: 'Do you work with my existing account?', a: 'Yes. We audit what you have first and keep anything that is working.' },
      { q: 'How soon will I see results?', a: 'Ads start showing as soon as they go live. The first few weeks are about learning what works, then results get steadier as we tune.' },
      { q: 'Do you charge a percentage of ad spend?', a: 'We agree a clear management fee up front so you always know what you’re paying for.' },
      { q: 'Can you also run Meta ads?', a: 'Yes. Many clients run both, and we plan them together so they support each other.' },
    ],
    related: ['meta-ads', 'seo', 'shopify-development'],
  },
  {
    slug: 'meta-ads',
    no: '06',
    name: 'Meta Ads',
    h1: 'Meta Ads management (Facebook and Instagram)',
    metaTitle: 'Meta Ads Management: Facebook + Instagram | build.ish',
    metaDesc:
      'Meta Ads management for Facebook and Instagram: scroll-stopping creative, smart audiences, clean pixel and Conversions API tracking, and honest reporting.',
    serviceType: 'Meta Ads management (Facebook and Instagram advertising)',
    tint: 'blush',
    lead: 'Facebook and Instagram ads that stop the scroll and pay their way. Creative, targeting and tracking handled as one job.',
    problem: {
      title: 'Boosting posts isn’t a strategy.',
      soft: 'It’s a donation.',
      text: 'Random boosts, tired creative and a pixel that half works. On Meta, creative is the targeting, and tracking decides whether the algorithm learns anything at all.',
    },
    what: [
      { t: 'Creative that stops the scroll', d: 'Ad concepts, copy and formats made for how people actually use Instagram and Facebook.' },
      { t: 'Audiences and structure', d: 'Campaigns set up so Meta’s algorithm finds buyers, not just likes.' },
      { t: 'Pixel and Conversions API', d: 'Tracking set up properly so results are measured and the algorithm keeps learning.' },
      { t: 'Testing and scaling', d: 'Steady creative testing, then more budget behind what wins.' },
    ],
    process: [
      { t: 'Audit', d: 'Account, pixel, creative and offer: what’s working and what isn’t.' },
      { t: 'Set up', d: 'Tracking, campaign structure and the first round of creative.' },
      { t: 'Launch + test', d: 'Go live, test angles and formats, cut what doesn’t work.' },
      { t: 'Scale', d: 'Grow budget behind winners and report on it monthly.' },
    ],
    deliverables: [
      'Account and pixel audit',
      'Pixel and Conversions API setup',
      'Campaign and audience structure',
      'Ad creative concepts and copy',
      'Ongoing creative testing',
      'Retargeting campaigns',
      'Budget management',
      'Monthly performance report',
    ],
    work: ['nathlibai', 'house-of-baisa'],
    faq: [
      { q: 'Do you make the ad creative?', a: 'Yes. We plan concepts, write copy and produce static and short video ads, or work with the content you already have.' },
      { q: 'What budget do I need for Meta ads?', a: 'Enough for the algorithm to learn. We recommend a starting budget after the audit, based on your product and margins.' },
      { q: 'Facebook or Instagram?', a: 'Usually both. Meta places ads across both automatically, and we shape creative for each.' },
      { q: 'What is the Conversions API?', a: 'A way of sending sales data straight from your site to Meta, so tracking still works when browsers block the pixel. We set it up as standard.' },
      { q: 'Can you run Google Ads too?', a: 'Yes. Meta builds demand, Google catches people searching. They work best planned together.' },
    ],
    related: ['google-ads', 'shopify-development', 'ai-automation'],
  },
  {
    slug: 'ai-automation',
    no: '07',
    name: 'AI automation',
    h1: 'AI automation and custom AI workflows',
    metaTitle: 'AI Automation and Custom AI Workflows | build.ish',
    metaDesc:
      'AI automation for small teams: custom AI agents, CRM and lead workflows, chatbots and content pipelines built with Zapier, Make and n8n.',
    serviceType: 'AI automation and workflow development',
    tint: 'sky',
    lead: 'Custom AI workflows that do the boring work for you. Automate the busywork, save your time, and spend it on the stuff that grows the business.',
    problem: {
      title: 'Your team copies and pastes all day.',
      soft: 'Robots should do that.',
      text: 'Leads sit in inboxes, data gets typed twice, and the same questions get answered by hand every day. Every repeated task is time you’re not spending on customers.',
    },
    what: [
      { t: 'Workflow audit', d: 'We map where time goes and find the tasks worth automating first.' },
      { t: 'Custom AI agents', d: 'Agents that read, sort, reply and write, with a human in the loop where it matters.' },
      { t: 'CRM and lead automation', d: 'New leads captured, scored, routed and followed up without anyone lifting a finger.' },
      { t: 'Chatbots and content pipelines', d: 'Support bots that know your business and content flows that publish on schedule.' },
    ],
    process: [
      { t: 'Map', d: 'Walk through how work flows today and where it gets stuck.' },
      { t: 'Prioritise', d: 'Pick the automations that save the most time first.' },
      { t: 'Build + test', d: 'Build in Zapier, Make, n8n or custom code, then test with real data.' },
      { t: 'Hand over', d: 'Docs, training and monitoring so it keeps running.' },
    ],
    deliverables: [
      'Workflow audit and automation plan',
      'Custom AI agents',
      'CRM and lead automations',
      'Email and follow-up sequences',
      'Support chatbot',
      'Zapier, Make or n8n builds',
      'Documentation and team training',
      'Monitoring and fixes',
    ],
    work: ['sham-di-hatti', 'antariksh-marbles'],
    faq: [
      { q: 'What can I automate?', a: 'Anything repeated and rule-based: lead capture and follow-up, data entry, reports, support replies, content scheduling and more.' },
      { q: 'Which tools do you use?', a: 'Zapier, Make and n8n for most workflows, plus the AI models that fit the job. We pick tools you can afford to run.' },
      { q: 'Is my data safe?', a: 'We keep data in tools you control, limit access to what each workflow needs, and keep a human in the loop for anything sensitive.' },
      { q: 'Do I need technical staff to run it?', a: 'No. We document everything, train your team and keep an eye on it after launch.' },
      { q: 'How fast can you build an automation?', a: 'Simple workflows can be live quickly. Bigger systems are planned in stages so you get value early.' },
    ],
    related: ['ai-search-optimization', 'website-design-development', 'meta-ads'],
  },
];

export const servicePage = (slug: string) => servicePages.find((s) => s.slug === slug)!;

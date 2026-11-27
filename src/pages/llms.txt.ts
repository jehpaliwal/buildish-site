import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { servicePages } from '../data/services';
import { site, work } from '../site';

// /llms.txt: a plain summary of the business and its key pages for AI assistants (llmstxt.org format).
export const GET: APIRoute = async () => {
  const posts = (await getCollection('blog', (p) => !p.data.draft)).sort((a, b) => +b.data.date - +a.data.date);
  const u = (path: string) => `${site.url}${path}`;
  const body = `# ${site.name}

> ${site.description} Founder-led by ${site.founder}, based in India, working with clients in the US and worldwide.

Contact: ${site.email} · WhatsApp ${site.phone}

## Services
${servicePages.map((s) => `- [${s.h1}](${u(`/services/${s.slug}/`)}): ${s.metaDesc}`).join('\n')}

## Work
${work.map((w) => `- [${w.name}](${u(`/work/${w.slug}/`)}): ${w.summary}`).join('\n')}

## Company
- [About](${u('/about/')}): Who we are and how we work.
- [Contact](${u('/contact/')}): Start a project or book a call.

## Blog
${posts.map((p) => `- [${p.data.title}](${u(`/blog/${p.id}/`)}): ${p.data.description}`).join('\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

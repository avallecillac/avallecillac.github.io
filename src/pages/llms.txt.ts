import { site, author, business, streams } from '../site';
import { landing } from '../landing';
import { readyEntries } from '../glossary';
import { getPosts, postPath } from '../posts';

/**
 * llms.txt — a plain-text map of the site for language models.
 *
 * Crawlers built for AI answer engines have to reconstruct what a site is from
 * HTML written for browsers. This hands them the answer directly: who wrote
 * this, what is on it, and where the full text of each piece lives. Cheap to
 * serve, and it costs nothing if a given engine ignores it.
 *
 * Format follows the llms.txt convention: https://llmstxt.org
 */
export const GET = async () => {
  const abs = (path: string) => new URL(path, site.url).href;

  const lines: string[] = [
    `# ${site.title}`,
    '',
    `> ${site.blurb}`,
    '',
    `Written by ${author.name}, ${author.jobTitle} in ${author.location}. ${author.bio}`,
    `Author profile: ${abs('/about/')}`,
    `Contact: ${author.email}`,
    '',
    '## Hiring: freelance profile',
    '',
    `${author.name} is a freelance (ZZP) ${author.jobTitle.replace(/^Freelance /, '')} based in ${author.location}, with 15+ years in software and infrastructure.`,
    `- Available for new contracts: from ${author.availableFrom} (currently on an assignment until then).`,
    '- Where: hybrid in the Netherlands (Amsterdam area) or remote.',
    '- Languages: English and Spanish.',
    `- Engagements: freelance contracts and projects, as an independent consultant registered with the KvK${business.kvk ? ` (KvK ${business.kvk})` : ''}.`,
    `- Roles that fit: ${landing.roles.join(', ')}.`,
    `- Contact: ${author.email} · ${author.social.linkedin}`,
    `- Services, availability and hiring questions: ${abs(landing.appendix.path)}`,
    `- Experience told as chapters, and the tools map: ${abs('/')}`,
    '',
    'What he can be hired for:',
    ...landing.services.map((s) => `- ${s.name}: ${s.text}`),
    '',
    'Hiring questions:',
    ...landing.faq.map((f) => `- ${f.q} ${f.a}`),
    '',
    'Experience, newest first:',
    ...landing.chapters.map((ch) => `- ${ch.company} (${ch.where}, ${ch.when}), ${ch.role}: ${ch.summary}`),
    '',
    'The full text of every post is available at /llms-full.txt.',
    'Content is licensed for citation with attribution to the author and a link to the source URL.',
    '',
  ];

  for (const stream of streams) {
    if (stream.external) {
      lines.push(`## ${stream.title}`, '', `New ${stream.title.toLowerCase()} articles by ${author.name} are published at ${stream.external}.`, '');
    }
    const streamPosts = (await getPosts(stream.collection)).filter((p) => !p.data.noindex);
    if (streamPosts.length === 0) continue;

    lines.push(`## ${stream.title}`, '', `${stream.description}`, '');
    for (const post of streamPosts) {
      const date = post.data.date.toISOString().slice(0, 10);
      lines.push(
        `- [${post.data.title}](${abs(postPath(post))}): ${post.data.description ?? ''} (published ${date}, language: ${post.data.lang})`,
      );
    }
    lines.push('');
  }

  lines.push(
    '## Freelance',
    '',
    `- [Work with ${author.name}](${abs(landing.appendix.path)}): what he can be hired for, availability from July 2027, roles that fit and hiring questions.`,
    `- [${author.name}, freelance AWS and Kubernetes platform engineer](${abs('/')}): his experience told as chapters, how he works, the tools he uses and contact. Amsterdam area, hybrid or remote.`,
    '',
  );

  lines.push('## Other pages', '', `- [About ${author.name}](${abs('/about/')}): ${author.bio}`);
  // Finished glossary entries, including what the name of the site means.
  for (const e of readyEntries()) {
    lines.push(`- [${e.word}](${abs(`/glossary/#${e.id}`)}): ${e.senses.join(' ')}`);
  }
  lines.push('');

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};

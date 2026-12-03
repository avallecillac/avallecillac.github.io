/**
 * The glossary: Appendix B of the site. One entry per word, written by
 * Alejandro. Anything in [square brackets] is a placeholder for him to fill.
 *
 * An entry stays out of search engines, the sitemap and llms.txt until its
 * `ready` is set to true, so placeholders never get indexed. The page itself
 * is reachable (the † next to the site name links to it) but carries
 * `noindex` while no entry is ready.
 */
export interface GlossaryEntry {
  /** Anchor id: /glossary/#<id>. */
  id: string;
  word: string;
  /** How it sounds, e.g. /na·sa·YU·we/. */
  pronunciation?: string;
  /** Part of speech: n., v., adj. … */
  partOfSpeech?: string;
  /** Where the word comes from. */
  origin?: string;
  /** Numbered meanings. */
  senses: string[];
  /** An example sentence or a short scene. */
  example?: string;
  /** A red-pencil note in the margin. */
  note?: string;
  /** Set to true once the entry is written, to publish it to search engines. */
  ready: boolean;
}

export const glossary = {
  eyebrow: 'Appendix B',
  heading: 'Glossary',
  title: 'Glossary',
  description: 'Words this site uses, and what they mean to Alejandro Vallecilla, starting with nazayuwe.',
  intro: '[A line on what this glossary is. For example: the words behind this site, and what they mean to me.]',
  note: 'more words as the book goes on',
  entries: [
    {
      id: 'nazayuwe',
      word: 'nazayuwe',
      pronunciation: '/[how it sounds]/',
      partOfSpeech: '[n.]',
      origin: '[Where the word comes from: a language, a place, a person.]',
      senses: ['[What it means.]', '[Why your company carries this name.]'],
      example: '[An example sentence, or the moment you chose the name.]',
      note: '[a margin note, e.g. how people usually say it wrong]',
      ready: false,
    },
  ] as GlossaryEntry[],
};

export const readyEntries = () => glossary.entries.filter((e) => e.ready);

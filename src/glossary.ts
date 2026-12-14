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
  intro: 'The words behind this site, and what they mean to me.',
  note: 'more words as the book goes on',
  entries: [
    {
      id: 'nazayuwe',
      word: 'nazayuwe',
      pronunciation: '/na·sa·YU·we/',
      partOfSpeech: 'n.',
      origin: 'Nasayuwe (Nasa Yuwe), the language of the Nasa people in the region of Cauca, Colombia.',
      senses: [
        'The indigenous language of the Nasa people of Cauca, Colombia, literally “the language of the people”.',
        'The language I was exposed to growing up in Cali. As a child I could speak a few sentences and understand the language. It inspired the name of this site.',
      ],
      example:
        'Years later, an old friend reminded me how well I used to speak it. By then I had moved back to Medellín, and the language was gone.',
      note: 'I could once speak it. Now I have lost it.',
      ready: true,
    },
  ] as GlossaryEntry[],
};

export const readyEntries = () => glossary.entries.filter((e) => e.ready);

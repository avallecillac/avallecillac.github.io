/**
 * "About the author": the back of the book, after S. by J. J. Abrams and
 * Doug Dorst. A last page with the bio, red-pencil notes in its margins, and
 * things tucked into the book around it. Alejandro writes all of it.
 *
 * Anything in [square brackets] is a placeholder. Leave a field empty ('')
 * to hide that note or insert.
 */
export const authorPage = {
  title: 'About the author',
  description:
    'About Alejandro Vallecilla: cloud and platform engineer in Amsterdam, reader, and writer of short fiction in Spanish.',
  eyebrow: 'About the author',

  /** The bio, in the third person, like the last page of a novel. */
  bio: [
    '[A bio in the third person, set like the last page of a novel. Who he is, where he comes from, what he builds. Three or four sentences.]',
    '[A second paragraph: the reading, the writing, the tennis.]',
    '[A last line on the press: nazayuwe, Amsterdam.]',
  ],
  /** Margin notes beside the bio: one in red pencil, one in a second hand. */
  notes: {
    pencil: '[a note in your hand]',
    ink: '[a second hand? a friend’s reply, in blue]',
  },
  /** The page number at the foot of the page. */
  folio: '216',

  /**
   * The library card: real dates from the chapters, newest last. Keep it in
   * step with the chapters in src/landing.ts.
   */
  card: {
    title: 'Date due',
    rows: [
      { date: 'Aug 2010', what: 'SURA' },
      { date: 'Aug 2013', what: 'PSL' },
      { date: 'Feb 2019', what: 'albelli' },
      { date: 'Nov 2021', what: 'Schuberg Philis' },
      { date: 'Jul 2027', what: 'available', next: true },
    ],
  },

  /** A photo of you. Path under public/, e.g. '/images/alejandro.jpg'. Empty hides the polaroid. */
  photo: '',
  photoAlt: '[Describe the photo]',
  photoCaption: '[where it was taken]',

  /** A postcard to the reader. */
  postcard: '[a postcard to the reader: a few lines from Medellín, or from the next trip]',

  /** A ticket stub for what's next. */
  ticket: { kicker: 'Admit one', title: 'Writing Fiction', detail: 'Course · from January 2027' },

  /** "Also by the author": links, in the order they appear. */
  alsoBy: [
    { label: 'Ficción', detail: 'short stories', href: '/ficcion/' },
    { label: 'memfida.com', detail: 'articles and a podcast', href: 'https://memfida.com' },
    { label: 'nazayuwe†', detail: 'the glossary', href: '/glossary/#nazayuwe' },
  ],
};

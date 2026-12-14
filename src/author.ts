/**
 * "Who am I": the back of the book, after S. by J. J. Abrams and Doug Dorst.
 * A last page with the bio, red-pencil notes in its margins, and things
 * tucked into the book around it. Alejandro writes all of it.
 *
 * Anything in [square brackets] is a placeholder. Leave a field empty ('')
 * to hide that note or insert.
 */
export const authorPage = {
  title: 'Who am I',
  description:
    'Who is Alejandro Vallecilla: born in the USA, raised in Colombia, and now at home in Amsterdam. A reader, tennis player, traveller and writer of short fiction in Spanish.',
  eyebrow: 'Who is behind Nazayuwe',

  /** The bio, in the first person, like the last page of a novel. */
  bio: [
    'I was born in the USA in 1990, where my parents lived for over a decade, chasing the American dream. When I was three, we moved back to Colombia, where I grew up and lived until 2019.',
    'I studied computer science in Colombia and spent ten years working in large enterprises and software boutiques.',
    'In 2019 I moved to Amsterdam on a one-year contract and happened to find a new home here.',
    'I revived my long-held interests: tennis (the Netherlands has a large tennis community), reading literature, and travelling. I also picked up new ones: writing fiction, writing about technology, and hiking.',
  ],
  /** Margin notes beside the bio: one in red pencil, one in a second hand. */
  notes: {
    pencil: 'Alejandro Vallecilla',
    ink: '',
  },
  /** The page number at the foot of the page. */
  folio: '2027',

  /**
   * The library card: real dates from the chapters, newest last. Keep it in
   * step with the chapters in src/landing.ts.
   */
  card: {
    title: 'Life Timeline',
    rows: [
      { date: 'Jun 1990', what: 'Miami, FL, USA' },
      { date: 'Dec 1993', what: 'Medellín, Colombia' },
      { date: 'Aug 1995', what: 'Cali, Colombia' },
      { date: 'Jun 2002', what: 'Ayapel, Colombia' },
      { date: 'Dec 2003', what: 'Medellín, Colombia' },
      { date: 'Jan 2019', what: 'Amsterdam, Netherlands', next: true },
    ],
  },

  /**
   * Photos of you, as polaroids: the first goes under the timeline, the second
   * at the end of the right column. `src` is a path under public/. `position`
   * is the CSS object-position of the square crop. An empty caption is hidden.
   */
  photos: [
    {
      src: '/images/alejandro-library.jpeg',
      alt: 'Alejandro in a black hoodie, taking a selfie in a wood-panelled library with shelves of old books behind him.',
      caption: 'American Museum of Natural History, New York, USA',
      position: '50% 62%',
    },
    {
      src: '/images/alejandro-hiking.jpeg',
      alt: 'Alejandro smiling in a striped t-shirt, on the peak of a mountain in Slovenia.',
      caption: 'Bovec, Slovenia',
      position: '32% 45%',
    },
  ],

  /** A postcard to the reader. The stamp is drawn in CSS. */
  postcard: {
    kicker: 'Greetings from Colombia',
    text: 'If you haven’t been yet, visit Colombia: amazing people, a welcoming culture, and breathtaking landscapes.',
    sign: 'Alejandro',
  },

  /** A ticket stub for what's next. */
  ticket: { kicker: 'Instituto Cervantes', title: 'Writing Fiction', detail: 'Course · Utrecht, NL · from January 2027' },
};

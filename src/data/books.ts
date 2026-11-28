/**
 * The shelf. Ten books, in the order they are shown.
 *
 * Width, height, tilt and colour live here rather than in a random call at
 * build time, so the row is hand-placed: the same books stand the same way on
 * every build. Widths and heights stay inside the shelf's 18–34px and
 * 120–170px ranges, tilts inside 1.5 degrees either way.
 *
 * Colour is a shell token or a mix of two, never a literal: the palette is
 * still one paper, one ink and one amber.
 */

export type Book = {
  title: string;
  author: string;
  year: number;
  /** One line, first person; the only place on the page a book has an opinion. */
  note: string;
  /** Spine width in px, 18–34. */
  width: number;
  /** Spine height in px, 120–170. */
  height: number;
  /** Spine rotation in degrees, −1.5 to 1.5. */
  tilt: number;
  /** Two or three words, for the 12px spine label. */
  short: string;
  /** A background built from the shell's existing colour tokens. */
  colour: string;
};

export const books: Book[] = [
  {
    title: 'Designing Data-Intensive Applications',
    short: 'DDIA',
    author: 'Martin Kleppmann',
    year: 2017,
    note: 'The book that made distributed systems legible to me.',
    width: 34,
    height: 160,
    tilt: -1.2,
    colour: 'color-mix(in oklab, var(--ink) 10%, var(--paper))',
  },
  {
    title: 'AI Engineering',
    short: 'AI Eng',
    author: 'Chip Huyen',
    year: 2025,
    note: 'Where the model stops and the system starts.',
    width: 22,
    height: 142,
    tilt: 0.8,
    colour: 'color-mix(in oklab, var(--ink) 16%, var(--paper))',
  },
  {
    title: 'The Pragmatic Programmer',
    short: 'Pragmatic',
    author: 'Andrew Hunt and David Thomas',
    year: 1999,
    note: 'Advice I received often and understood badly.',
    width: 26,
    height: 154,
    tilt: -0.5,
    colour: 'color-mix(in oklab, var(--ink) 30%, var(--paper))',
  },
  {
    title: 'A Philosophy of Software Design',
    short: 'Philosophy',
    author: 'John Ousterhout',
    year: 2018,
    note: 'Depth over breadth, argued rather than asserted.',
    width: 19,
    height: 128,
    tilt: 1.4,
    colour: 'color-mix(in oklab, var(--ink) 12%, var(--paper))',
  },
  {
    title: 'Thinking in Systems',
    short: 'Systems',
    author: 'Donella Meadows',
    year: 2008,
    note: 'How a queue, a stock and a delay explain most outages.',
    width: 30,
    height: 168,
    tilt: -0.9,
    colour: 'color-mix(in oklab, var(--ink) 24%, var(--paper))',
  },
  {
    title: 'Site Reliability Engineering',
    short: 'SRE',
    author: 'Betsy Beyer, Chris Jones, Jennifer Petoff, Niall Richard Murphy',
    year: 2016,
    note: 'Error budgets, and why they are a management tool.',
    width: 24,
    height: 136,
    tilt: 0.3,
    colour: 'color-mix(in oklab, var(--ink) 8%, var(--paper))',
  },
  {
    title: 'The Art of Doing Science and Engineering',
    short: 'Hamming',
    author: 'Richard Hamming',
    year: 1997,
    note: 'The only career advice I have re-read.',
    width: 21,
    height: 170,
    tilt: -1.5,
    colour: 'color-mix(in oklab, var(--ink) 18%, var(--paper))',
  },
  {
    title: 'The Mom Test',
    short: 'Mom Test',
    author: 'Rob Fitzpatrick',
    year: 2013,
    note: "The reason bykami's first questions were wrong.",
    width: 18,
    height: 122,
    tilt: 1.1,
    colour: 'color-mix(in oklab, var(--ink) 26%, var(--paper))',
  },
  {
    title: 'Rework',
    short: 'Rework',
    author: 'Jason Fried and David Heinemeier Hansson',
    year: 2010,
    note: 'Small, unglamorous, and stubbornly practical.',
    width: 28,
    height: 150,
    tilt: -0.2,
    colour: 'color-mix(in oklab, var(--accent) 18%, var(--paper))',
  },
  {
    title: 'Build',
    short: 'Build',
    author: 'Tony Fadell',
    year: 2022,
    note: 'What shipping a physical product does to a software habit.',
    width: 32,
    height: 164,
    tilt: 1,
    colour: 'color-mix(in oklab, var(--ink) 34%, var(--paper))',
  },
];

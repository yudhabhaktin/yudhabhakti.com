# Task: add the bookshelf, and the two missing frames

Two additions to the home page, after the motion pass: a bookshelf, and the tenth journey
frame. Both must match the existing shell's language — ink on paper, one amber accent,
halftone only where it is already used, no new colours.

## A. The bookshelf

Create `src/data/books.ts` exporting an array of ten books, then
`src/components/Bookshelf.astro` to render them as spines on a shelf, and add a section
`08 Reading` to `src/pages/index.astro` between `07 Activity` and the colophon.

The books, in this order, exactly as written:

| Title | Author | Year | Note (one line, your own words, no spoilers) |
|---|---|---|---|
| Designing Data-Intensive Applications | Martin Kleppmann | 2017 | The book that made distributed systems legible to me. |
| AI Engineering | Chip Huyen | 2025 | Where the model stops and the system starts. |
| The Pragmatic Programmer | Andrew Hunt and David Thomas | 1999 | Advice I received often and understood badly. |
| A Philosophy of Software Design | John Ousterhout | 2018 | Depth over breadth, argued rather than asserted. |
| Thinking in Systems | Donella Meadows | 2008 | How a queue, a stock and a delay explain most outages. |
| Site Reliability Engineering | Betsy Beyer, Chris Jones, Jennifer Petoff, Niall Richard Murphy | 2016 | Error budgets, and why they are a management tool. |
| The Art of Doing Science and Engineering | Richard Hamming | 1997 | The only career advice I have re-read. |
| The Mom Test | Rob Fitzpatrick | 2013 | The reason bykami's first questions were wrong. |
| Rework | Jason Fried and David Heinemeier Hansson | 2010 | Small, unglamorous, and stubbornly practical. |
| Build | Tony Fadell | 2022 | What shipping a physical product does to a software habit. |

The notes are first person and in his voice; they are the only place on the page where a
book gets an opinion. Do not add a review, a rating, a star, or a "currently reading" state.

**Behaviour**
- Spines sit on a single rule — the shelf — with varying widths (18–34px), heights (120–170px)
  and a rotation of at most 1.5 degrees either way, so the row reads hand-placed. Width,
  height and colour come from the data, not from a random call at build time.
- The spine carries the title set vertically, in the same mono face as the captions, ink on
  `--surface`, with the author in smaller type at the foot.
- On hover or keyboard focus the spine lifts 6px, its edge gains the amber rule, and a
  typographic cover slides out above the shelf: title in serif, author and year in mono, the
  note in sans. It is a real element in the DOM, not a `title` attribute.
- The whole shelf is a `ul`; each book is a `button` inside an `li`, so it is reachable by
  keyboard and announced as "Title, by Author, Year". Escape closes an open cover. Only one
  cover open at a time.
- Below 34rem the shelf scrolls horizontally with `scroll-snap-type: x mandatory`, one book
  per snap, and the cover opens inline beneath the spine rather than above it.
- With `prefers-reduced-motion: reduce`, the cover appears without the slide and the spine
  does not lift.

**Budget:** at most 1.5 KB of inline JavaScript.

## B. The tenth frame: SSC

`src/components/ContactStrip.astro` currently draws nine frames. Insert a tenth between
FACTORY and BYKAMI:

| # | Year | Label | Silhouette |
|---|---|---|---|
| 08 | 2025 | SSC | a wide low block with two rows of identical windows and a shared roof line |
| 09 | 2025 | BYKAMI | the existing booth |
| 10 | 2026 | FMCG | the existing office block |

Renumber the frames and keep every existing behaviour: halftone fill, the last-frame amber
mark, the reveal stagger and the hover lift. The strip already scrolls horizontally below
the frame width; ten frames must still snap so the last one can be reached in full.

## Rules

- No new dependencies, no images, no webfonts.
- Edit: `src/data/books.ts` (new), `src/components/Bookshelf.astro` (new),
  `src/components/ContactStrip.astro`, `src/pages/index.astro`, `src/styles/shell.css`.
- Do not touch `global.css`, `consts.ts`, `wrangler.jsonc`, or any other page.
- No new colours; the amber stays a single accent.

## Verify before reporting

1. `pnpm build`, `pnpm verify` — PASS/FAIL with output.
2. Report the inline script bytes for the shelf, and the height of the shelf section at
   1440px and 390px.
3. Confirm the shelf is keyboard-reachable: list the tab order you expect through it.
4. Confirm the tenth frame is reachable in the scroll container at 390px, with its full
   caption visible.
5. Confirm `prefers-reduced-motion` covers every new transition.

Do not commit or push.

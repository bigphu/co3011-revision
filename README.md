# CO3011 revision

Final exam revision site for Software Project Management. Each chapter has four parts: **Theory**, **Cheat sheet**, **Try it** and **Practice**. The **Final Exam Practice** tab has the exam format, the quiz from the slides, two papers of 60 questions, a timed exam simulator, flashcards, lookup tables and your progress.

It is a plain static site: no build step, no server and no external services. KaTeX and the fonts are in `vendor/`.

## Put it on GitHub Pages

1. Create a repository and upload **the contents of this folder**, so that `index.html` is at the top level. Include `.nojekyll`.
2. Open **Settings → Pages**. Under *Build and deployment* choose **Deploy from a branch**, then branch `main` and folder `/ (root)`. Save.
3. After a minute or two the site is at `https://<user>.github.io/<repository>/`.

A Pages site is public, and so is its content. You can also open `index.html` directly from your disk.

## Add or change content

All content is in `data/content.js`; the app only reads it. The calculators and matching exercises are in `js/labs.js`. A question looks like this:

```json
{
 "id": "q9-11",
 "topic": "9.4",
 "type": "calc",
 "level": "medium",
 "question": "EV is £80 and AC is £100. What is the CPI?",
 "options": ["1.25", "0.80", "−20", "20"],
 "answer": 1,
 "why": ["Upside down.", "80 ÷ 100 = 0.80.", "This is CV.", "The sign is wrong and this is not a ratio."],
 "hint": "Start with EV.",
 "checks": [["80/100", 0.8]]
}
```

- `answer` counts from 0. `why` has one reason per option, in the same order.
- `topic` must be the number of an existing note; the chapter comes from it.
- `type`: `concept`, `false`, `calc`, `spot`, `method` or `idea`. `level`: `easy`, `medium` or `hard`.
- `checks` is optional: calculations that the check script recomputes.
- Never reuse or renumber an `id`: saved progress depends on it.
- Text can use `**bold**`, `*italic*`, `x^2^` and formulas between `$…$`. Write a dollar sign as `\\$`.

Cards have `front`, `back` and `why`. Drills have `question`, `steps` and `markScheme`; each step is a list of lines. `sheet` holds the cheat-sheet cards, `which` the decision tables, `papers` the question ids of Paper A and Paper B, and `figures` the drawings.

Then check your edits (needs Node.js): `node tools/check.mjs`. It validates every question, renders every formula, recomputes the calculations, runs every calculator once and prints the counts per chapter.

## Progress

Progress is saved in the browser (local storage). Use **Final Exam Practice → Progress → Export / Import** to move it to another device.

Third-party files: KaTeX (MIT, `vendor/katex/LICENSE`), Archivo, Source Serif 4 and JetBrains Mono (SIL OFL 1.1, licences in `vendor/fonts/`).

# The Assessor's Desk

An interactive learning game about **TMMi Level 3** and **TMMi assessments (TAMAR)**.
SENG 440 TMMi Learning Material Project · Co-group CO1 · Team G05 · Scope units K4, K5, K6.

## Run it

- Double-click `index.html`. It works offline in any modern browser. Nothing to install.
- Or open `assessors-desk-single-file.html`. It is the same game in one file.
- Online: upload this folder to a GitHub repository, then turn on **Settings → Pages**.

## Files

| File | What it is |
|---|---|
| `index.html` | The page |
| `css/style.css` | Styles |
| `css/theme.css` | Case-file look: fonts, colours, paper textures |
| `js/content.js` | **All content**: case, evidence, tasks, expert answers, feedback, misconceptions, pre-/post-test |
| `js/game.js` | Game layer: XP, ranks, stars, badges, sound, confetti |
| `js/plain.js` | Writes abbreviations (TO, G1, P1.1…) out in full on screen |
| `js/art.js` | Drawn portraits, document icons, case title card |
| `js/cases.js` | Clues, suspects, Room 3 hearings, rulebook cards, room chats and the Flu Monday timeline |
| `js/story.js` | Casebook, chat interludes, timeline reveal and the training desk tutorial |
| `js/detective.js` | Investigation screens |
| `js/engine.js` | Game engine: screens, scoring, feedback, saving progress, export, instructor view |
| `assessors-desk-single-file.html` | Everything bundled into one file |

## Game features

- Detective cases: Room 1 searches desks, Room 2 rebuilds the outage timeline and questions witnesses, Room 3 is a board hearing. Suspects are confronted with evidence, and deductions come one at a time. Clues and suspects are in `js/cases.js`.
- Room 3 hearings (T6–T9): a witness gives testimony; the learner picks the false line and presents a TAMAR/TMMi rule card or a clue found in Rooms 1–2. Every false line can be broken by a rule, so a skipped clue never blocks the game.
- Training desk: a one-minute playable tutorial (find a clue, break a story, meet the tools) between the entrance check and Room 1. It can be skipped.
- Objective bar under the case map: always says what to do next.
- Casebook (top bar): clues, broken stories, your ratings, the rulebook, and the Flu Monday timeline, which unlocks piece by piece as the matching clues are found.
- Credibility meter (⚖️): Buse's trust. Wrong confrontations or objections and low-star tasks lower it; correct ones raise it. Like XP, it never changes task points or test scores.
- Chat interludes when each room opens (Buse, the CTO and leaked team chats).
- XP, five ranks, 1–3 stars per task, streaks and seven badges.
- Three hints for the whole case (30 XP each).
- Rating stamps, drag-or-tap matching cards, one test question at a time, case map, sound (mute button at the top).
- Test answer options are shuffled for each learner, in the same order in the pre- and post-test. Saved answers still use the original option index.
- XP and credibility are separate from task points and the pre-/post-test, so learning results are unchanged. The pre-/post-test is framed in the story as Buse's entrance and exit check.
- Ranks, badge names, hints and Buse's lines are in the `game` section of `js/content.js`.

## Rebuild the single-file version

Run `python3 build.py` after any change.

## Edit the content

Change text only in `js/content.js`. Every task has:
`parts` (questions), `why` (explanation), `refs` (TMMi/TAMAR pages), `outcomes` and `owner`.
Misconceptions are linked with `mis` (on options) or `misOn` (on ratings).

## Instructor view

Click **Instructor view** at the bottom of the page and enter PIN **440**.
It shows all expert answers, the alignment table, the test key, a jump menu and export of all sessions.

## References

TMMi Framework model V2.0 (TMMi Foundation) and TAMAR Release 1.3. The case and company are fictional.

# Hangman ("Mèo leo thang") Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship an English hangman game at `/learn/hangman` that drills spelling of words the user has already learned, with a cat-climbing-a-ladder visual, hints that cost points, combos, and a "practise missed words" button.

**Architecture:** Pure game logic (word eligibility, round picking, guessing, scoring) lives in `src/features/games/hangman.ts` with unit tests. `src/pages/HangmanPage.tsx` loads words from Dexie the same way `MatchGamePage.tsx` does and renders the game. Missed words go to the existing `practiceHref()` (no schedule/XP change). No DB schema change.

**Tech Stack:** React 19, TypeScript, Dexie (`db.words`, `db.reviews`), Vitest, Tailwind, react-router.

**Spec:** `docs/superpowers/specs/2026-11-30-hangman-design.md`

## Global Constraints

- English only (`language === 'en'`). No change to FSRS state, review logs, ladder or XP.
- Round size 6 words; play with fewer if available but minimum 3; below 3 show an `EmptyState` like Match.
- Eligible word: has `meaningOf(w)`, matches `/^[a-z][a-z' -]*$/i`, has 3–14 letters (spaces, `-`, `'` not counted and shown pre-revealed).
- 6 lives per word; wrong letter −1 life; wrong whole-word guess −2 lives.
- Hint costs: audio 20, IPA 15, example cloze 25; each usable once per word.
- Word score: `100 + 10 × livesLeft + 5 × hiddenLettersWhenSolvedByWord − hintCost`, floor 10, then × combo multiplier.
- Combo multiplier: streak position 1–2 → ×1, 3–4 → ×1.5, ≥5 → ×2; a lost word resets the streak.
- Sources: `today | learning | leech | starred`; default `today` when it yields ≥3 eligible words, else `learning`. URL param `?source=`.
- Best score in `localStorage` key `vm-hangman-best`, object keyed by source; wrap reads/writes in try/catch.
- Route `/learn/hangman`; UI copy in Vietnamese; respect `prefers-reduced-motion`.
- Commit messages in English, no `Co-Authored-By` lines. Work on branch `feat/hangman-game`.

## Review Focus

- Multi-word or hyphenated words (`ice cream`, `well-known`, `don't`): separators pre-revealed, never counted as letters or lives.
- Case: guesses `A` and `a` are the same; a whole-word guess ignores case and surrounding spaces.
- Repeating an already-guessed letter does nothing (no life lost, no sound).
- Typing a letter while the whole-word input is focused must not also count as a letter guess (`useKeys` already skips inputs; keep the input a real `<input>`).
- `meaningVi` with `;` shows only the first part; a word without examples hides the cloze hint button instead of crashing.

---

### Task 1: Game logic

**Files:**
- Create: `src/features/games/hangman.ts`
- Test: `src/features/games/hangman.test.ts`

**Interfaces:**
- Consumes: `WordCard` from `@/db/types`, `meaningOf` from `@/features/study/spec`, `shuffle` from `@/features/study/distractors`.
- Produces:
  - `MAX_LIVES = 6`, `ROUND_SIZE = 6`, `MIN_ROUND = 3`, `HINT_COST = { audio: 20, ipa: 15, example: 25 } as const`, `type Hint = keyof typeof HINT_COST`
  - `isHangmanWord(w: Pick<WordCard, 'word' | 'meaningVi' | 'meaningEn'>): boolean`
  - `pickRound(words: WordCard[], rng?: () => number): WordCard[]` — eligible only, shuffled, at most `ROUND_SIZE`, `[]` if fewer than `MIN_ROUND`.
  - `interface WordState { answer: string; guessed: string[]; lives: number; hints: Hint[]; status: 'playing' | 'won' | 'lost'; solvedByWordHidden: number }`
  - `newWordState(answer: string): WordState`
  - `masked(s: WordState): string[]` — one entry per character; letters not yet guessed are `''`, separators returned as-is.
  - `guessLetter(s: WordState, letter: string): WordState`
  - `guessWord(s: WordState, text: string): WordState`
  - `useHint(s: WordState, hint: Hint): WordState` (name it `takeHint` to avoid React's `use*` lint rule)
  - `wordScore(s: WordState): number` — 0 unless `won`
  - `comboMultiplier(streak: number): number` — `streak` is the 1-based count of consecutive wins including this one.

- [ ] **Step 1: Write the failing tests** in `hangman.test.ts`:
  - `isHangmanWord`: true for `last`, `ice cream`, `well-known`, `don't`; false for `ox` (2 letters), `a2b`, `extraordinarily` (15 letters), a word with no meaning.
  - `pickRound`: 10 eligible → length 6; 2 eligible + 5 ineligible → `[]`; 4 eligible → length 4.
  - `masked(newWordState('ice cream'))` equals `['', '', '', ' ', '', '', '', '', '']`.
  - `guessLetter` on `last`: `'A'` reveals index 1 and keeps 6 lives; `'z'` → lives 5; `'z'` again → state unchanged; all letters guessed → `status 'won'`; 6 wrong → `status 'lost'`.
  - `guessWord(' LAST ', ...)` on `last` with no letters guessed → `won`, `solvedByWordHidden === 4`; wrong word → lives −2; wrong word at 1 life → `lost` with lives 0.
  - `takeHint` twice with `'ipa'` → `hints` contains it once.
  - `wordScore`: won with 6 lives, solved by letters, no hints → 160; won by word with 4 hidden, 6 lives, `ipa` hint → `100 + 60 + 20 − 15 = 165`; won with 1 life and all three hints → `100 + 10 − 60 = 50` (the floor of 10 is a guard, not reachable with current costs); lost → 0.
  - `comboMultiplier`: 1→1, 2→1, 3→1.5, 4→1.5, 5→2, 9→2.

- [ ] **Step 2: Run** `npx vitest run src/features/games/hangman.test.ts` — Expected: FAIL, module not found.

- [ ] **Step 3: Implement** the interfaces above in `hangman.ts`. Letters compared lower-case; `guessed` stores lower-case letters; a guess after `status !== 'playing'` returns the state unchanged; the final score is rounded with `Math.round`.

- [ ] **Step 4: Run** `npx vitest run src/features/games/hangman.test.ts` — Expected: PASS.

- [ ] **Step 5: Commit** — `git add src/features/games && git commit -m "Add hangman game logic"`

---

### Task 2: Hangman page and route

**Files:**
- Create: `src/pages/HangmanPage.tsx`
- Modify: `src/App.tsx` (lazy import next to `MatchGamePage`, route `{ path: '/learn/hangman', element: <HangmanPage /> }` after `/learn/match`)

**Interfaces:**
- Consumes: everything from Task 1; `db.words`, `db.reviews` (`at` index); `isLeech` from `@/lib/status`; `useSpeak().say(text, 'en')`; `useKeys(active, handler)`; `playCorrect`/`playWrong` from `@/lib/sounds`; `Confetti`; `Button`, `Card`, `EmptyState`, `PageHeader`, `selectClass`, `cx` from `@/components/ui`; `posLabel(w.pos, 'en')`; `useSettings().showEmoji`; `practiceHref` from `@/features/study/items`.
- Produces: default export `HangmanPage`.

- [ ] **Step 1: Load the pool.** Mirror `MatchGamePage.newGame`: English words; `learning` = `!!w.srs`, `leech` = `isLeech(w)`, `starred` = `w.starred`, `today` = ids of `db.reviews.where('at').aboveOrEqual(startOfToday)` with `cardType === 'word'`. Then `pickRound`. Source state initialised from `?source=` (invalid → default rule in Global Constraints) and switchable with a `<select aria-label="Nguồn từ">` like Match.

- [ ] **Step 2: Render one word.** Header shows "Từ 3/6", score, combo badge when multiplier > 1. Clue card: first part of `meaningOf(w)` (split on `;`), emoji when `settings.showEmoji && w.emoji`, `posLabel`. Masked word as letter tiles. Cat ladder SVG with `MAX_LIVES` rungs; broken rungs = `MAX_LIVES - lives`, animated with `transform`/`opacity` and `motion-reduce:` classes. On-screen QWERTY (3 rows, buttons ≥ 40px tall, used letters disabled and coloured right/wrong) plus physical keys via `useKeys(status === 'playing', …)` for `/^[a-z]$/i`. A form with `<input>` + "Đoán cả từ" button calls `guessWord`. Hint buttons show their cost; the example button is hidden when `w.examples` is empty; the example is shown with the answer replaced by `____` (case-insensitive).

- [ ] **Step 3: Resolve a word.** Win: `playCorrect()`, `say(w.word, 'en')`, add `wordScore × comboMultiplier(streak)` to the total, streak +1. Loss: `playWrong()`, reveal the answer with its first example, streak = 0, push the id to `missed`. Then a "Từ tiếp" button (or Enter) moves on.

- [ ] **Step 4: Round end.** Total score, best for this source from `vm-hangman-best`, `<Confetti />` when beaten (save the new best), list of the round's words with meaning and ✓/✗, button "Ôn lại {n} từ đoán sai" → `navigate(practiceHref(missed.map((id) => ({ cardType: 'word', id }))))` shown only when `n > 0`, and "Chơi màn mới".

- [ ] **Step 5: Verify** `npm run typecheck` passes, then `npm run dev`, open `/learn/hangman` at 390px width after finishing onboarding with English: play a full round winning one word by letters, one by whole word, and losing one; confirm lives, score, combo, best score and the practise button URL (`/learn/session?mode=practice&cards=w:…`).

- [ ] **Step 6: Commit** — `git add src/pages/HangmanPage.tsx src/App.tsx && git commit -m "Add Mèo leo thang hangman page"`

---

### Task 3: Entry points

**Files:**
- Modify: `src/pages/LearnPage.tsx` (the "Luyện thêm" `ModeGroup`, after the Ghép cặp row)
- Modify: `src/pages/HomePage.tsx` (the "Đổi gió vài phút" grid)
- Modify: `src/features/study/SessionPage.tsx` (daily summary actions, near "Học thêm thẻ mới")

**Interfaces:**
- Consumes: route `/learn/hangman` from Task 2; `Outcome` items in the summary (`cardType`, `id`) to know whether English words were studied.

- [ ] **Step 1:** LearnPage: `<ModeRow to="/learn/hangman" icon={<Cat className="size-5" />} tone="amber" title="Mèo leo thang" sub="Nhìn nghĩa, đánh vần từ tiếng Anh trước khi thang gãy" />` (`Cat` from `lucide-react`).
- [ ] **Step 2:** HomePage: add `<Quick to="/learn/hangman" icon={<Cat />} title="Mèo leo thang" sub="Đoán từ, cứu mèo" tone="bg-sun-300 text-ink-950" />` and change the grid to `grid-cols-2 sm:grid-cols-3 lg:grid-cols-5`.
- [ ] **Step 3:** SessionPage daily summary: when any outcome is an English word card, show a secondary `<Link to="/learn/hangman?source=today">` button "Chơi Mèo leo thang với từ vừa học". Decide "English word" from the session's word cards (load the outcome word ids' `language` if the outcome lacks it).
- [ ] **Step 4: Verify** `npm run typecheck && npx vitest run` — all pass; in the browser the three links open the game, the summary link starts with source "Hôm nay".
- [ ] **Step 5: Commit** — `git add src/pages/LearnPage.tsx src/pages/HomePage.tsx src/features/study/SessionPage.tsx && git commit -m "Link hangman from Learn, Home and session summary"`

---

### Task 4: Final check

- [ ] **Step 1:** `npm run typecheck && npx vitest run && npm run build` — all green.
- [ ] **Step 2:** `graphify update .` (project rule after code changes).
- [ ] **Step 3:** Commit the spec and plan docs with the graph: `git add docs/superpowers graphify-out && git commit -m "Add hangman design, plan and refresh code graph"`.

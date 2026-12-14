# Graph Report - vocamaster  (2026-12-14)

## Corpus Check
- 710 files · ~4,850,959 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 1844 nodes · 6328 edges · 73 communities (69 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 66 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1bce409c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- cx
- ImagePicker.tsx
- study/store.ts
- dependencies
- useSettings
- SettingsPage.tsx
- scripts/enrich.ts
- db
- JourneyPage.tsx
- HomePage.tsx
- study/store.test.ts
- importer.ts
- score.ts
- OnboardingPage.tsx
- common.ts
- tools
- vitest
- settings.ts
- kinds.ts
- chinese.ts
- normalize.ts
- prefill.ts
- devDependencies
- lib/examples.ts
- LibraryPage.tsx
- SessionPage
- compilerOptions
- spec.ts
- LookupProvider.tsx
- data-schema.ts
- Importers.tsx
- PlacementQuiz.tsx
- SessionPage.tsx
- engine.test.ts
- english.ts
- compilerOptions
- Importers.tsx
- HanziWriterViews.tsx
- Button
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- MatchGamePage.tsx
- update.test.ts
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- WordComposer.tsx
- plan.ts
- WordCard
- extras
- chinese.ts
- DataDecksPage.tsx
- reminder-sw.js
- types.ts
- vitest
- legacyRoutes.ts
- Rà soát câu ví dụ (cập nhật 2026-11-15)
- Luyện viết chữ Hán Implementation Plan
- vercel.json
- tsconfig.json
- CLAUDE.md
- dev-entrypoint.sh
- SpeechNotice.tsx
- tsconfig.test.json
- App.tsx
- getDailyCounts
- add/store.ts
- validate.ts
- package.json
- cloud.ts
- vite.config.ts
- 2026-12-06-hanzi-writing-design.md
- queue.ts

## God Nodes (most connected - your core abstractions)
1. `cx()` - 156 edges
2. `Button()` - 104 edges
3. `Card()` - 79 edges
4. `useSettings()` - 75 edges
5. `Language` - 66 edges
6. `vitest` - 60 edges
7. `react` - 60 edges
8. `SessionPage()` - 58 edges
9. `db` - 51 edges
10. `lucide-react` - 49 edges

## Surprising Connections (you probably didn't know these)
- `Task 1: `pickWritingRound`` --references--> `pickWritingRound()`  [INFERRED]
  docs/superpowers/plans/2026-12-06-hanzi-writing.md → src/features/games/writing.ts
- `Task 2: `WritingPage` + route + link` --references--> `WritingPage()`  [INFERRED]
  docs/superpowers/plans/2026-12-06-hanzi-writing.md → src/pages/WritingPage.tsx
- `Task 1: Game logic` --references--> `WordCard`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/db/types.ts
- `Review Focus` --references--> `useKeys()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/hooks/useKeys.ts
- `Thiết kế` --references--> `useKeys()`  [INFERRED]
  docs/superpowers/specs/2026-11-30-hangman-design.md → src/hooks/useKeys.ts

## Import Cycles
- 2-file cycle: `src/components/Mascot.tsx -> src/components/ui.tsx -> src/components/Mascot.tsx`

## Communities (73 total, 4 thin omitted)

### Community 0 - "cx"
Cohesion: 0.14
Nodes (32): ChineseText(), DiffView(), zhFont(), CopybookWord(), StoredImage(), Badge(), cx(), StickyActions() (+24 more)

### Community 1 - "ImagePicker.tsx"
Cohesion: 0.06
Nodes (52): @anthropic-ai/sdk, ImagePicker(), InlineImageKey(), submit(), KEY_HELP, PendingImage, AI_PROVIDERS, AiError (+44 more)

### Community 2 - "study/store.ts"
Cohesion: 0.11
Nodes (26): refreshCompanions(), LadderLevel, coveredByKnown(), easiest(), isComprehensible(), known, unknownWords(), LadderResult (+18 more)

### Community 3 - "dependencies"
Cohesion: 0.11
Nodes (18): dependencies, @anthropic-ai/sdk@^1.3.0, dexie@^4.4.7, dexie-react-hooks@^4.4.0, emojilib@^4.0.3, hanzi-writer@^3.7.3, lucide-react@^1.64.0, pinyin-pro@^3.29.5 (+10 more)

### Community 4 - "useSettings"
Cohesion: 0.15
Nodes (27): dexie-react-hooks, react, CharReading, ChineseChars(), HanVietLine(), loadPinyin(), PinyinFn, RadicalChips() (+19 more)

### Community 5 - "SettingsPage.tsx"
Cohesion: 0.07
Nodes (56): buildIcs(), isReminderDue(), localDayKey(), pad(), parseTime(), ReminderSettings(), toggle(), checkNow() (+48 more)

### Community 6 - "scripts/enrich.ts"
Cohesion: 0.11
Nodes (34): AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, batchStates(), cachedIds(), collectBatches() (+26 more)

### Community 7 - "db"
Cohesion: 0.14
Nodes (29): inputClass, db, defaultDeckTitle(), userSentenceDeck(), defaultDeckId(), kindOf(), MoveBar(), move() (+21 more)

### Community 8 - "JourneyPage.tsx"
Cohesion: 0.08
Nodes (64): bossHp(), bossStars(), catReply(), chainQuestion(), chainStart(), choiceCount(), continuations(), CONTRAST (+56 more)

### Community 9 - "HomePage.tsx"
Cohesion: 0.12
Nodes (32): Brand(), Layout(), NAV, ProgressCard(), SideLink(), Mascot(), MascotName, urls (+24 more)

### Community 10 - "study/store.test.ts"
Cohesion: 0.18
Nodes (12): ts-fsrs, learn(), isShortTerm(), reviewCard(), scheduler(), schedulers, applyLadder(), cancelAuto() (+4 more)

### Community 11 - "importer.ts"
Cohesion: 0.15
Nodes (21): buildSituationCards(), buildWordCard(), companionContent(), LinkableWord, linkKeywords(), SENTENCE_PERSONAL_FIELDS, SITUATION_TITLES, situationDeckId() (+13 more)

### Community 12 - "score.ts"
Cohesion: 0.07
Nodes (50): pinyin-pro, applyHintCap(), bestOfAlternatives(), CharPinyin, chineseNumber(), EN_ONES, EN_TENS, englishNumberWords() (+42 more)

### Community 13 - "OnboardingPage.tsx"
Cohesion: 0.11
Nodes (36): getCharProgress(), LevelInfo, levelInfo(), RANKS, totalXp(), XP_CORRECT, XP_WRONG, xpForLevel() (+28 more)

### Community 14 - "common.ts"
Cohesion: 0.13
Nodes (16): { ctx, zhRaw }, proposals, raws, download(), main(), Source, SOURCES, ENRICHED_DIR (+8 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "vitest"
Cohesion: 0.16
Nodes (20): studyClock(), counted(), countedMs(), dailyGoal(), estimateSessionMinutes(), EXTRA_ROUND_SEC, forgetRate(), Log (+12 more)

### Community 17 - "settings.ts"
Cohesion: 0.09
Nodes (39): BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), chooseBackupDir(), DirHandle, filesToPrune(), folderBackupSupported() (+31 more)

### Community 18 - "kinds.ts"
Cohesion: 0.07
Nodes (25): captureMiddleware, ChangeListener, listeners, onLocalChange(), TABLE_KIND, diff(), Dirty, SyncItem (+17 more)

### Community 19 - "chinese.ts"
Cohesion: 0.17
Nodes (16): applyTone(), containsChineseWord(), MARK_TO_TONE, numericToMarks(), segmentChinese(), splitTone(), TONE_MARKS, toneVariants() (+8 more)

### Community 20 - "normalize.ts"
Cohesion: 0.18
Nodes (27): log(), readLines(), buildCedict(), buildChinese(), buildCvdictCompact(), buildEnglish(), CsvRow, cvKey() (+19 more)

### Community 21 - "prefill.ts"
Cohesion: 0.17
Nodes (19): aiPatch(), AiWordInfo, emptyDraft(), prefillWord(), resolveEnglishBase(), run, swimming, tatoeba (+11 more)

### Community 22 - "devDependencies"
Cohesion: 0.13
Nodes (15): devDependencies, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, @types/node@^26.6.6, @types/react@^19.3.0, @types/react-dom@^19.3.0, typescript@^7.0.2, unbzip2-stream@^1.4.3 (+7 more)

### Community 23 - "lib/examples.ts"
Cohesion: 0.14
Nodes (24): buildCandidates(), check(), gatherExamples(), norm(), now, countHanzi(), containsEnglishWord(), englishMatchPatterns() (+16 more)

### Community 24 - "LibraryPage.tsx"
Cohesion: 0.05
Nodes (70): LearnPage, DeckScope, deckScope(), isCompanionDeck(), DeckFilter(), SelectMark(), SelectToggle(), BaseProps (+62 more)

### Community 25 - "SessionPage"
Cohesion: 0.10
Nodes (33): HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice(), CharProgress, CharState, hanChars() (+25 more)

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "spec.ts"
Cohesion: 0.11
Nodes (33): WordTarget, chooseDistractors(), buildSentenceSpec(), buildSpec(), buildWordSpec(), cap(), capabilities(), choice() (+25 more)

### Community 28 - "LookupProvider.tsx"
Cohesion: 0.33
Nodes (11): DeckSelect(), deckTitleOf(), ensureDefaultDeck(), readLast(), useDeckChoice(), userWordDeck(), BulkWords(), LookupContext (+3 more)

### Community 29 - "data-schema.ts"
Cohesion: 0.08
Nodes (24): zod@^4.6.7, zod, LABEL_THEME, byId, data, FILES, appLevel(), CollocationSchema (+16 more)

### Community 30 - "Importers.tsx"
Cohesion: 0.13
Nodes (33): Task 1: Game logic, COLORS, Confetti(), allRevealed(), comboMultiplier(), guessLetter(), guessWord(), Hint (+25 more)

### Community 31 - "PlacementQuiz.tsx"
Cohesion: 0.27
Nodes (10): knownBands(), pickPlacementQuestions(), PlacementWord, words, wordsInBands(), PLACEMENT_BANDS, PlacementOutcome, PlacementQuiz() (+2 more)

### Community 32 - "SessionPage.tsx"
Cohesion: 0.09
Nodes (27): CardType, ExerciseResult, AnswerSignal, availableExercises(), CardCapabilities, EXERCISE_LABEL, ExerciseKind, FAST_MS (+19 more)

### Community 33 - "engine.test.ts"
Cohesion: 0.23
Nodes (6): NEW_STUDY_STATE, loadManifest(), opened, needsImport(), missingBuiltinDecks(), restoreBuiltinDecks()

### Community 34 - "english.ts"
Cohesion: 0.31
Nodes (10): adjForms(), ADJS, englishWordForms(), MODALS, nounForms(), PLURALS, sForm(), shouldDouble() (+2 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "Importers.tsx"
Cohesion: 0.13
Nodes (24): AddPage, ToastMessage, useToast(), addCaptured(), CaptureGuide(), Candidate, CandidateList(), inboxCount() (+16 more)

### Community 37 - "HanziWriterViews.tsx"
Cohesion: 0.36
Nodes (8): hanzi-writer, charDataLoader(), loadWriter(), strokeColors(), StrokeOrder(), WriterCtor, WritingQuiz(), WritingResult

### Community 38 - "Button"
Cohesion: 0.10
Nodes (44): lucide-react, react-router, GuidePage, HandsFreePage, MatchGamePage, PlacementPage, SourcesPage, FlipCard() (+36 more)

### Community 39 - "VocaMaster"
Cohesion: 0.14
Nodes (13): 10. Cấu trúc thư mục, 11. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Đồng bộ giữa các thiết bị (không bắt buộc), 6. Bắt câu (+5 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "MatchGamePage.tsx"
Cohesion: 0.14
Nodes (17): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Review Focus, Task 2: Hangman page and route, Task 3: Entry points, Task 4: Final check, Cách tiếp cận đã chọn, Mục đích (+9 more)

### Community 42 - "update.test.ts"
Cohesion: 0.25
Nodes (8): A, apple(), B, importWith(), meta, P, pear(), zhMeta

### Community 43 - "ActiveClock"
Cohesion: 0.26
Nodes (4): ActiveClock, ACTIVITY, IDLE_GAP_MS, clockAt()

### Community 44 - "Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)"
Cohesion: 0.18
Nodes (10): EN A2 (20/1411), EN B1 (20/2445), EN B2 (20/2778), EN C1 (20/1064), Mẫu kiểm tra thủ công (20 mục/cấp, seed 42), ZH HSK1 (20/508), ZH HSK2 (20/752), ZH HSK3 (20/955) (+2 more)

### Community 45 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, data:enrich, data:fetch, data:normalize, data:validate, dev, preview (+3 more)

### Community 46 - "WordComposer.tsx"
Cohesion: 0.21
Nodes (15): ImageRef, clearComposerDraft(), ComposerDraft, loadComposerDraft(), saveComposerDraft(), ExampleOption, ImageChoice, SuggestSource (+7 more)

### Community 47 - "plan.ts"
Cohesion: 0.39
Nodes (5): ManifestDeck, levelLadder(), ORDER, starterPlan(), decks

### Community 48 - "WordCard"
Cohesion: 0.16
Nodes (12): WordCard, exampleFor(), hanCount(), pickWritingRound(), ROUND_SIZE, now, WritingItem, DistractorCandidate (+4 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "chinese.ts"
Cohesion: 0.20
Nodes (12): FINAL_VI, FINALS, INITIAL_VI, INITIALS, MARK, PALATAL, placeTone(), RETROFLEX (+4 more)

### Community 51 - "DataDecksPage.tsx"
Cohesion: 0.16
Nodes (28): LangMark(), ProgressBar(), deckTitle(), importWordDeck(), Manifest, setDeckEnabled(), wordDeckId(), renameDeck() (+20 more)

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - "types.ts"
Cohesion: 0.19
Nodes (15): dexie, VocaDB, Deck, Dialogue, DialogueLine, ReviewLog, SentenceCard, Setting (+7 more)

### Community 54 - "vitest"
Cohesion: 0.21
Nodes (8): fake-indexeddb, vitest, Highlighted(), SentenceKeyword, escapeRegExp(), findKeywordSpan(), Span, splitBySpans()

### Community 55 - "legacyRoutes.ts"
Cohesion: 0.33
Nodes (5): HASHES, KEYS, legacyUrl(), PATHS, VALUES

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 57 - "Luyện viết chữ Hán Implementation Plan"
Cohesion: 0.33
Nodes (5): Global Constraints, Luyện viết chữ Hán Implementation Plan, Review Focus, Task 1: `pickWritingRound`, Task 2: `WritingPage` + route + link

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 63 - "SpeechNotice.tsx"
Cohesion: 0.13
Nodes (18): food, ACTIVE_SESSION_KEY, chain, clearActiveSession(), dayOf(), enqueue(), loadActiveSession(), newSessionId() (+10 more)

### Community 68 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 69 - "App.tsx"
Cohesion: 0.08
Nodes (27): ApiKeysPage, App(), BackupPage, DataDecksPage, FreeSpeakingPage, HangmanPage, JourneyPage, LibraryPage (+19 more)

### Community 70 - "getDailyCounts"
Cohesion: 0.12
Nodes (21): byRisk(), dailyReviewCapacity(), forgetRisk(), isComeback(), RAMP, rampFactor(), rampLimit(), now (+13 more)

### Community 71 - "add/store.ts"
Cohesion: 0.16
Nodes (25): Register, SentenceSource, enrichWordWithAi(), addInboxSentence(), approveSentence(), deleteSentence(), ensureDeck(), findExistingWordOrLemma() (+17 more)

### Community 72 - "validate.ts"
Cohesion: 0.17
Nodes (18): erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin(), syllablesInSentence(), Ctx, deckFile() (+10 more)

### Community 74 - "package.json"
Cohesion: 0.14
Nodes (13): allowScripts, esbuild@0.28.2, tesseract.js, csv-parse@^7.0.3, tsx@^4.23.15, @types/unbzip2-stream@^1.4.3, name, private (+5 more)

### Community 75 - "cloud.ts"
Cohesion: 0.06
Nodes (45): dexie-cloud-addon@^4.4.16, dexie-cloud-addon, SyncKind, errText(), initSync(), listeners, logout(), restore() (+37 more)

### Community 76 - "vite.config.ts"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 80 - "queue.ts"
Cohesion: 0.73
Nodes (4): buildQueue(), mixByRatio(), reinsertOffset(), spread()

## Knowledge Gaps
- **1 isolated node(s):** `./tsconfig.app.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 486 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Language` connect `LibraryPage.tsx` to `cx`, `ImagePicker.tsx`, `study/store.ts`, `useSettings`, `SettingsPage.tsx`, `scripts/enrich.ts`, `db`, `importer.ts`, `score.ts`, `settings.ts`, `chinese.ts`, `prefill.ts`, `lib/examples.ts`, `SessionPage`, `spec.ts`, `LookupProvider.tsx`, `data-schema.ts`, `engine.test.ts`, `Importers.tsx`, `Button`, `WordComposer.tsx`, `plan.ts`, `DataDecksPage.tsx`, `types.ts`, `vitest`, `add/store.ts`, `validate.ts`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `cx` be split into smaller, more focused modules?**
  _Cohesion score 0.1417004048582996 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `ImagePicker.tsx`, `study/store.ts`, `SettingsPage.tsx`, `db`, `JourneyPage.tsx`, `study/store.test.ts`, `importer.ts`, `score.ts`, `OnboardingPage.tsx`, `vitest`, `settings.ts`, `chinese.ts`, `prefill.ts`, `devDependencies`, `lib/examples.ts`, `LibraryPage.tsx`, `SessionPage`, `spec.ts`, `data-schema.ts`, `Importers.tsx`, `PlacementQuiz.tsx`, `SessionPage.tsx`, `engine.test.ts`, `Importers.tsx`, `update.test.ts`, `ActiveClock`, `WordComposer.tsx`, `plan.ts`, `WordCard`, `chinese.ts`, `types.ts`, `legacyRoutes.ts`, `SpeechNotice.tsx`, `getDailyCounts`, `validate.ts`, `package.json`, `queue.ts`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Should `ImagePicker.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.060515873015873016 - nodes in this community are weakly interconnected._
- **Why does `cx()` connect `cx` to `ImagePicker.tsx`, `useSettings`, `SettingsPage.tsx`, `db`, `JourneyPage.tsx`, `HomePage.tsx`, `score.ts`, `OnboardingPage.tsx`, `settings.ts`, `LibraryPage.tsx`, `SessionPage`, `LookupProvider.tsx`, `Importers.tsx`, `SessionPage.tsx`, `Importers.tsx`, `HanziWriterViews.tsx`, `Button`, `WordComposer.tsx`, `DataDecksPage.tsx`, `App.tsx`, `add/store.ts`, `cloud.ts`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Should `study/store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11290322580645161 - nodes in this community are weakly interconnected._
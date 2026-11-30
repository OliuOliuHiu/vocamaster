# Graph Report - vocamaster  (2026-11-30)

## Corpus Check
- 670 files · ~4,815,511 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 1452 nodes · 4985 edges · 55 communities (52 shown, 3 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 22 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ccf065cb`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- SpeechPractice.tsx
- WordComposer.tsx
- study/store.ts
- dependencies
- settings.ts
- ImagePicker.tsx
- SessionPage
- score.ts
- add/store.ts
- FreeSpeakingPage.tsx
- validate.ts
- data-schema.ts
- scripts/enrich.ts
- vitest
- resilience.test.ts
- tools
- useSpeechCapture.ts
- backup.ts
- types.ts
- chinese.ts
- normalize.ts
- Exercises.tsx
- package.json
- lib/examples.ts
- ladder.ts
- Layout.tsx
- compilerOptions
- useStudyReminder.ts
- PlacementQuiz.tsx
- vite.config.ts
- Button
- spec.test.ts
- react
- charProgress.ts
- SpeechNotice.tsx
- compilerOptions
- HanziWriterViews.tsx
- recordAnswer
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- ui.tsx
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- extras
- tsconfig.test.json
- reminder-sw.js
- english.ts
- cx
- Rà soát câu ví dụ (cập nhật 2026-11-15)
- vercel.json
- tsconfig.json
- CLAUDE.md
- dev-entrypoint.sh
- SessionPage.tsx

## God Nodes (most connected - your core abstractions)
1. `cx()` - 131 edges
2. `Button()` - 85 edges
3. `Card()` - 80 edges
4. `useSettings()` - 68 edges
5. `Language` - 62 edges
6. `SessionPage()` - 57 edges
7. `react` - 53 edges
8. `vitest` - 47 edges
9. `db` - 46 edges
10. `lucide-react` - 46 edges

## Surprising Connections (you probably didn't know these)
- `BatchJob` --references--> `Language`  [EXTRACTED]
  scripts/enrich.ts → src/lib/data-schema.ts
- `TatoebaData` --references--> `TatoebaSentence`  [EXTRACTED]
  scripts/normalize.ts → src/lib/data-schema.ts
- `buildChinese()` --calls--> `shortViMeaning()`  [EXTRACTED]
  scripts/normalize.ts → src/lib/cvdict.ts
- `matchesSourcePinyin()` --calls--> `pinyinToneless()`  [EXTRACTED]
  scripts/lib/pinyin.ts → src/lib/chinese.ts
- `main()` --calls--> `sentenceLength()`  [EXTRACTED]
  scripts/validate.ts → src/lib/examples.ts

## Import Cycles
- None detected.

## Communities (55 total, 3 thin omitted)

### Community 0 - "SpeechPractice.tsx"
Cohesion: 0.17
Nodes (17): pinyin-pro@^3.29.5, pinyin-pro, DiffView(), applyHintCap(), bestOfAlternatives(), CharPinyin, chineseNumber(), englishNumberWords() (+9 more)

### Community 1 - "WordComposer.tsx"
Cohesion: 0.13
Nodes (26): emptyDraft(), prefillWord(), findExistingWord(), loadTatoebaIndex(), toPinyin(), WordDraft, SOURCE_LABEL, lookup() (+18 more)

### Community 2 - "study/store.ts"
Cohesion: 0.05
Nodes (61): coveredByKnown(), easiest(), isComprehensible(), known, unknownWords(), buildQueue(), mixByRatio(), reinsertOffset() (+53 more)

### Community 3 - "dependencies"
Cohesion: 0.13
Nodes (15): dependencies, @anthropic-ai/sdk@^1.3.0, dexie@^4.4.7, dexie-react-hooks@^4.4.0, lucide-react@^1.64.0, react@^19.3.1, react-dom@^19.3.1, react-router@^8.5.1 (+7 more)

### Community 4 - "settings.ts"
Cohesion: 0.08
Nodes (46): HandsFreePage, SettingsPage, FlipCard(), newCardsForMinutes(), canSpeak(), effectiveRate(), hasVoice(), isRoboticVoice() (+38 more)

### Community 5 - "ImagePicker.tsx"
Cohesion: 0.11
Nodes (30): emojilib@^4.0.3, emojilib, ImageRef, ImageChoice, ImagePicker(), PendingImage, updateWord(), Field() (+22 more)

### Community 6 - "SessionPage"
Cohesion: 0.17
Nodes (19): StickyActions(), useIsMobile(), useActiveClock(), AudioButton(), ChoiceExercise(), IntroExercise(), PromptView(), ReorderExercise() (+11 more)

### Community 7 - "score.ts"
Cohesion: 0.21
Nodes (20): EN_ONES, EN_TENS, NO_APOSTROPHE, normalizeSpokenChinese(), normalizeSpokenEnglish(), scoreSpeech(), SpeechScore, alignmentScore() (+12 more)

### Community 8 - "add/store.ts"
Cohesion: 0.17
Nodes (19): zhFont(), SentenceSource, ExampleOption, approveSentence(), deleteSentence(), ensureDeck(), knownWordsIn(), refreshCount() (+11 more)

### Community 9 - "FreeSpeakingPage.tsx"
Cohesion: 0.17
Nodes (20): @anthropic-ai/sdk, FreeSpeakingPage, add(), AiError, AiSentenceInfo, aiSentenceInfo(), AiSpeakingFeedback, aiSpeakingFeedback() (+12 more)

### Community 10 - "validate.ts"
Cohesion: 0.14
Nodes (25): { ctx, zhRaw }, proposals, raws, NORMALIZED_DIR, erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence() (+17 more)

### Community 11 - "data-schema.ts"
Cohesion: 0.10
Nodes (19): zod@^4.6.7, zod, CollocationSchema, EN_LEVELS, Example, ExampleSchema, LanguageSchema, LEVEL_RANK (+11 more)

### Community 12 - "scripts/enrich.ts"
Cohesion: 0.08
Nodes (44): AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, batchStates(), cachedIds(), collectBatches() (+36 more)

### Community 13 - "vitest"
Cohesion: 0.06
Nodes (56): vitest, DayStamp(), ProgressBar(), Ring(), DeckScope, deckScope(), isCompanionDeck(), ReviewLog (+48 more)

### Community 14 - "resilience.test.ts"
Cohesion: 0.14
Nodes (21): CardType, QueueItem, food, put(), ACTIVE_SESSION_KEY, chain, clearActiveSession(), dayOf() (+13 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "useSpeechCapture.ts"
Cohesion: 0.14
Nodes (14): createSilenceDetector(), SilenceEvent, SilenceOptions, run(), captureErrorMessage(), CaptureMode, CaptureStatus, RecognitionAlternative (+6 more)

### Community 17 - "backup.ts"
Cohesion: 0.07
Nodes (50): BackupPage, useToast(), BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), chooseBackupDir(), DirHandle (+42 more)

### Community 18 - "types.ts"
Cohesion: 0.05
Nodes (88): dexie, fake-indexeddb, ts-fsrs, LangMark(), buildSituationCards(), buildWordCard(), companionContent(), LinkableWord (+80 more)

### Community 19 - "chinese.ts"
Cohesion: 0.38
Nodes (9): applyTone(), containsChineseWord(), countHanzi(), MARK_TO_TONE, numericToMarks(), segmentChinese(), splitTone(), TONE_MARKS (+1 more)

### Community 20 - "normalize.ts"
Cohesion: 0.18
Nodes (27): log(), readLines(), buildCedict(), buildChinese(), buildCvdictCompact(), buildEnglish(), CsvRow, cvKey() (+19 more)

### Community 21 - "Exercises.tsx"
Cohesion: 0.19
Nodes (19): WordTarget, BaseProps, ExerciseResult, REGISTER, ExerciseKind, Rating, Current, ChoiceOption (+11 more)

### Community 22 - "package.json"
Cohesion: 0.09
Nodes (28): allowScripts, esbuild@0.28.2, tesseract.js, devDependencies, csv-parse@^7.0.3, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, tsx@^4.23.15 (+20 more)

### Community 23 - "lib/examples.ts"
Cohesion: 0.15
Nodes (20): buildCandidates(), gatherExamples(), norm(), now, tokenizeEnglish(), buildSentenceIndex(), ExampleCandidate, findSentencesWithWord() (+12 more)

### Community 24 - "ladder.ts"
Cohesion: 0.11
Nodes (19): LadderLevel, AnswerSignal, applyLadder(), availableExercises(), CardCapabilities, EXERCISE_LABEL, FAST_MS, LADDER_LABEL (+11 more)

### Community 25 - "Layout.tsx"
Cohesion: 0.23
Nodes (15): Brand(), Layout(), NAV, ProgressCard(), SideLink(), RankSeal(), StreakFlame(), XpBar() (+7 more)

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "useStudyReminder.ts"
Cohesion: 0.29
Nodes (14): buildIcs(), isReminderDue(), localDayKey(), pad(), parseTime(), ReminderSettings(), toggle(), checkNow() (+6 more)

### Community 28 - "PlacementQuiz.tsx"
Cohesion: 0.23
Nodes (11): knownBands(), pickPlacementQuestions(), PlacementWord, words, wordsInBands(), PLACEMENT_BANDS, PlacementQuiz(), Question (+3 more)

### Community 29 - "vite.config.ts"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 30 - "Button"
Cohesion: 0.16
Nodes (26): lucide-react, ToastMessage, Button(), Card(), addInboxSentence(), CaptureGuide(), BulkWords(), Candidate (+18 more)

### Community 31 - "spec.test.ts"
Cohesion: 0.14
Nodes (18): buildSentenceSpec(), buildWordSpec(), cap(), capabilities(), choice(), escapeRe(), exampleSpan(), hanVietGuessable() (+10 more)

### Community 32 - "react"
Cohesion: 0.17
Nodes (18): react, defaultDeckTitle(), DeckSelect(), deckTitleOf(), ensureDefaultDeck(), readLast(), useDeckChoice(), target() (+10 more)

### Community 33 - "charProgress.ts"
Cohesion: 0.24
Nodes (12): CharProgress, CharState, hanChars(), HandwritingMode, handwritingOn(), mark(), markTraced(), markWritten() (+4 more)

### Community 34 - "SpeechNotice.tsx"
Cohesion: 0.60
Nodes (5): HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice()

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "HanziWriterViews.tsx"
Cohesion: 0.29
Nodes (10): hanzi-writer@^3.7.3, hanzi-writer, charDataLoader(), HandwritingPractice(), loadWriter(), strokeColors(), StrokeOrder(), WriterCtor (+2 more)

### Community 37 - "recordAnswer"
Cohesion: 0.24
Nodes (9): learn(), isShortTerm(), reviewCard(), scheduler(), schedulers, cancelAuto(), onRate(), loadStudyCard() (+1 more)

### Community 39 - "VocaMaster"
Cohesion: 0.15
Nodes (12): 10. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Bắt câu, 6. Build và deploy, 7. Thử trên điện thoại qua mạng LAN (HTTPS) (+4 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 42 - "ui.tsx"
Cohesion: 0.08
Nodes (42): react-router, AddPage, ApiKeysPage, App(), DataDecksPage, DialoguePage, DialoguesPage, GuidePage (+34 more)

### Community 43 - "ActiveClock"
Cohesion: 0.26
Nodes (4): ActiveClock, ACTIVITY, IDLE_GAP_MS, clockAt()

### Community 44 - "Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)"
Cohesion: 0.18
Nodes (10): EN A2 (20/1411), EN B1 (20/2445), EN B2 (20/2778), EN C1 (20/1064), Mẫu kiểm tra thủ công (20 mục/cấp, seed 42), ZH HSK1 (20/508), ZH HSK2 (20/752), ZH HSK3 (20/955) (+2 more)

### Community 45 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, data:enrich, data:fetch, data:normalize, data:validate, dev, preview (+3 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 54 - "english.ts"
Cohesion: 0.17
Nodes (16): Highlighted(), adjForms(), ADJS, containsEnglishWord(), englishMatchPatterns(), englishWordForms(), nounForms(), PLURALS (+8 more)

### Community 55 - "cx"
Cohesion: 0.05
Nodes (102): dexie-react-hooks, LearnPage, TopicsPage, CharReading, ChineseChars(), ChineseText(), HanVietLine(), loadPinyin() (+94 more)

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 64 - "SessionPage.tsx"
Cohesion: 0.14
Nodes (19): COLORS, Confetti(), decodeItems(), encodeItems(), practiceHref(), CardHeader(), Outcome, Pools (+11 more)

## Knowledge Gaps
- **1 isolated node(s):** `./tsconfig.app.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 370 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Language` connect `types.ts` to `SpeechPractice.tsx`, `WordComposer.tsx`, `study/store.ts`, `settings.ts`, `score.ts`, `add/store.ts`, `FreeSpeakingPage.tsx`, `validate.ts`, `data-schema.ts`, `scripts/enrich.ts`, `useSpeechCapture.ts`, `backup.ts`, `Exercises.tsx`, `lib/examples.ts`, `Button`, `react`, `SpeechNotice.tsx`, `english.ts`, `cx`, `SessionPage.tsx`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `WordComposer.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1319073083778966 - nodes in this community are weakly interconnected._
- **Why does `cx()` connect `cx` to `SpeechPractice.tsx`, `WordComposer.tsx`, `settings.ts`, `ImagePicker.tsx`, `SessionPage`, `add/store.ts`, `FreeSpeakingPage.tsx`, `vitest`, `backup.ts`, `types.ts`, `Exercises.tsx`, `ladder.ts`, `Layout.tsx`, `useStudyReminder.ts`, `Button`, `react`, `SpeechNotice.tsx`, `HanziWriterViews.tsx`, `ui.tsx`, `SessionPage.tsx`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Should `study/store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05322947095098994 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `SpeechPractice.tsx`, `WordComposer.tsx`, `study/store.ts`, `settings.ts`, `ImagePicker.tsx`, `score.ts`, `add/store.ts`, `validate.ts`, `resilience.test.ts`, `useSpeechCapture.ts`, `backup.ts`, `types.ts`, `chinese.ts`, `package.json`, `lib/examples.ts`, `ladder.ts`, `useStudyReminder.ts`, `PlacementQuiz.tsx`, `Button`, `spec.test.ts`, `charProgress.ts`, `ActiveClock`, `english.ts`, `cx`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
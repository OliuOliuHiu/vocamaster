# Graph Report - vol_app  (2026-11-30)

## Corpus Check
- 677 files · ~4,820,345 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 15 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 1480 nodes · 5141 edges · 59 communities (56 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 54 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b267b181`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- LibraryPage.tsx
- prefill.ts
- study/store.ts
- dependencies
- SettingsPage.tsx
- images.ts
- importer.ts
- cx
- InboxPanel.tsx
- hangman.ts
- validate.ts
- types.ts
- scripts/enrich.ts
- StatsPage.tsx
- SessionPage.tsx
- tools
- data-schema.ts
- backup.ts
- OnboardingPage.tsx
- check
- normalize.ts
- images.ts
- package.json
- lib/examples.ts
- useSpeechCapture.ts
- Exercises.tsx
- compilerOptions
- spec.ts
- db
- vite.config.ts
- cx
- queue.ts
- comprehensible.ts
- allowScripts
- WordGloss.tsx
- compilerOptions
- SpeechNotice.tsx
- WordComposer.tsx
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- ui.tsx
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- TopicDetailPage.tsx
- time.ts
- extras
- tsconfig.test.json
- reminder-sw.js
- useSettings
- Rà soát câu ví dụ (cập nhật 2026-11-15)
- react
- vercel.json
- tsconfig.json
- CLAUDE.md
- dev-entrypoint.sh
- english.ts
- SessionPage.tsx
- LearnPage.tsx

## God Nodes (most connected - your core abstractions)
1. `cx()` - 134 edges
2. `Button()` - 87 edges
3. `Card()` - 82 edges
4. `useSettings()` - 70 edges
5. `Language` - 67 edges
6. `SessionPage()` - 60 edges
7. `react` - 54 edges
8. `vitest` - 50 edges
9. `db` - 47 edges
10. `lucide-react` - 47 edges

## Surprising Connections (you probably didn't know these)
- `Task 1: Game logic` --references--> `WordCard`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/db/types.ts
- `Task 2: Hangman page and route` --references--> `isLeech()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/lib/status.ts
- `Review Focus` --references--> `useKeys()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/hooks/useKeys.ts
- `Thiết kế` --references--> `useKeys()`  [INFERRED]
  docs/superpowers/specs/2026-11-30-hangman-design.md → src/hooks/useKeys.ts
- `Task 2: Hangman page and route` --references--> `MatchGamePage()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/pages/MatchGamePage.tsx

## Import Cycles
- None detected.

## Communities (59 total, 3 thin omitted)

### Community 0 - "LibraryPage.tsx"
Cohesion: 0.13
Nodes (24): MatchGamePage, SITUATION_TITLES, useDefaultLanguage(), CardStatus, isLeech(), LEECH_LAPSES, sentenceStatus(), STATUS_LABEL (+16 more)

### Community 1 - "prefill.ts"
Cohesion: 0.17
Nodes (17): emptyDraft(), prefillWord(), lookupWord(), clean(), shortViMeaning(), SKIP, appLevel(), cache (+9 more)

### Community 2 - "study/store.ts"
Cohesion: 0.14
Nodes (30): DeckScope, deckScope(), isCompanionDeck(), buildSessionQueue(), byRoute(), Candidate, Due, dueCards() (+22 more)

### Community 3 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, @anthropic-ai/sdk@^1.3.0, dexie@^4.4.7, dexie-react-hooks@^4.4.0, emojilib@^4.0.3, hanzi-writer@^3.7.3, lucide-react@^1.64.0, pinyin-pro@^3.29.5 (+11 more)

### Community 4 - "SettingsPage.tsx"
Cohesion: 0.08
Nodes (51): App(), SpeechPrefsSync(), buildIcs(), isReminderDue(), localDayKey(), pad(), parseTime(), ReminderSettings() (+43 more)

### Community 5 - "images.ts"
Cohesion: 0.16
Nodes (19): dexie-react-hooks, StoredImage(), ImageChoice, ImagePicker(), SentenceEditor(), moveToDeck(), resetProgress(), updateSentence() (+11 more)

### Community 6 - "importer.ts"
Cohesion: 0.10
Nodes (33): Highlighted(), buildSituationCards(), buildWordCard(), LinkableWord, linkKeywords(), SENTENCE_PERSONAL_FIELDS, situationDeckId(), SituationFile (+25 more)

### Community 7 - "cx"
Cohesion: 0.17
Nodes (26): Brand(), Layout(), NAV, ProgressCard(), SideLink(), DayStamp(), RankSeal(), StreakFlame() (+18 more)

### Community 8 - "InboxPanel.tsx"
Cohesion: 0.17
Nodes (21): @anthropic-ai/sdk, deleteSentence(), knownWordsIn(), InboxPanel(), InboxSentence(), InboxWord(), makeWordDraft(), tokensOf() (+13 more)

### Community 9 - "hangman.ts"
Cohesion: 0.08
Nodes (51): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Review Focus, Task 1: Game logic, Task 2: Hangman page and route, Task 4: Final check, Cách tiếp cận đã chọn, Mục đích (+43 more)

### Community 10 - "validate.ts"
Cohesion: 0.10
Nodes (35): { ctx, zhRaw }, proposals, raws, cachedIds(), download(), main(), Source, SOURCES (+27 more)

### Community 11 - "types.ts"
Cohesion: 0.21
Nodes (15): dexie, fake-indexeddb, VocaDB, Deck, Dialogue, DialogueLine, SentenceCard, Setting (+7 more)

### Community 12 - "scripts/enrich.ts"
Cohesion: 0.11
Nodes (26): AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, batchStates(), collectBatches(), confirm() (+18 more)

### Community 13 - "StatsPage.tsx"
Cohesion: 0.09
Nodes (47): ReviewLog, CharProgress, CharState, getCharProgress(), hanChars(), HandwritingMode, mark(), markTraced() (+39 more)

### Community 14 - "SessionPage.tsx"
Cohesion: 0.17
Nodes (17): food, put(), ACTIVE_SESSION_KEY, chain, clearActiveSession(), dayOf(), enqueue(), loadActiveSession() (+9 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "data-schema.ts"
Cohesion: 0.09
Nodes (20): zod@^4.6.7, zod, CollocationSchema, EN_LEVELS, Example, ExampleSchema, LanguageSchema, LEVEL_RANK (+12 more)

### Community 17 - "backup.ts"
Cohesion: 0.08
Nodes (42): BackupPage, BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), chooseBackupDir(), DirHandle, filesToPrune() (+34 more)

### Community 18 - "OnboardingPage.tsx"
Cohesion: 0.14
Nodes (20): OnboardingPage, deckTitle(), Manifest, ManifestDeck, levelLadder(), ORDER, starterPlan(), decks (+12 more)

### Community 19 - "check"
Cohesion: 0.21
Nodes (17): erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin(), syllablesInSentence(), buildCandidates(), check() (+9 more)

### Community 20 - "normalize.ts"
Cohesion: 0.18
Nodes (27): log(), readLines(), buildCedict(), buildChinese(), buildCvdictCompact(), buildEnglish(), CsvRow, cvKey() (+19 more)

### Community 21 - "images.ts"
Cohesion: 0.24
Nodes (11): ImageProvider, ImageResult, ImageSearchError, normalizePexels(), normalizePixabay(), normalizeUnsplash(), PexelsJson, PixabayJson (+3 more)

### Community 22 - "package.json"
Cohesion: 0.10
Nodes (25): devDependencies, csv-parse@^7.0.3, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, tsx@^4.23.15, @types/node@^26.6.6, @types/react@^19.3.0, @types/react-dom@^19.3.0 (+17 more)

### Community 23 - "lib/examples.ts"
Cohesion: 0.15
Nodes (20): ExampleOption, gatherExamples(), norm(), now, containsChineseWord(), segmentChinese(), tokenizeEnglish(), buildSentenceIndex() (+12 more)

### Community 24 - "useSpeechCapture.ts"
Cohesion: 0.14
Nodes (14): createSilenceDetector(), SilenceEvent, SilenceOptions, run(), captureErrorMessage(), CaptureMode, CaptureStatus, RecognitionAlternative (+6 more)

### Community 25 - "Exercises.tsx"
Cohesion: 0.07
Nodes (61): hanzi-writer, pinyin-pro, DiffView(), zhFont(), StickyActions(), useIsMobile(), charDataLoader(), HandwritingPractice() (+53 more)

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "spec.ts"
Cohesion: 0.06
Nodes (46): vitest, knownBands(), pickPlacementQuestions(), PlacementWord, words, wordsInBands(), PlacementQuiz(), Question (+38 more)

### Community 28 - "db"
Cohesion: 0.15
Nodes (21): DataDecksPage, LangMark(), db, loadManifest(), setDeckEnabled(), createDeck(), deleteDeck(), deleteSentenceCard() (+13 more)

### Community 29 - "vite.config.ts"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 30 - "cx"
Cohesion: 0.14
Nodes (23): ShareReceiverPage, ToastMessage, useToast(), CaptureGuide(), BulkWords(), Candidate, CandidateList(), inboxCount() (+15 more)

### Community 31 - "queue.ts"
Cohesion: 0.73
Nodes (4): buildQueue(), mixByRatio(), reinsertOffset(), spread()

### Community 32 - "comprehensible.ts"
Cohesion: 0.36
Nodes (9): companionContent(), refreshCompanions(), coveredByKnown(), easiest(), isComprehensible(), known, unknownWords(), ensureCompanionSentence() (+1 more)

### Community 33 - "allowScripts"
Cohesion: 0.67
Nodes (3): allowScripts, esbuild@0.28.2, tesseract.js

### Community 34 - "WordGloss.tsx"
Cohesion: 0.83
Nodes (3): shortMeaning(), splitKnown(), WordGloss()

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 37 - "SpeechNotice.tsx"
Cohesion: 0.60
Nodes (5): HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice()

### Community 38 - "WordComposer.tsx"
Cohesion: 0.13
Nodes (33): NEW_STUDY_STATE, defaultDeckTitle(), ImageRef, Register, SentenceSource, DeckSelect(), deckTitleOf(), ensureDefaultDeck() (+25 more)

### Community 39 - "VocaMaster"
Cohesion: 0.15
Nodes (12): 10. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Bắt câu, 6. Build và deploy, 7. Thử trên điện thoại qua mạng LAN (HTTPS) (+4 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 42 - "ui.tsx"
Cohesion: 0.08
Nodes (44): lucide-react, react-router, AddPage, ApiKeysPage, DialoguePage, DialoguesPage, FreeSpeakingPage, GuidePage (+36 more)

### Community 43 - "ActiveClock"
Cohesion: 0.26
Nodes (4): ActiveClock, ACTIVITY, IDLE_GAP_MS, clockAt()

### Community 44 - "Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)"
Cohesion: 0.18
Nodes (10): EN A2 (20/1411), EN B1 (20/2445), EN B2 (20/2778), EN C1 (20/1064), Mẫu kiểm tra thủ công (20 mục/cấp, seed 42), ZH HSK1 (20/508), ZH HSK2 (20/752), ZH HSK3 (20/955) (+2 more)

### Community 45 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, data:enrich, data:fetch, data:normalize, data:validate, dev, preview (+3 more)

### Community 46 - "TopicDetailPage.tsx"
Cohesion: 0.24
Nodes (11): FOUNDATION_IDS, foundationFits(), SET, enabledWords(), foundationWords(), statsFor(), themeWords(), TopicOverview (+3 more)

### Community 47 - "time.ts"
Cohesion: 0.15
Nodes (20): DailyCounts, cardCosts(), counted(), countedMs(), DailyGoal, estimateSessionMinutes(), EXTRA_ROUND_SEC, forgetRate() (+12 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 55 - "useSettings"
Cohesion: 0.15
Nodes (32): CharReading, ChineseChars(), ChineseText(), HanVietLine(), loadPinyin(), PinyinFn, RadicalChips(), TONE_CLASS (+24 more)

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 57 - "react"
Cohesion: 0.22
Nodes (12): react, HandsFreePage, FlipCard(), stopSpeaking(), HandsFreePage(), stop(), Item, loadItems() (+4 more)

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 63 - "english.ts"
Cohesion: 0.26
Nodes (11): adjForms(), ADJS, containsEnglishWord(), englishMatchPatterns(), englishWordForms(), nounForms(), PLURALS, sForm() (+3 more)

### Community 64 - "SessionPage.tsx"
Cohesion: 0.06
Nodes (55): COLORS, Confetti(), CardType, LadderLevel, learn(), handwritingOn(), useActiveClock(), ExerciseResult (+47 more)

### Community 66 - "LearnPage.tsx"
Cohesion: 0.09
Nodes (39): Task 3: Entry points, ProgressBar(), Kbd(), Outcome, Shell(), TopicBanner(), TopicScope, parseTopicScope() (+31 more)

## Knowledge Gaps
- **1 isolated node(s):** `./tsconfig.app.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 373 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Language` connect `types.ts` to `LibraryPage.tsx`, `prefill.ts`, `study/store.ts`, `SettingsPage.tsx`, `importer.ts`, `InboxPanel.tsx`, `hangman.ts`, `validate.ts`, `scripts/enrich.ts`, `data-schema.ts`, `backup.ts`, `OnboardingPage.tsx`, `lib/examples.ts`, `useSpeechCapture.ts`, `Exercises.tsx`, `spec.ts`, `db`, `cx`, `comprehensible.ts`, `SpeechNotice.tsx`, `WordComposer.tsx`, `ui.tsx`, `TopicDetailPage.tsx`, `useSettings`, `react`, `SessionPage.tsx`, `LearnPage.tsx`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `LibraryPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12962962962962962 - nodes in this community are weakly interconnected._
- **Why does `cx()` connect `cx` to `LibraryPage.tsx`, `SettingsPage.tsx`, `images.ts`, `InboxPanel.tsx`, `hangman.ts`, `StatsPage.tsx`, `backup.ts`, `OnboardingPage.tsx`, `Exercises.tsx`, `db`, `cx`, `WordGloss.tsx`, `SpeechNotice.tsx`, `WordComposer.tsx`, `ui.tsx`, `useSettings`, `react`, `SessionPage.tsx`, `LearnPage.tsx`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `study/store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1354723707664884 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `spec.ts` to `LibraryPage.tsx`, `prefill.ts`, `study/store.ts`, `SettingsPage.tsx`, `images.ts`, `importer.ts`, `hangman.ts`, `types.ts`, `StatsPage.tsx`, `SessionPage.tsx`, `data-schema.ts`, `backup.ts`, `OnboardingPage.tsx`, `check`, `images.ts`, `package.json`, `lib/examples.ts`, `useSpeechCapture.ts`, `Exercises.tsx`, `db`, `cx`, `queue.ts`, `comprehensible.ts`, `WordComposer.tsx`, `ActiveClock`, `TopicDetailPage.tsx`, `time.ts`, `english.ts`, `SessionPage.tsx`, `LearnPage.tsx`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
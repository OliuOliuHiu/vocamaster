# Graph Report - vocamaster  (2026-12-02)

## Corpus Check
- 693 files · ~4,834,554 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 1755 nodes · 5795 edges · 67 communities (63 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 61 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `bb3528bd`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ai.ts
- App.tsx
- study/store.ts
- dependencies
- SettingsPage.tsx
- ImagePicker.tsx
- types.ts
- data-schema.ts
- StatsPage.tsx
- HangmanPage.tsx
- SyncWelcome.tsx
- vitest
- TopicDetailPage.tsx
- Button
- resume.ts
- tools
- useProgress.ts
- backup.ts
- kinds.ts
- validate.ts
- normalize.ts
- importer.ts
- devDependencies
- lib/examples.ts
- ladder.ts
- WordComposer.tsx
- compilerOptions
- spec.ts
- db
- comprehensible.ts
- TopicDetailPage.tsx
- cloud.ts
- add/store.ts
- Layout.tsx
- SpeechPractice.tsx
- compilerOptions
- vite.config.ts
- Language
- english.ts
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- HomePage.tsx
- DataDecksPage.tsx
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- useSelection
- time.ts
- extras
- chinese.ts
- reminder-sw.js
- ui.tsx
- Button
- useSettings
- Rà soát câu ví dụ (cập nhật 2026-11-15)
- cx
- vercel.json
- tsconfig.json
- CLAUDE.md
- dev-entrypoint.sh
- SessionPage.tsx
- fsrs.ts
- queue.ts
- useStudyReminder.ts
- update.test.ts
- sync/capture.ts
- SpeechNotice.tsx

## God Nodes (most connected - your core abstractions)
1. `cx()` - 144 edges
2. `Button()` - 99 edges
3. `Card()` - 84 edges
4. `useSettings()` - 71 edges
5. `Language` - 70 edges
6. `react` - 59 edges
7. `SessionPage()` - 57 edges
8. `vitest` - 53 edges
9. `lucide-react` - 50 edges
10. `db` - 50 edges

## Surprising Connections (you probably didn't know these)
- `Task 1: Game logic` --references--> `WordCard`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/db/types.ts
- `Task 3: Entry points` --references--> `ModeGroup()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/pages/LearnPage.tsx
- `Thiết kế` --references--> `useSpeak()`  [INFERRED]
  docs/superpowers/specs/2026-11-30-hangman-design.md → src/hooks/useSpeak.ts
- `Task 2: Hangman page and route` --references--> `MatchGamePage()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/pages/MatchGamePage.tsx
- `Cách tiếp cận đã chọn` --references--> `practiceHref()`  [INFERRED]
  docs/superpowers/specs/2026-11-30-hangman-design.md → src/features/study/items.ts

## Import Cycles
- None detected.

## Communities (67 total, 4 thin omitted)

### Community 0 - "ai.ts"
Cohesion: 0.20
Nodes (16): @anthropic-ai/sdk@^1.3.0, @anthropic-ai/sdk, runAi(), AiError, AiSentenceInfo, aiSentenceInfo(), AiSpeakingFeedback, aiSpeakingFeedback() (+8 more)

### Community 1 - "App.tsx"
Cohesion: 0.07
Nodes (45): dexie-react-hooks, react-router, AddPage, ApiKeysPage, App(), BackupPage, DataDecksPage, DialoguesPage (+37 more)

### Community 2 - "study/store.ts"
Cohesion: 0.10
Nodes (30): LadderLevel, applyLadder(), LadderResult, RANK, starterRank(), ZH_STARTER, AnswerOutcome, buildSessionQueue() (+22 more)

### Community 3 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, dexie@^4.4.7, dexie-cloud-addon@^4.4.16, dexie-react-hooks@^4.4.0, emojilib@^4.0.3, hanzi-writer@^3.7.3, lucide-react@^1.64.0, react@^19.3.1 (+11 more)

### Community 4 - "SettingsPage.tsx"
Cohesion: 0.10
Nodes (39): SettingsPage, newCardsForMinutes(), canSpeak(), effectiveRate(), hasVoice(), isRoboticVoice(), listVoices(), loadVoices() (+31 more)

### Community 5 - "ImagePicker.tsx"
Cohesion: 0.17
Nodes (16): choose(), fromFile(), search(), downloadImage(), ImageProvider, ImageResult, ImageSearchError, normalizePexels() (+8 more)

### Community 6 - "types.ts"
Cohesion: 0.12
Nodes (22): dexie, fake-indexeddb, NEW_STUDY_STATE, db, VocaDB, DeckScope, loadManifest(), Deck (+14 more)

### Community 7 - "data-schema.ts"
Cohesion: 0.10
Nodes (20): zod@^4.6.7, zod, CollocationSchema, EN_LEVELS, Example, ExampleSchema, LanguageSchema, LEVEL_RANK (+12 more)

### Community 8 - "StatsPage.tsx"
Cohesion: 0.18
Nodes (24): StatsPage, getCharProgress(), addDays(), dayKey(), forecast(), HeatCell, heatmap(), isKnownWord() (+16 more)

### Community 9 - "HangmanPage.tsx"
Cohesion: 0.06
Nodes (63): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Review Focus, Task 1: Game logic, Task 2: Hangman page and route, Task 3: Entry points, Task 4: Final check, Cách tiếp cận đã chọn (+55 more)

### Community 10 - "SyncWelcome.tsx"
Cohesion: 0.14
Nodes (25): SyncPhase, alertText(), EmailLoginForm(), SyncInteractionDialog(), TITLES, PHASE_LABEL, SyncPanel(), Shell() (+17 more)

### Community 11 - "vitest"
Cohesion: 0.05
Nodes (42): vitest, clearComposerDraft(), ComposerDraft, fakeStorage(), ExampleOption, ImageChoice, emptyDraft(), prefillWord() (+34 more)

### Community 12 - "TopicDetailPage.tsx"
Cohesion: 0.11
Nodes (27): AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, batchStates(), collectBatches(), cands() (+19 more)

### Community 13 - "Button"
Cohesion: 0.12
Nodes (27): hanzi-writer, DiffView(), zhFont(), HanziGrid(), isHan(), Button(), charDataLoader(), HandwritingPractice() (+19 more)

### Community 14 - "resume.ts"
Cohesion: 0.20
Nodes (14): food, put(), ACTIVE_SESSION_KEY, chain, clearActiveSession(), dayOf(), enqueue(), loadActiveSession() (+6 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "useProgress.ts"
Cohesion: 0.20
Nodes (14): LevelInfo, levelInfo(), RANKS, totalXp(), XP_CORRECT, XP_WRONG, xpForLevel(), XpLog (+6 more)

### Community 17 - "backup.ts"
Cohesion: 0.08
Nodes (41): useToast(), BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), chooseBackupDir(), DirHandle, filesToPrune() (+33 more)

### Community 18 - "kinds.ts"
Cohesion: 0.10
Nodes (23): diff(), Dirty, SyncItem, ADAPTERS, Card, cardAdapter(), table(), cardPersonal() (+15 more)

### Community 19 - "validate.ts"
Cohesion: 0.09
Nodes (35): { ctx, zhRaw }, proposals, raws, cachedIds(), download(), main(), Source, SOURCES (+27 more)

### Community 20 - "normalize.ts"
Cohesion: 0.17
Nodes (27): log(), readLines(), buildCedict(), buildChinese(), buildCvdictCompact(), buildEnglish(), CsvRow, cvKey() (+19 more)

### Community 21 - "importer.ts"
Cohesion: 0.17
Nodes (17): buildSituationCards(), buildWordCard(), LinkableWord, linkKeywords(), SENTENCE_PERSONAL_FIELDS, situationDeckId(), SituationFile, SituationFileSchema (+9 more)

### Community 22 - "devDependencies"
Cohesion: 0.10
Nodes (19): allowScripts, esbuild@0.28.2, tesseract.js, csv-parse@^7.0.3, tsx@^4.23.15, @types/node@^26.6.6, @types/react@^19.3.0, @types/react-dom@^19.3.0 (+11 more)

### Community 23 - "lib/examples.ts"
Cohesion: 0.13
Nodes (23): gatherExamples(), push(), norm(), now, isHan(), containsEnglishWord(), englishMatchPatterns(), tokenizeEnglish() (+15 more)

### Community 24 - "ladder.ts"
Cohesion: 0.10
Nodes (23): CardType, ExerciseResult, AnswerSignal, CardCapabilities, EXERCISE_LABEL, ExerciseKind, FAST_MS, LADDER_LABEL (+15 more)

### Community 25 - "WordComposer.tsx"
Cohesion: 0.12
Nodes (22): DeckSelect(), deckTitleOf(), ensureDefaultDeck(), readLast(), useDeckChoice(), loadComposerDraft(), saveComposerDraft(), CustomExample() (+14 more)

### Community 26 - "compilerOptions"
Cohesion: 0.07
Nodes (28): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+20 more)

### Community 27 - "spec.ts"
Cohesion: 0.08
Nodes (41): knownBands(), pickPlacementQuestions(), PlacementWord, words, wordsInBands(), PLACEMENT_BANDS, PlacementQuiz(), answer() (+33 more)

### Community 28 - "db"
Cohesion: 0.17
Nodes (25): defaultDeckTitle(), defaultDeckId(), kindOf(), MoveBar(), move(), Table, useDecks(), SentenceEditor() (+17 more)

### Community 29 - "comprehensible.ts"
Cohesion: 0.25
Nodes (11): companionContent(), refreshCompanions(), coveredByKnown(), easiest(), isComprehensible(), known, unknownWords(), ensureCompanionSentence() (+3 more)

### Community 30 - "TopicDetailPage.tsx"
Cohesion: 0.08
Nodes (42): ts-fsrs, isNewWord(), isStudyable(), FOUNDATION_IDS, foundationFits(), SET, topicSessionHref(), THEME_OVERRIDES (+34 more)

### Community 31 - "cloud.ts"
Cohesion: 0.08
Nodes (24): SyncKind, errText(), initSync(), onUser(), listeners, logout(), restore(), setStatus() (+16 more)

### Community 32 - "add/store.ts"
Cohesion: 0.12
Nodes (27): Highlighted(), ImageRef, Register, SentenceKeyword, SentenceSource, target(), PendingImage, addInboxSentence() (+19 more)

### Community 33 - "Layout.tsx"
Cohesion: 0.33
Nodes (9): Brand(), Layout(), NAV, SideLink(), shouldNudgeBackup(), AutoBackupBanner(), BackupNudge(), subscribe() (+1 more)

### Community 34 - "SpeechPractice.tsx"
Cohesion: 0.06
Nodes (52): pinyin-pro@^3.29.5, pinyin-pro, applyHintCap(), bestOfAlternatives(), CharPinyin, chineseNumber(), EN_ONES, EN_TENS (+44 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "vite.config.ts"
Cohesion: 0.11
Nodes (19): devDependencies, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, @tailwindcss/vite@^4.3.3, typescript@^7.0.2, unbzip2-stream@^1.4.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0 (+11 more)

### Community 37 - "Language"
Cohesion: 0.27
Nodes (8): ManifestDeck, LookupResult, levelLadder(), ORDER, starterPlan(), decks, BaseProps, Language

### Community 38 - "english.ts"
Cohesion: 0.27
Nodes (10): adjForms(), ADJS, englishWordForms(), nounForms(), PLURALS, sForm(), shouldDouble(), table() (+2 more)

### Community 39 - "VocaMaster"
Cohesion: 0.14
Nodes (13): 10. Cấu trúc thư mục, 11. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Đồng bộ giữa các thiết bị (không bắt buộc), 6. Bắt câu (+5 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "HomePage.tsx"
Cohesion: 0.19
Nodes (18): ProgressCard(), DayStamp(), RankSeal(), StreakFlame(), XpBar(), Ring(), deckScope(), isCompanionDeck() (+10 more)

### Community 42 - "DataDecksPage.tsx"
Cohesion: 0.13
Nodes (30): LangMark(), ProgressBar(), deckTitle(), importWordDeck(), Manifest, setDeckEnabled(), wordDeckId(), renameDeck() (+22 more)

### Community 43 - "ActiveClock"
Cohesion: 0.23
Nodes (4): ActiveClock, ACTIVITY, IDLE_GAP_MS, clockAt()

### Community 44 - "Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)"
Cohesion: 0.18
Nodes (10): EN A2 (20/1411), EN B1 (20/2445), EN B2 (20/2778), EN C1 (20/1064), Mẫu kiểm tra thủ công (20 mục/cấp, seed 42), ZH HSK1 (20/508), ZH HSK2 (20/752), ZH HSK3 (20/955) (+2 more)

### Community 45 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, data:enrich, data:fetch, data:normalize, data:validate, dev, preview (+3 more)

### Community 47 - "time.ts"
Cohesion: 0.13
Nodes (21): DailyCounts, planSession(), cardCosts(), counted(), DailyGoal, dailyGoal(), estimateSessionMinutes(), EXTRA_ROUND_SEC (+13 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 51 - "chinese.ts"
Cohesion: 0.19
Nodes (18): erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin(), syllablesInSentence(), buildCandidates(), check() (+10 more)

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - "ui.tsx"
Cohesion: 0.09
Nodes (35): lucide-react, react, StoredImage(), ToastMessage, inputClass, selectClass, Variant, VARIANTS (+27 more)

### Community 54 - "Button"
Cohesion: 0.20
Nodes (19): ShareReceiverPage, Card(), CaptureGuide(), BulkWords(), Candidate, CandidateList(), inboxCount(), OCR_LANGS (+11 more)

### Community 55 - "useSettings"
Cohesion: 0.13
Nodes (33): DialoguePage, CharReading, ChineseChars(), ChineseText(), HanVietLine(), loadPinyin(), PinyinFn, RadicalChips() (+25 more)

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 57 - "cx"
Cohesion: 0.11
Nodes (28): HandsFreePage, FlipCard(), GridCell(), cx(), SITUATION_TITLES, DeckFilter(), SelectMark(), SelectToggle() (+20 more)

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 64 - "SessionPage.tsx"
Cohesion: 0.08
Nodes (42): StickyActions(), useIsMobile(), CharProgress, CharState, hanChars(), HandwritingMode, handwritingOn(), mark() (+34 more)

### Community 65 - "fsrs.ts"
Cohesion: 0.29
Nodes (7): isShortTerm(), reviewCard(), scheduler(), schedulers, cancelAuto(), onRate(), countedMs()

### Community 66 - "queue.ts"
Cohesion: 0.57
Nodes (4): buildQueue(), mixByRatio(), reinsertOffset(), spread()

### Community 67 - "useStudyReminder.ts"
Cohesion: 0.28
Nodes (14): buildIcs(), isReminderDue(), localDayKey(), pad(), parseTime(), ReminderSettings(), toggle(), checkNow() (+6 more)

### Community 69 - "update.test.ts"
Cohesion: 0.22
Nodes (9): A, apple(), B, importWith(), learn(), meta, P, pear() (+1 more)

### Community 70 - "sync/capture.ts"
Cohesion: 0.22
Nodes (8): afterCommit(), captureMiddleware, captureTable(), ChangeListener, listeners, newUid(), onLocalChange(), TABLE_KIND

### Community 71 - "SpeechNotice.tsx"
Cohesion: 0.60
Nodes (5): HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice()

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Language` connect `Language` to `ai.ts`, `App.tsx`, `study/store.ts`, `SettingsPage.tsx`, `types.ts`, `data-schema.ts`, `HangmanPage.tsx`, `vitest`, `TopicDetailPage.tsx`, `Button`, `backup.ts`, `validate.ts`, `importer.ts`, `lib/examples.ts`, `WordComposer.tsx`, `spec.ts`, `db`, `comprehensible.ts`, `TopicDetailPage.tsx`, `add/store.ts`, `SpeechPractice.tsx`, `DataDecksPage.tsx`, `ui.tsx`, `Button`, `useSettings`, `cx`, `SessionPage.tsx`, `SpeechNotice.tsx`?**
  _High betweenness centrality (0.093) - this node is a cross-community bridge._
- **Should `App.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07239819004524888 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `study/store.ts`, `SettingsPage.tsx`, `ImagePicker.tsx`, `types.ts`, `StatsPage.tsx`, `HangmanPage.tsx`, `resume.ts`, `useProgress.ts`, `backup.ts`, `importer.ts`, `devDependencies`, `lib/examples.ts`, `spec.ts`, `db`, `comprehensible.ts`, `TopicDetailPage.tsx`, `add/store.ts`, `SpeechPractice.tsx`, `vite.config.ts`, `Language`, `ActiveClock`, `time.ts`, `chinese.ts`, `ui.tsx`, `Button`, `SessionPage.tsx`, `queue.ts`, `useStudyReminder.ts`, `update.test.ts`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **Should `study/store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10099573257467995 - nodes in this community are weakly interconnected._
- **Why does `react` connect `ui.tsx` to `App.tsx`, `dependencies`, `SettingsPage.tsx`, `StatsPage.tsx`, `HangmanPage.tsx`, `SyncWelcome.tsx`, `Button`, `useProgress.ts`, `backup.ts`, `devDependencies`, `WordComposer.tsx`, `spec.ts`, `db`, `TopicDetailPage.tsx`, `cloud.ts`, `Layout.tsx`, `SpeechPractice.tsx`, `DataDecksPage.tsx`, `ActiveClock`, `Button`, `useSettings`, `cx`, `SessionPage.tsx`, `useStudyReminder.ts`, `SpeechNotice.tsx`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Should `SettingsPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09898989898989899 - nodes in this community are weakly interconnected._
# Graph Report - vol_app  (2026-12-09)

## Corpus Check
- 705 files · ~4,844,918 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 15 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 1760 nodes · 6107 edges · 73 communities (69 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 67 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1cd33841`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- TopicDetailPage.tsx
- types.ts
- study/store.ts
- dependencies
- SettingsPage.tsx
- ai.ts
- update.test.ts
- main
- JourneyPage.tsx
- cx
- ladder.ts
- importer.ts
- fsrs.ts
- HomePage.tsx
- scripts/enrich.ts
- tools
- LibraryPage.tsx
- BackupPage.tsx
- OnboardingPage.tsx
- Layout.tsx
- normalize.ts
- LibraryPage.tsx
- package.json
- lib/examples.ts
- useSettings
- SpeechPractice.tsx
- compilerOptions
- spec.ts
- prefill.ts
- pinyin.ts
- HangmanPage.tsx
- TopicDetailPage.tsx
- SessionPage.tsx
- db
- WordComposer.tsx
- compilerOptions
- Importers.tsx
- useStudyReminder.ts
- ImagePicker.tsx
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- Button
- WordComposer
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- chinese.ts
- SyncEngine
- starter.ts
- extras
- DataDecksPage.tsx
- reminder-sw.js
- types.ts
- add/store.ts
- Rà soát câu ví dụ (cập nhật 2026-11-15)
- vercel.json
- common.ts
- tsconfig.json
- CLAUDE.md
- dev-entrypoint.sh
- resilience.test.ts
- plan.ts
- topics/store.ts
- english.ts
- tsconfig.test.json
- Card
- engine.test.ts
- useSettings
- allowScripts
- SyncWelcome.tsx
- react
- queue.ts
- 2026-12-06-hanzi-writing-design.md

## God Nodes (most connected - your core abstractions)
1. `cx()` - 155 edges
2. `Button()` - 103 edges
3. `Card()` - 78 edges
4. `useSettings()` - 72 edges
5. `Language` - 63 edges
6. `SessionPage()` - 61 edges
7. `react` - 60 edges
8. `vitest` - 58 edges
9. `db` - 51 edges
10. `lucide-react` - 49 edges

## Surprising Connections (you probably didn't know these)
- `Task 2: `WritingPage` + route + link` --references--> `WritingPage()`  [INFERRED]
  docs/superpowers/plans/2026-12-06-hanzi-writing.md → src/pages/WritingPage.tsx
- `Task 3: Entry points` --references--> `ModeGroup()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/pages/LearnPage.tsx
- `Task 1: Game logic` --references--> `WordCard`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/db/types.ts
- `Task 2: Hangman page and route` --references--> `posLabel()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/lib/pos.ts
- `Task 1: Game logic` --references--> `meaningOf()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/features/study/spec.ts

## Import Cycles
- 2-file cycle: `src/components/Mascot.tsx -> src/components/ui.tsx -> src/components/Mascot.tsx`

## Communities (73 total, 4 thin omitted)

### Community 0 - "TopicDetailPage.tsx"
Cohesion: 0.16
Nodes (15): errText(), initSync(), listeners, logout(), restore(), setStatus(), start(), status (+7 more)

### Community 1 - "types.ts"
Cohesion: 0.19
Nodes (14): findExistingWord(), lookupWord(), clean(), shortViMeaning(), SKIP, cache, DECK_FILES, findInBuiltinDecks() (+6 more)

### Community 2 - "study/store.ts"
Cohesion: 0.12
Nodes (36): companionContent(), refreshCompanions(), LadderLevel, learn(), coveredByKnown(), easiest(), isComprehensible(), known (+28 more)

### Community 3 - "dependencies"
Cohesion: 0.09
Nodes (22): dependencies, @anthropic-ai/sdk@^1.3.0, dexie@^4.4.7, dexie-cloud-addon@^4.4.16, dexie-react-hooks@^4.4.0, emojilib@^4.0.3, hanzi-writer@^3.7.3, lucide-react@^1.64.0 (+14 more)

### Community 4 - "SettingsPage.tsx"
Cohesion: 0.09
Nodes (44): App(), SpeechPrefsSync(), newCardsForMinutes(), canSpeak(), effectiveRate(), hasVoice(), isRoboticVoice(), listVoices() (+36 more)

### Community 5 - "ai.ts"
Cohesion: 0.15
Nodes (24): @anthropic-ai/sdk, AI_PROVIDERS, AiError, AiProvider, AiSentenceInfo, aiSentenceInfo(), AiSpeakingFeedback, aiSpeakingFeedback() (+16 more)

### Community 6 - "update.test.ts"
Cohesion: 0.25
Nodes (8): A, apple(), B, importWith(), meta, P, pear(), zhMeta

### Community 7 - "main"
Cohesion: 0.30
Nodes (12): batchStates(), cachedIds(), fileExists(), readJson(), deckFile(), formatEntry(), loadCtx(), loadEnrichment() (+4 more)

### Community 8 - "JourneyPage.tsx"
Cohesion: 0.08
Nodes (60): bossHp(), bossStars(), catReply(), chainQuestion(), chainStart(), choiceCount(), continuations(), CONTRAST (+52 more)

### Community 9 - "cx"
Cohesion: 0.21
Nodes (25): HanVietLine(), DiffView(), zhFont(), CopybookWord(), GridCell(), HanziGrid(), isHan(), StoredImage() (+17 more)

### Community 10 - "ladder.ts"
Cohesion: 0.11
Nodes (22): CardType, ExerciseResult, AnswerSignal, availableExercises(), CardCapabilities, EXERCISE_LABEL, ExerciseKind, FAST_MS (+14 more)

### Community 11 - "importer.ts"
Cohesion: 0.16
Nodes (17): buildSituationCards(), buildWordCard(), LinkableWord, linkKeywords(), SENTENCE_PERSONAL_FIELDS, situationDeckId(), SituationFile, SituationFileSchema (+9 more)

### Community 12 - "fsrs.ts"
Cohesion: 0.40
Nodes (5): ts-fsrs, isShortTerm(), reviewCard(), scheduler(), schedulers

### Community 13 - "HomePage.tsx"
Cohesion: 0.06
Nodes (63): vitest, ProgressCard(), Mascot(), MascotName, urls, DayStamp(), RankSeal(), StreakFlame() (+55 more)

### Community 14 - "scripts/enrich.ts"
Cohesion: 0.06
Nodes (44): AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, collectBatches(), confirm(), EnBatch (+36 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "LibraryPage.tsx"
Cohesion: 0.14
Nodes (22): DailyCounts, planSession(), cardCosts(), counted(), countedMs(), DailyGoal, dailyGoal(), estimateSessionMinutes() (+14 more)

### Community 17 - "BackupPage.tsx"
Cohesion: 0.09
Nodes (39): BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), chooseBackupDir(), DirHandle, filesToPrune(), folderBackupSupported() (+31 more)

### Community 18 - "OnboardingPage.tsx"
Cohesion: 0.07
Nodes (25): captureMiddleware, ChangeListener, listeners, onLocalChange(), TABLE_KIND, diff(), Dirty, SyncItem (+17 more)

### Community 19 - "Layout.tsx"
Cohesion: 0.23
Nodes (12): Brand(), Layout(), NAV, SideLink(), AutoBackupBanner(), AutoBackupState, BackupNudge(), snoozed() (+4 more)

### Community 20 - "normalize.ts"
Cohesion: 0.20
Nodes (25): log(), readLines(), buildCedict(), buildChinese(), buildCvdictCompact(), buildEnglish(), CsvRow, cvKey() (+17 more)

### Community 21 - "LibraryPage.tsx"
Cohesion: 0.12
Nodes (31): SITUATION_TITLES, db, DeckScope, deckScope(), DeckFilter(), defaultDeckId(), kindOf(), MoveBar() (+23 more)

### Community 22 - "package.json"
Cohesion: 0.08
Nodes (35): devDependencies, csv-parse@^7.0.3, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, @tailwindcss/vite@^4.3.3, tsx@^4.23.15, @types/node@^26.6.6, @types/react@^19.3.0 (+27 more)

### Community 23 - "lib/examples.ts"
Cohesion: 0.12
Nodes (29): check(), Ctx, ExampleOverrides, FIELD_KEYS, FieldOverride, FLAG_LABELS, ROOT, now (+21 more)

### Community 24 - "useSettings"
Cohesion: 0.16
Nodes (16): CharReading, ChineseChars(), ChineseText(), loadPinyin(), PinyinFn, TONE_CLASS, useCharReadings(), InteractiveText() (+8 more)

### Community 25 - "SpeechPractice.tsx"
Cohesion: 0.07
Nodes (48): pinyin-pro, applyHintCap(), bestOfAlternatives(), CharPinyin, chineseNumber(), EN_ONES, EN_TENS, englishNumberWords() (+40 more)

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "spec.ts"
Cohesion: 0.06
Nodes (52): Global Constraints, Luyện viết chữ Hán Implementation Plan, Review Focus, Task 1: `pickWritingRound`, Task 2: `WritingPage` + route + link, exampleFor(), hanCount(), pickWritingRound() (+44 more)

### Community 28 - "prefill.ts"
Cohesion: 0.20
Nodes (16): enrichWordWithAi(), aiPatch(), AiWordInfo, emptyDraft(), prefillWord(), resolveEnglishBase(), run, swimming (+8 more)

### Community 29 - "pinyin.ts"
Cohesion: 0.32
Nodes (10): erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin(), syllablesInSentence(), buildCandidates(), fallbackExamples() (+2 more)

### Community 30 - "HangmanPage.tsx"
Cohesion: 0.07
Nodes (51): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Review Focus, Task 1: Game logic, Task 2: Hangman page and route, Task 3: Entry points, Task 4: Final check, Cách tiếp cận đã chọn (+43 more)

### Community 31 - "TopicDetailPage.tsx"
Cohesion: 0.13
Nodes (30): lucide-react, react-router, EmptyState(), isCompanionDeck(), Kbd(), topicDetailHref(), themeState(), ICON (+22 more)

### Community 32 - "SessionPage.tsx"
Cohesion: 0.10
Nodes (39): HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice(), CharProgress, CharState, getCharProgress() (+31 more)

### Community 33 - "db"
Cohesion: 0.27
Nodes (15): Register, SentenceEditor(), deleteDeck(), deleteSentenceCard(), deleteWord(), moveCardsToDeck(), moveToDeck(), resetProgress() (+7 more)

### Community 34 - "WordComposer.tsx"
Cohesion: 0.13
Nodes (21): Highlighted(), clearComposerDraft(), ComposerDraft, loadComposerDraft(), saveComposerDraft(), ExampleOption, gatherExamples(), norm() (+13 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "Importers.tsx"
Cohesion: 0.15
Nodes (21): AddPage, ToastMessage, useToast(), CaptureGuide(), Candidate, CandidateList(), inboxCount(), OCR_LANGS (+13 more)

### Community 37 - "useStudyReminder.ts"
Cohesion: 0.28
Nodes (14): buildIcs(), isReminderDue(), localDayKey(), pad(), parseTime(), ReminderSettings(), toggle(), checkNow() (+6 more)

### Community 38 - "ImagePicker.tsx"
Cohesion: 0.13
Nodes (24): ImageRef, ImagePicker(), KEY_HELP, PendingImage, Prompt, EmojiData, loadEmojiData(), STOP (+16 more)

### Community 39 - "VocaMaster"
Cohesion: 0.14
Nodes (13): 10. Cấu trúc thư mục, 11. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Đồng bộ giữa các thiết bị (không bắt buộc), 6. Bắt câu (+5 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "Button"
Cohesion: 0.18
Nodes (20): hanzi-writer, WritingPage, RadicalChips(), Button(), charDataLoader(), HandwritingPractice(), loadWriter(), strokeColors() (+12 more)

### Community 42 - "WordComposer"
Cohesion: 0.47
Nodes (9): defaultDeckTitle(), DeckSelect(), deckTitleOf(), ensureDefaultDeck(), readLast(), useDeckChoice(), userWordDeck(), WordComposer() (+1 more)

### Community 43 - "ActiveClock"
Cohesion: 0.26
Nodes (4): ActiveClock, ACTIVITY, IDLE_GAP_MS, clockAt()

### Community 44 - "Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)"
Cohesion: 0.18
Nodes (10): EN A2 (20/1411), EN B1 (20/2445), EN B2 (20/2778), EN C1 (20/1064), Mẫu kiểm tra thủ công (20 mục/cấp, seed 42), ZH HSK1 (20/508), ZH HSK2 (20/752), ZH HSK3 (20/955) (+2 more)

### Community 45 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, data:enrich, data:fetch, data:normalize, data:validate, dev, preview (+3 more)

### Community 46 - "chinese.ts"
Cohesion: 0.42
Nodes (7): applyTone(), MARK_TO_TONE, numericToMarks(), splitTone(), TONE_MARKS, toneVariants(), v()

### Community 47 - "SyncEngine"
Cohesion: 0.16
Nodes (5): SyncKind, lastTouched(), SyncEngine, device(), KindAdapter

### Community 48 - "starter.ts"
Cohesion: 0.40
Nodes (4): RANK, starterRank(), ZH_STARTER, byRoute()

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 51 - "DataDecksPage.tsx"
Cohesion: 0.14
Nodes (30): LangMark(), ProgressBar(), deckTitle(), importSituations(), importWordDeck(), loadManifest(), Manifest, setDeckEnabled() (+22 more)

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - "types.ts"
Cohesion: 0.26
Nodes (15): VocaDB, Deck, Dialogue, DialogueLine, SentenceCard, Setting, StoredImage, StudyState (+7 more)

### Community 54 - "add/store.ts"
Cohesion: 0.17
Nodes (21): relinkSentences(), SentenceSource, addInboxSentence(), approveSentence(), deleteSentence(), ensureDeck(), findExistingWordOrLemma(), knownWordsIn() (+13 more)

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 59 - "common.ts"
Cohesion: 0.12
Nodes (16): { ctx, zhRaw }, proposals, raws, download(), main(), Source, SOURCES, ENRICHED_DIR (+8 more)

### Community 63 - "resilience.test.ts"
Cohesion: 0.16
Nodes (18): QueueItem, food, ACTIVE_SESSION_KEY, chain, clearActiveSession(), dayOf(), enqueue(), loadActiveSession() (+10 more)

### Community 64 - "plan.ts"
Cohesion: 0.39
Nodes (5): ManifestDeck, levelLadder(), ORDER, starterPlan(), decks

### Community 66 - "topics/store.ts"
Cohesion: 0.21
Nodes (13): isNewWord(), FOUNDATION_IDS, foundationFits(), interleaveFoundation(), SET, enabledWords(), foundationWords(), statsFor() (+5 more)

### Community 67 - "english.ts"
Cohesion: 0.25
Nodes (12): adjForms(), ADJS, englishLemmaCandidates(), englishWordForms(), MODALS, nounForms(), PLURALS, sForm() (+4 more)

### Community 68 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 69 - "Card"
Cohesion: 0.06
Nodes (54): dexie-react-hooks, react, BackupPage, DataDecksPage, FreeSpeakingPage, GuidePage, HandsFreePage, HangmanPage (+46 more)

### Community 71 - "engine.test.ts"
Cohesion: 0.21
Nodes (6): dexie, fake-indexeddb, NEW_STUDY_STATE, opened, needsImport(), missingBuiltinDecks()

### Community 72 - "useSettings"
Cohesion: 0.11
Nodes (28): ApiKeysPage, Badge(), inputClass, InlineImageKey(), submit(), SuggestBadge(), InboxPanel(), InboxSentence() (+20 more)

### Community 74 - "allowScripts"
Cohesion: 0.67
Nodes (3): allowScripts, esbuild@0.28.2, tesseract.js

### Community 75 - "SyncWelcome.tsx"
Cohesion: 0.24
Nodes (14): SyncStatus, Shell(), useSyncNudge(), useWelcomeGate(), Cloud, markWelcomeDone(), NOT_LOADED, NUDGE_MIN_WORDS (+6 more)

### Community 76 - "react"
Cohesion: 0.33
Nodes (8): alertText(), EmailLoginForm(), SyncInteractionDialog(), TITLES, PHASE_LABEL, SyncPanel(), SyncWelcome(), useSync()

### Community 77 - "queue.ts"
Cohesion: 0.73
Nodes (4): buildQueue(), mixByRatio(), reinsertOffset(), spread()

## Knowledge Gaps
- **1 isolated node(s):** `./tsconfig.app.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 452 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `HomePage.tsx` to `types.ts`, `study/store.ts`, `SettingsPage.tsx`, `ai.ts`, `update.test.ts`, `JourneyPage.tsx`, `ladder.ts`, `importer.ts`, `scripts/enrich.ts`, `LibraryPage.tsx`, `BackupPage.tsx`, `LibraryPage.tsx`, `package.json`, `lib/examples.ts`, `SpeechPractice.tsx`, `spec.ts`, `prefill.ts`, `pinyin.ts`, `HangmanPage.tsx`, `SessionPage.tsx`, `db`, `WordComposer.tsx`, `Importers.tsx`, `useStudyReminder.ts`, `ImagePicker.tsx`, `ActiveClock`, `chinese.ts`, `starter.ts`, `add/store.ts`, `resilience.test.ts`, `plan.ts`, `topics/store.ts`, `english.ts`, `Card`, `engine.test.ts`, `useSettings`, `queue.ts`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `study/store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12010796221322537 - nodes in this community are weakly interconnected._
- **Why does `Language` connect `types.ts` to `types.ts`, `study/store.ts`, `SettingsPage.tsx`, `ai.ts`, `JourneyPage.tsx`, `cx`, `importer.ts`, `scripts/enrich.ts`, `BackupPage.tsx`, `lib/examples.ts`, `useSettings`, `SpeechPractice.tsx`, `spec.ts`, `prefill.ts`, `TopicDetailPage.tsx`, `SessionPage.tsx`, `db`, `WordComposer.tsx`, `Importers.tsx`, `ImagePicker.tsx`, `Button`, `WordComposer`, `DataDecksPage.tsx`, `add/store.ts`, `plan.ts`, `topics/store.ts`, `Card`, `engine.test.ts`, `useSettings`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._
- **Why does `cx()` connect `cx` to `SettingsPage.tsx`, `JourneyPage.tsx`, `ladder.ts`, `HomePage.tsx`, `BackupPage.tsx`, `Layout.tsx`, `LibraryPage.tsx`, `useSettings`, `SpeechPractice.tsx`, `prefill.ts`, `HangmanPage.tsx`, `TopicDetailPage.tsx`, `SessionPage.tsx`, `db`, `WordComposer.tsx`, `Importers.tsx`, `useStudyReminder.ts`, `ImagePicker.tsx`, `Button`, `WordComposer`, `DataDecksPage.tsx`, `Card`, `useSettings`, `react`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Should `SettingsPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08705882352941176 - nodes in this community are weakly interconnected._
# Graph Report - vol_app  (2026-12-09)

## Corpus Check
- 705 files · ~4,843,840 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 15 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 1748 nodes · 6059 edges · 84 communities (79 shown, 5 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 65 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `773d553d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- TopicDetailPage.tsx
- types.ts
- study/store.ts
- dependencies
- speech.ts
- ai.ts
- update.test.ts
- data-schema.ts
- JourneyPage.tsx
- Exercises.tsx
- cx
- importer.ts
- settings.ts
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
- SettingsPage.tsx
- MatchGamePage.tsx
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
- react
- Card
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- LearnPage.tsx
- SyncEngine
- WordCard
- extras
- themes.ts
- DataDecksPage.tsx
- reminder-sw.js
- db.ts
- add/store.ts
- SpeechNotice.tsx
- Rà soát câu ví dụ (cập nhật 2026-11-15)
- comprehensible.ts
- vercel.json
- common.ts
- tsconfig.json
- CLAUDE.md
- dev-entrypoint.sh
- resilience.test.ts
- Language
- types.ts
- topics/store.ts
- english.ts
- tsconfig.test.json
- App.tsx
- PlacementQuiz.tsx
- engine.test.ts
- InboxPanel.tsx
- vite.config.ts
- allowScripts
- useSync.ts
- react
- queue.ts
- 2026-12-06-hanzi-writing-design.md
- findKeywordSpan
- .reconcileChunk
- NotFoundPage.tsx
- Review Focus
- fake-indexeddb

## God Nodes (most connected - your core abstractions)
1. `cx()` - 154 edges
2. `Button()` - 102 edges
3. `Card()` - 77 edges
4. `useSettings()` - 72 edges
5. `Language` - 63 edges
6. `SessionPage()` - 61 edges
7. `react` - 60 edges
8. `vitest` - 58 edges
9. `db` - 51 edges
10. `lucide-react` - 49 edges

## Surprising Connections (you probably didn't know these)
- `Cách tiếp cận đã chọn` --references--> `practiceHref()`  [INFERRED]
  docs/superpowers/specs/2026-11-30-hangman-design.md → src/features/study/items.ts
- `Task 3: Entry points` --references--> `ModeGroup()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/pages/LearnPage.tsx
- `Task 1: Game logic` --references--> `WordCard`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/db/types.ts
- `Thiết kế` --references--> `useSpeak()`  [INFERRED]
  docs/superpowers/specs/2026-11-30-hangman-design.md → src/hooks/useSpeak.ts
- `Task 2: Hangman page and route` --references--> `posLabel()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/lib/pos.ts

## Import Cycles
- 2-file cycle: `src/components/Mascot.tsx -> src/components/ui.tsx -> src/components/Mascot.tsx`

## Communities (84 total, 5 thin omitted)

### Community 0 - "TopicDetailPage.tsx"
Cohesion: 0.17
Nodes (14): errText(), initSync(), listeners, logout(), restore(), setStatus(), start(), status (+6 more)

### Community 1 - "types.ts"
Cohesion: 0.18
Nodes (14): vitest, lookupWord(), clean(), shortViMeaning(), SKIP, cache, DECK_FILES, findInBuiltinDecks() (+6 more)

### Community 2 - "study/store.ts"
Cohesion: 0.18
Nodes (15): RANK, starterRank(), ZH_STARTER, byRoute(), Candidate, Due, ensureCompanionSentence(), Fresh (+7 more)

### Community 3 - "dependencies"
Cohesion: 0.10
Nodes (20): dependencies, @anthropic-ai/sdk@^1.3.0, dexie@^4.4.7, dexie-cloud-addon@^4.4.16, dexie-react-hooks@^4.4.0, emojilib@^4.0.3, hanzi-writer@^3.7.3, lucide-react@^1.64.0 (+12 more)

### Community 4 - "speech.ts"
Cohesion: 0.18
Nodes (24): canSpeak(), effectiveRate(), hasVoice(), isRoboticVoice(), listVoices(), loadVoices(), matchesLanguage(), norm() (+16 more)

### Community 5 - "ai.ts"
Cohesion: 0.13
Nodes (30): @anthropic-ai/sdk, ApiKeysPage, AI_PROVIDERS, AiError, AiProvider, AiSentenceInfo, aiSentenceInfo(), aiSpeakingFeedback() (+22 more)

### Community 6 - "update.test.ts"
Cohesion: 0.25
Nodes (8): A, apple(), B, importWith(), meta, P, pear(), zhMeta

### Community 7 - "data-schema.ts"
Cohesion: 0.08
Nodes (30): zod@^4.6.7, zod, { ctx, zhRaw }, proposals, raws, NORMALIZED_DIR, Ctx, ExampleOverrides (+22 more)

### Community 8 - "JourneyPage.tsx"
Cohesion: 0.11
Nodes (41): bossHp(), bossStars(), catReply(), chainQuestion(), chainStart(), continuations(), first(), firstChar (+33 more)

### Community 9 - "Exercises.tsx"
Cohesion: 0.18
Nodes (22): DiffView(), AudioButton(), ChoiceExercise(), ExerciseResult, IntroExercise(), PromptView(), REGISTER, ReorderExercise() (+14 more)

### Community 10 - "cx"
Cohesion: 0.16
Nodes (25): FlipCard(), Mascot(), MascotName, urls, DayStamp(), RankSeal(), StreakFlame(), XpBar() (+17 more)

### Community 11 - "importer.ts"
Cohesion: 0.15
Nodes (18): buildWordCard(), LinkableWord, linkKeywords(), SENTENCE_PERSONAL_FIELDS, SITUATION_TITLES, SituationFile, SituationFileSchema, SituationSentenceSchema (+10 more)

### Community 12 - "settings.ts"
Cohesion: 0.16
Nodes (12): learn(), reviewCard(), scheduler(), loadStudyCard(), promoteCard(), recordAnswer(), TopicChoice, AppSettings (+4 more)

### Community 13 - "HomePage.tsx"
Cohesion: 0.11
Nodes (36): ReviewLog, LevelInfo, levelInfo(), RANKS, totalXp(), XP_CORRECT, XP_WRONG, xpForLevel() (+28 more)

### Community 14 - "scripts/enrich.ts"
Cohesion: 0.10
Nodes (37): AiExample, BATCH_DIR, batchInput(), BatchState, batchStates(), cachedIds(), collectBatches(), confirm() (+29 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "LibraryPage.tsx"
Cohesion: 0.14
Nodes (23): DailyCounts, planSession(), cardCosts(), counted(), countedMs(), DailyGoal, estimateSessionMinutes(), EXTRA_ROUND_SEC (+15 more)

### Community 17 - "BackupPage.tsx"
Cohesion: 0.08
Nodes (40): BackupPage, ToastMessage, useToast(), BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), chooseBackupDir() (+32 more)

### Community 18 - "OnboardingPage.tsx"
Cohesion: 0.11
Nodes (15): diff(), Card, cardPersonal(), deckAdapter, DEVICE_ONLY_APP, imageAdapter, isEmpty(), isFullCard() (+7 more)

### Community 19 - "Layout.tsx"
Cohesion: 0.16
Nodes (24): Brand(), Layout(), NAV, ProgressCard(), SideLink(), shouldNudgeBackup(), AutoBackupBanner(), AutoBackupState (+16 more)

### Community 20 - "normalize.ts"
Cohesion: 0.13
Nodes (36): log(), readLines(), erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin(), syllablesInSentence() (+28 more)

### Community 21 - "LibraryPage.tsx"
Cohesion: 0.17
Nodes (24): DeckFilter(), defaultDeckId(), kindOf(), MoveBar(), move(), SelectMark(), SelectToggle(), Table (+16 more)

### Community 22 - "package.json"
Cohesion: 0.10
Nodes (25): devDependencies, csv-parse@^7.0.3, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, tsx@^4.23.15, @types/node@^26.6.6, @types/react@^19.3.0, @types/react-dom@^19.3.0 (+17 more)

### Community 23 - "lib/examples.ts"
Cohesion: 0.14
Nodes (28): check(), applyTone(), containsChineseWord(), countHanzi(), isHan(), MARK_TO_TONE, numericToMarks(), segmentChinese() (+20 more)

### Community 24 - "useSettings"
Cohesion: 0.15
Nodes (28): CharReading, ChineseChars(), ChineseText(), HanVietLine(), loadPinyin(), PinyinFn, RadicalChips(), TONE_CLASS (+20 more)

### Community 25 - "SpeechPractice.tsx"
Cohesion: 0.07
Nodes (47): pinyin-pro, applyHintCap(), bestOfAlternatives(), CharPinyin, chineseNumber(), EN_ONES, EN_TENS, englishNumberWords() (+39 more)

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "spec.ts"
Cohesion: 0.13
Nodes (29): WordTarget, chooseDistractors(), buildSentenceSpec(), buildSpec(), buildWordSpec(), cap(), capabilities(), choice() (+21 more)

### Community 28 - "SettingsPage.tsx"
Cohesion: 0.19
Nodes (20): applyTheme(), getTheme(), media(), Theme, watchSystemTheme(), Fold(), Group(), HANDWRITING_LABEL (+12 more)

### Community 29 - "MatchGamePage.tsx"
Cohesion: 0.20
Nodes (15): Task 2: Hangman page and route, Cách tiếp cận đã chọn, Mục đích, Thiết kế, Thiết kế: game Hangman tiếng Anh ("Mèo leo thang"), Để người làm tự quyết, playCorrect(), playLevelUp() (+7 more)

### Community 30 - "HangmanPage.tsx"
Cohesion: 0.14
Nodes (31): Task 1: Game logic, allRevealed(), comboMultiplier(), guessLetter(), guessWord(), Hint, HINT_COST, isHangmanWord() (+23 more)

### Community 31 - "TopicDetailPage.tsx"
Cohesion: 0.17
Nodes (22): EmptyState(), TopicBanner(), isNewWord(), topicDetailHref(), topicSessionHref(), statsFor(), themeState(), ICON (+14 more)

### Community 32 - "SessionPage.tsx"
Cohesion: 0.07
Nodes (47): COLORS, Confetti(), LadderLevel, CharProgress, CharState, getCharProgress(), hanChars(), HandwritingMode (+39 more)

### Community 33 - "db"
Cohesion: 0.23
Nodes (18): dexie-react-hooks, lucide-react, inputClass, selectClass, db, SentenceEditor(), deleteDeck(), deleteSentenceCard() (+10 more)

### Community 34 - "WordComposer.tsx"
Cohesion: 0.16
Nodes (23): defaultDeckTitle(), DeckSelect(), deckTitleOf(), ensureDefaultDeck(), readLast(), useDeckChoice(), clearComposerDraft(), ComposerDraft (+15 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "Importers.tsx"
Cohesion: 0.16
Nodes (22): Button(), CaptureGuide(), BulkWords(), Candidate, CandidateList(), inboxCount(), OCR_LANGS, OcrImport() (+14 more)

### Community 37 - "useStudyReminder.ts"
Cohesion: 0.29
Nodes (14): buildIcs(), isReminderDue(), localDayKey(), pad(), parseTime(), ReminderSettings(), toggle(), checkNow() (+6 more)

### Community 38 - "ImagePicker.tsx"
Cohesion: 0.10
Nodes (28): ImageRef, ImagePicker(), InlineImageKey(), submit(), KEY_HELP, PendingImage, checkApiKey(), KeyName (+20 more)

### Community 39 - "VocaMaster"
Cohesion: 0.14
Nodes (13): 10. Cấu trúc thư mục, 11. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Đồng bộ giữa các thiết bị (không bắt buộc), 6. Bắt câu (+5 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "react"
Cohesion: 0.33
Nodes (9): hanzi-writer, charDataLoader(), HandwritingPractice(), loadWriter(), strokeColors(), StrokeOrder(), WriterCtor, WritingQuiz() (+1 more)

### Community 42 - "Card"
Cohesion: 0.16
Nodes (19): react-router, GuidePage, SourcesPage, zhFont(), Card(), PageHeader(), RecentWords(), InboxWord() (+11 more)

### Community 43 - "ActiveClock"
Cohesion: 0.24
Nodes (5): ActiveClock, ACTIVITY, IDLE_GAP_MS, clockAt(), useActiveClock()

### Community 44 - "Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)"
Cohesion: 0.18
Nodes (10): EN A2 (20/1411), EN B1 (20/2445), EN B2 (20/2778), EN C1 (20/1064), Mẫu kiểm tra thủ công (20 mục/cấp, seed 42), ZH HSK1 (20/508), ZH HSK2 (20/752), ZH HSK3 (20/955) (+2 more)

### Community 45 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, data:enrich, data:fetch, data:normalize, data:validate, dev, preview (+3 more)

### Community 46 - "LearnPage.tsx"
Cohesion: 0.22
Nodes (17): Kbd(), buildSessionQueue(), dueCards(), enabledDeckIds(), getDailyCounts(), introducedToday(), leechCards(), newLimits() (+9 more)

### Community 47 - "SyncEngine"
Cohesion: 0.30
Nodes (4): onLocalChange(), SyncKind, SyncEngine, device()

### Community 48 - "WordCard"
Cohesion: 0.14
Nodes (18): Global Constraints, Luyện viết chữ Hán Implementation Plan, Review Focus, Task 1: `pickWritingRound`, Task 2: `WritingPage` + route + link, WordCard, exampleFor(), hanCount() (+10 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "themes.ts"
Cohesion: 0.19
Nodes (13): TopicScope, parseTopicScope(), THEME_OVERRIDES, ThemeStats, isThemeId(), LABEL_THEME, byId, data (+5 more)

### Community 51 - "DataDecksPage.tsx"
Cohesion: 0.14
Nodes (31): LangMark(), ProgressBar(), buildSituationCards(), situationDeckId(), deckTitle(), importSituations(), importWordDeck(), loadManifest() (+23 more)

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - "db.ts"
Cohesion: 0.17
Nodes (12): dexie, VocaDB, Deck, Dialogue, Setting, StoredImage, SyncSeen, captureMiddleware (+4 more)

### Community 54 - "add/store.ts"
Cohesion: 0.11
Nodes (32): NEW_STUDY_STATE, Register, SentenceSource, enrichWordWithAi(), aiPatch(), AiWordInfo, emptyDraft(), prefillWord() (+24 more)

### Community 55 - "SpeechNotice.tsx"
Cohesion: 0.60
Nodes (5): HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice()

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 57 - "comprehensible.ts"
Cohesion: 0.44
Nodes (7): refreshCompanions(), coveredByKnown(), easiest(), isComprehensible(), known, unknownWords(), exampleForWord()

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 59 - "common.ts"
Cohesion: 0.18
Nodes (11): download(), main(), Source, SOURCES, ENRICHED_DIR, ensureDir(), parseArgs(), PUBLIC_DATA_DIR (+3 more)

### Community 63 - "resilience.test.ts"
Cohesion: 0.14
Nodes (20): CardType, CardCapabilities, QueueItem, ACTIVE_SESSION_KEY, chain, clearActiveSession(), dayOf(), enqueue() (+12 more)

### Community 64 - "Language"
Cohesion: 0.17
Nodes (13): BatchJob, ManifestDeck, LookupResult, levelLadder(), ORDER, starterPlan(), decks, Props (+5 more)

### Community 65 - "types.ts"
Cohesion: 0.12
Nodes (18): ts-fsrs, DialogueLine, SentenceCard, StudyState, gatherExamples(), norm(), now, defaultLanguage() (+10 more)

### Community 66 - "topics/store.ts"
Cohesion: 0.20
Nodes (11): food, FOUNDATION_IDS, foundationFits(), SET, enabledWords(), foundationWords(), themeWords(), TopicOverview (+3 more)

### Community 67 - "english.ts"
Cohesion: 0.27
Nodes (11): adjForms(), ADJS, englishWordForms(), MODALS, nounForms(), PLURALS, sForm(), shouldDouble() (+3 more)

### Community 68 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 69 - "App.tsx"
Cohesion: 0.09
Nodes (23): AddPage, App(), DataDecksPage, FreeSpeakingPage, HandsFreePage, HangmanPage, JourneyPage, LearnPage (+15 more)

### Community 70 - "PlacementQuiz.tsx"
Cohesion: 0.25
Nodes (9): knownBands(), pickPlacementQuestions(), PlacementWord, words, wordsInBands(), PLACEMENT_BANDS, PlacementQuiz(), DistractorCandidate (+1 more)

### Community 71 - "engine.test.ts"
Cohesion: 0.19
Nodes (8): Dirty, SyncItem, opened, ADAPTERS, KIND_ORDER, needsImport(), Personal, missingBuiltinDecks()

### Community 72 - "InboxPanel.tsx"
Cohesion: 0.30
Nodes (13): Badge(), approveSentence(), deleteSentence(), findExistingWordOrLemma(), knownWordsIn(), Field(), SuggestBadge(), InboxSentence() (+5 more)

### Community 73 - "vite.config.ts"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 74 - "allowScripts"
Cohesion: 0.67
Nodes (3): allowScripts, esbuild@0.28.2, tesseract.js

### Community 75 - "useSync.ts"
Cohesion: 0.23
Nodes (7): loadCloud(), SYNC_URL, NOT_LOADED, NUDGE_MIN_WORDS, nudgeSnoozed(), read(), ready

### Community 76 - "react"
Cohesion: 0.27
Nodes (7): react, subscribe(), useOnline(), alertText(), SyncInteractionDialog(), TITLES, PHASE_LABEL

### Community 77 - "queue.ts"
Cohesion: 0.73
Nodes (4): buildQueue(), mixByRatio(), reinsertOffset(), spread()

### Community 79 - "findKeywordSpan"
Cohesion: 0.31
Nodes (7): Highlighted(), companionContent(), SentenceKeyword, escapeRegExp(), findKeywordSpan(), Span, splitBySpans()

### Community 81 - "NotFoundPage.tsx"
Cohesion: 0.28
Nodes (6): NotFoundPage, HASHES, KEYS, legacyUrl(), PATHS, VALUES

### Community 82 - "Review Focus"
Cohesion: 0.29
Nodes (6): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Review Focus, Task 3: Entry points, Task 4: Final check, Outcome

### Community 83 - "fake-indexeddb"
Cohesion: 0.43
Nodes (4): fake-indexeddb, DeckScope, deckScope(), isCompanionDeck()

## Knowledge Gaps
- **1 isolated node(s):** `./tsconfig.app.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 448 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `types.ts` to `study/store.ts`, `speech.ts`, `ai.ts`, `update.test.ts`, `JourneyPage.tsx`, `importer.ts`, `settings.ts`, `HomePage.tsx`, `LibraryPage.tsx`, `BackupPage.tsx`, `normalize.ts`, `package.json`, `lib/examples.ts`, `SpeechPractice.tsx`, `spec.ts`, `HangmanPage.tsx`, `SessionPage.tsx`, `db`, `WordComposer.tsx`, `Importers.tsx`, `useStudyReminder.ts`, `ImagePicker.tsx`, `ActiveClock`, `WordCard`, `themes.ts`, `db.ts`, `add/store.ts`, `comprehensible.ts`, `Language`, `types.ts`, `topics/store.ts`, `PlacementQuiz.tsx`, `engine.test.ts`, `queue.ts`, `findKeywordSpan`, `NotFoundPage.tsx`, `fake-indexeddb`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Why does `Language` connect `Language` to `types.ts`, `study/store.ts`, `speech.ts`, `ai.ts`, `data-schema.ts`, `Exercises.tsx`, `importer.ts`, `settings.ts`, `scripts/enrich.ts`, `BackupPage.tsx`, `lib/examples.ts`, `useSettings`, `SpeechPractice.tsx`, `spec.ts`, `MatchGamePage.tsx`, `TopicDetailPage.tsx`, `SessionPage.tsx`, `db`, `WordComposer.tsx`, `Importers.tsx`, `Card`, `themes.ts`, `DataDecksPage.tsx`, `db.ts`, `add/store.ts`, `SpeechNotice.tsx`, `comprehensible.ts`, `types.ts`, `topics/store.ts`, `engine.test.ts`, `findKeywordSpan`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Should `ai.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1265597147950089 - nodes in this community are weakly interconnected._
- **Why does `cx()` connect `cx` to `speech.ts`, `ai.ts`, `JourneyPage.tsx`, `Exercises.tsx`, `HomePage.tsx`, `BackupPage.tsx`, `Layout.tsx`, `LibraryPage.tsx`, `useSettings`, `SpeechPractice.tsx`, `SettingsPage.tsx`, `MatchGamePage.tsx`, `HangmanPage.tsx`, `TopicDetailPage.tsx`, `SessionPage.tsx`, `db`, `WordComposer.tsx`, `Importers.tsx`, `useStudyReminder.ts`, `ImagePicker.tsx`, `react`, `Card`, `LearnPage.tsx`, `WordCard`, `DataDecksPage.tsx`, `SpeechNotice.tsx`, `types.ts`, `InboxPanel.tsx`, `react`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Should `data-schema.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08199643493761141 - nodes in this community are weakly interconnected._
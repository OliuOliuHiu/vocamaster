# Graph Report - vol_app  (2026-12-06)

## Corpus Check
- 702 files · ~4,839,424 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 15 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 1692 nodes · 5858 edges · 79 communities (74 shown, 5 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 64 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1db838c3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- cloud.ts
- dictionary.ts
- study/store.ts
- dependencies
- SettingsPage.tsx
- ImagePicker.tsx
- db.ts
- cx
- data-schema.ts
- useSettings
- validate.ts
- BulkMove.tsx
- HandsFreePage.tsx
- StatsPage.tsx
- HomePage.tsx
- tools
- time.ts
- BackupPage.tsx
- OnboardingPage.tsx
- chinese.ts
- normalize.ts
- images.ts
- package.json
- lib/examples.ts
- LibraryPage.tsx
- score.ts
- compilerOptions
- spec.ts
- PlacementQuiz.tsx
- vite.config.ts
- MatchGamePage.tsx
- cx
- SessionPage.tsx
- manage/store.ts
- WordComposer.tsx
- compilerOptions
- useSpeechCapture.ts
- comprehensible.ts
- plan.ts
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- Button
- App.tsx
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- WordCard
- engine.ts
- importer.test.ts
- extras
- main.tsx
- DataDecksPage.tsx
- reminder-sw.js
- sync/capture.ts
- InboxPanel.tsx
- Language
- Rà soát câu ví dụ (cập nhật 2026-11-15)
- Hangman ("Mèo leo thang") Implementation Plan
- vercel.json
- ai.ts
- tsconfig.json
- CLAUDE.md
- dev-entrypoint.sh
- resume.ts
- ladder.ts
- settings.ts
- TopicDetailPage.tsx
- Importers.tsx
- tsconfig.test.json
- add/store.ts
- SpeechNotice.tsx
- engine.ts
- ShareReceiverPage.tsx
- VocaDB
- allowScripts
- ui.tsx
- emoji.ts
- queue.ts
- 2026-12-06-hanzi-writing-design.md

## God Nodes (most connected - your core abstractions)
1. `cx()` - 151 edges
2. `Button()` - 100 edges
3. `Card()` - 80 edges
4. `Language` - 71 edges
5. `useSettings()` - 71 edges
6. `SessionPage()` - 61 edges
7. `react` - 60 edges
8. `vitest` - 56 edges
9. `db` - 52 edges
10. `lucide-react` - 50 edges

## Surprising Connections (you probably didn't know these)
- `Cách tiếp cận đã chọn` --references--> `practiceHref()`  [INFERRED]
  docs/superpowers/specs/2026-11-30-hangman-design.md → src/features/study/items.ts
- `Task 1: `pickWritingRound`` --references--> `pickWritingRound()`  [INFERRED]
  docs/superpowers/plans/2026-12-06-hanzi-writing.md → src/features/games/writing.ts
- `Task 2: `WritingPage` + route + link` --references--> `WritingPage()`  [INFERRED]
  docs/superpowers/plans/2026-12-06-hanzi-writing.md → src/pages/WritingPage.tsx
- `Task 1: Game logic` --references--> `WordCard`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/db/types.ts
- `Thiết kế` --references--> `useSpeak()`  [INFERRED]
  docs/superpowers/specs/2026-11-30-hangman-design.md → src/hooks/useSpeak.ts

## Import Cycles
- 2-file cycle: `src/components/Mascot.tsx -> src/components/ui.tsx -> src/components/Mascot.tsx`

## Communities (79 total, 5 thin omitted)

### Community 0 - "cloud.ts"
Cohesion: 0.19
Nodes (14): errText(), initSync(), listeners, logout(), restore(), setStatus(), start(), status (+6 more)

### Community 1 - "dictionary.ts"
Cohesion: 0.17
Nodes (15): findExistingWord(), lookupWord(), clean(), shortViMeaning(), SKIP, appLevel(), cache, DECK_FILES (+7 more)

### Community 2 - "study/store.ts"
Cohesion: 0.14
Nodes (27): LadderLevel, LadderResult, RANK, starterRank(), ZH_STARTER, AnswerOutcome, buildSessionQueue(), byRoute() (+19 more)

### Community 3 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, @anthropic-ai/sdk@^1.3.0, dexie@^4.4.7, dexie-cloud-addon@^4.4.16, dexie-react-hooks@^4.4.0, emojilib@^4.0.3, hanzi-writer@^3.7.3, lucide-react@^1.64.0 (+11 more)

### Community 4 - "SettingsPage.tsx"
Cohesion: 0.08
Nodes (52): SettingsPage, buildIcs(), isReminderDue(), localDayKey(), pad(), parseTime(), ReminderSettings(), toggle() (+44 more)

### Community 5 - "ImagePicker.tsx"
Cohesion: 0.20
Nodes (18): StoredImage(), ImagePicker(), KEY_HELP, loadEmojiData(), attribution(), downloadImage(), ImageProvider, ImageResult (+10 more)

### Community 6 - "db.ts"
Cohesion: 0.10
Nodes (22): dexie, fake-indexeddb, vitest, buildWordCard(), NEW_STUDY_STATE, db, DeckScope, A (+14 more)

### Community 7 - "cx"
Cohesion: 0.11
Nodes (26): AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, batchStates(), collectBatches(), confirm() (+18 more)

### Community 8 - "data-schema.ts"
Cohesion: 0.11
Nodes (18): zod@^4.6.7, zod, CollocationSchema, EN_LEVELS, Example, ExampleSchema, LanguageSchema, LEVEL_RANK (+10 more)

### Community 9 - "useSettings"
Cohesion: 0.17
Nodes (29): react, CharReading, ChineseChars(), ChineseText(), HanVietLine(), PinyinFn, RadicalChips(), TONE_CLASS (+21 more)

### Community 10 - "validate.ts"
Cohesion: 0.15
Nodes (24): { ctx, zhRaw }, proposals, raws, cachedIds(), fileExists(), NORMALIZED_DIR, readJson(), Ctx (+16 more)

### Community 11 - "BulkMove.tsx"
Cohesion: 0.27
Nodes (12): dexie-react-hooks, defaultDeckTitle(), Deck, defaultDeckId(), kindOf(), MoveBar(), move(), Table (+4 more)

### Community 12 - "HandsFreePage.tsx"
Cohesion: 0.23
Nodes (13): FlipCard(), useDefaultLanguage(), sleep(), stopSpeaking(), HandsFreePage(), run(), stop(), Item (+5 more)

### Community 13 - "StatsPage.tsx"
Cohesion: 0.10
Nodes (40): ts-fsrs@^6.0.0, ts-fsrs, ProgressBar(), DialogueLine, ReviewLog, LevelInfo, levelInfo(), RANKS (+32 more)

### Community 14 - "HomePage.tsx"
Cohesion: 0.07
Nodes (57): Brand(), Layout(), NAV, ProgressCard(), SideLink(), Mascot(), MascotName, urls (+49 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "time.ts"
Cohesion: 0.14
Nodes (23): DailyCounts, planSession(), cardCosts(), counted(), countedMs(), DailyGoal, estimateSessionMinutes(), EXTRA_ROUND_SEC (+15 more)

### Community 17 - "BackupPage.tsx"
Cohesion: 0.09
Nodes (41): BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), chooseBackupDir(), DirHandle, filesToPrune(), folderBackupSupported() (+33 more)

### Community 18 - "OnboardingPage.tsx"
Cohesion: 0.12
Nodes (12): Card, cardPersonal(), deckAdapter, DEVICE_ONLY_APP, imageAdapter, isEmpty(), isFullCard(), OPTIONAL_FIELDS (+4 more)

### Community 19 - "chinese.ts"
Cohesion: 0.20
Nodes (19): pinyin-pro, erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin(), syllablesInSentence(), buildCandidates() (+11 more)

### Community 20 - "normalize.ts"
Cohesion: 0.18
Nodes (27): log(), readLines(), buildCedict(), buildChinese(), buildCvdictCompact(), buildEnglish(), CsvRow, cvKey() (+19 more)

### Community 21 - "images.ts"
Cohesion: 0.11
Nodes (37): Task 1: Game logic, Task 2: Hangman page and route, COLORS, Confetti(), allRevealed(), comboMultiplier(), guessLetter(), guessWord() (+29 more)

### Community 22 - "package.json"
Cohesion: 0.10
Nodes (25): devDependencies, csv-parse@^7.0.3, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, tsx@^4.23.15, @types/node@^26.6.6, @types/react@^19.3.0, @types/react-dom@^19.3.0 (+17 more)

### Community 23 - "lib/examples.ts"
Cohesion: 0.10
Nodes (30): now, countHanzi(), isHan(), adjForms(), ADJS, containsEnglishWord(), englishLemmaCandidates(), englishMatchPatterns() (+22 more)

### Community 24 - "LibraryPage.tsx"
Cohesion: 0.25
Nodes (15): DeckFilter(), SelectMark(), SelectToggle(), isThemeId(), CardLink(), LibraryPage(), matchesWordFilter(), NoData() (+7 more)

### Community 25 - "score.ts"
Cohesion: 0.17
Nodes (23): applyHintCap(), bestOfAlternatives(), CharPinyin, chineseNumber(), EN_ONES, EN_TENS, englishNumberWords(), NO_APOSTROPHE (+15 more)

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "spec.ts"
Cohesion: 0.11
Nodes (31): WordTarget, chooseDistractors(), DistractorCandidate, shuffle(), buildSentenceSpec(), buildSpec(), buildWordSpec(), cap() (+23 more)

### Community 28 - "PlacementQuiz.tsx"
Cohesion: 0.25
Nodes (12): PlacementPage, knownBands(), pickPlacementQuestions(), PlacementWord, words, wordsInBands(), applyPlacement(), PLACEMENT_BANDS (+4 more)

### Community 29 - "vite.config.ts"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 30 - "MatchGamePage.tsx"
Cohesion: 0.19
Nodes (13): Cách tiếp cận đã chọn, Mục đích, Thiết kế, Thiết kế: game Hangman tiếng Anh ("Mèo leo thang"), Để người làm tự quyết, MatchGamePage, playCorrect(), playWrong() (+5 more)

### Community 31 - "cx"
Cohesion: 0.19
Nodes (23): DiffView(), zhFont(), CopybookWord(), Card(), cx(), CustomExample(), RecentWords(), InboxWord() (+15 more)

### Community 32 - "SessionPage.tsx"
Cohesion: 0.10
Nodes (39): CharProgress, CharState, getCharProgress(), hanChars(), HandwritingMode, handwritingOn(), mark(), markTraced() (+31 more)

### Community 33 - "manage/store.ts"
Cohesion: 0.31
Nodes (13): inputClass, selectClass, SentenceEditor(), deleteDeck(), deleteSentenceCard(), deleteWord(), moveToDeck(), resetProgress() (+5 more)

### Community 34 - "WordComposer.tsx"
Cohesion: 0.17
Nodes (21): DeckSelect(), deckTitleOf(), ensureDefaultDeck(), readLast(), useDeckChoice(), clearComposerDraft(), ComposerDraft, loadComposerDraft() (+13 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "useSpeechCapture.ts"
Cohesion: 0.14
Nodes (14): createSilenceDetector(), SilenceEvent, SilenceOptions, run(), captureErrorMessage(), CaptureMode, CaptureStatus, RecognitionAlternative (+6 more)

### Community 37 - "comprehensible.ts"
Cohesion: 0.36
Nodes (9): companionContent(), refreshCompanions(), coveredByKnown(), easiest(), isComprehensible(), known, unknownWords(), ensureCompanionSentence() (+1 more)

### Community 38 - "plan.ts"
Cohesion: 0.39
Nodes (5): ManifestDeck, levelLadder(), ORDER, starterPlan(), decks

### Community 39 - "VocaMaster"
Cohesion: 0.14
Nodes (13): 10. Cấu trúc thư mục, 11. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Đồng bộ giữa các thiết bị (không bắt buộc), 6. Bắt câu (+5 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "Button"
Cohesion: 0.19
Nodes (22): hanzi-writer, lucide-react, Button(), CaptureGuide(), charDataLoader(), HandwritingPractice(), loadWriter(), strokeColors() (+14 more)

### Community 42 - "App.tsx"
Cohesion: 0.06
Nodes (40): react-router, ApiKeysPage, App(), BackupPage, DataDecksPage, DialoguePage, DialoguesPage, FreeSpeakingPage (+32 more)

### Community 43 - "ActiveClock"
Cohesion: 0.26
Nodes (4): ActiveClock, ACTIVITY, IDLE_GAP_MS, clockAt()

### Community 44 - "Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)"
Cohesion: 0.18
Nodes (10): EN A2 (20/1411), EN B1 (20/2445), EN B2 (20/2778), EN C1 (20/1064), Mẫu kiểm tra thủ công (20 mục/cấp, seed 42), ZH HSK1 (20/508), ZH HSK2 (20/752), ZH HSK3 (20/955) (+2 more)

### Community 45 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, data:enrich, data:fetch, data:normalize, data:validate, dev, preview (+3 more)

### Community 46 - "WordCard"
Cohesion: 0.10
Nodes (27): Global Constraints, Luyện viết chữ Hán Implementation Plan, Review Focus, Task 1: `pickWritingRound`, Task 2: `WritingPage` + route + link, SentenceCard, StudyState, WordCard (+19 more)

### Community 47 - "engine.ts"
Cohesion: 0.30
Nodes (4): onLocalChange(), SyncKind, SyncEngine, device()

### Community 48 - "importer.test.ts"
Cohesion: 0.14
Nodes (13): download(), main(), Source, SOURCES, ENRICHED_DIR, ensureDir(), parseArgs(), PUBLIC_DATA_DIR (+5 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 51 - "DataDecksPage.tsx"
Cohesion: 0.11
Nodes (37): LangMark(), buildSituationCards(), LinkableWord, linkKeywords(), SENTENCE_PERSONAL_FIELDS, SITUATION_TITLES, situationDeckId(), SituationFile (+29 more)

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - "sync/capture.ts"
Cohesion: 0.22
Nodes (5): captureMiddleware, ChangeListener, listeners, newUid(), TABLE_KIND

### Community 54 - "InboxPanel.tsx"
Cohesion: 0.19
Nodes (19): aiPatch(), AiWordInfo, emptyDraft(), prefillWord(), resolveEnglishBase(), run, swimming, tatoeba (+11 more)

### Community 55 - "Language"
Cohesion: 0.13
Nodes (19): Highlighted(), ImageRef, SentenceKeyword, gatherExamples(), norm(), PendingImage, LookupResult, Props (+11 more)

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 57 - "Hangman ("Mèo leo thang") Implementation Plan"
Cohesion: 0.40
Nodes (4): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Review Focus, Task 4: Final check

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 59 - "ai.ts"
Cohesion: 0.19
Nodes (18): @anthropic-ai/sdk, enrichWordWithAi(), toPinyin(), AiError, AiSentenceInfo, aiSentenceInfo(), AiSpeakingFeedback, aiSpeakingFeedback() (+10 more)

### Community 63 - "resume.ts"
Cohesion: 0.16
Nodes (17): CardType, QueueItem, ACTIVE_SESSION_KEY, chain, loadActiveSession(), peekActiveSession(), reconcile(), SavedSession (+9 more)

### Community 64 - "ladder.ts"
Cohesion: 0.12
Nodes (18): ExerciseResult, reviewCard(), scheduler(), schedulers, AnswerSignal, applyLadder(), CardCapabilities, EXERCISE_LABEL (+10 more)

### Community 65 - "settings.ts"
Cohesion: 0.18
Nodes (12): InlineImageKey(), submit(), TopicChoice, checkApiKey(), KeyName, LABEL, AppSettings, listeners (+4 more)

### Community 66 - "TopicDetailPage.tsx"
Cohesion: 0.07
Nodes (53): Task 3: Entry points, isCompanionDeck(), Kbd(), Outcome, TopicBanner(), isNewWord(), isStudyable(), TopicScope (+45 more)

### Community 67 - "Importers.tsx"
Cohesion: 0.15
Nodes (17): AddPage, ToastMessage, useToast(), BulkWords(), Candidate, CandidateList(), inboxCount(), OCR_LANGS (+9 more)

### Community 68 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 69 - "add/store.ts"
Cohesion: 0.24
Nodes (12): Register, addInboxSentence(), ensureDeck(), refreshCount(), saveUserWord(), SentenceEdits, SuggestableField, SuggestSource (+4 more)

### Community 70 - "SpeechNotice.tsx"
Cohesion: 0.60
Nodes (5): HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice()

### Community 71 - "engine.ts"
Cohesion: 0.17
Nodes (10): SyncDB, diff(), Dirty, lastTouched(), SyncItem, ADAPTERS, KIND_ORDER, Personal (+2 more)

### Community 72 - "ShareReceiverPage.tsx"
Cohesion: 0.42
Nodes (9): SentenceSource, addCaptured(), QuickAdd(), bookmarkletCode(), captureLanguage(), cleanCaptured(), isSingleWord(), splitSentences() (+1 more)

### Community 73 - "VocaDB"
Cohesion: 0.20
Nodes (6): VocaDB, Dialogue, Setting, StoredImage, SyncSeen, KindAdapter

### Community 74 - "allowScripts"
Cohesion: 0.67
Nodes (3): allowScripts, esbuild@0.28.2, tesseract.js

### Community 75 - "ui.tsx"
Cohesion: 0.31
Nodes (7): StickyActions(), useIsMobile(), Variant, VARIANTS, shortMeaning(), splitKnown(), WordGloss()

### Community 76 - "emoji.ts"
Cohesion: 0.32
Nodes (5): EmojiData, emojiKeywords(), STOP, suggestEmojis(), data

### Community 77 - "queue.ts"
Cohesion: 0.73
Nodes (4): buildQueue(), mixByRatio(), reinsertOffset(), spread()

## Knowledge Gaps
- **1 isolated node(s):** `./tsconfig.app.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 436 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Language` connect `Language` to `dictionary.ts`, `study/store.ts`, `SettingsPage.tsx`, `db.ts`, `cx`, `data-schema.ts`, `useSettings`, `validate.ts`, `BulkMove.tsx`, `HandsFreePage.tsx`, `StatsPage.tsx`, `BackupPage.tsx`, `images.ts`, `lib/examples.ts`, `LibraryPage.tsx`, `score.ts`, `spec.ts`, `MatchGamePage.tsx`, `cx`, `SessionPage.tsx`, `manage/store.ts`, `WordComposer.tsx`, `useSpeechCapture.ts`, `comprehensible.ts`, `plan.ts`, `Button`, `WordCard`, `DataDecksPage.tsx`, `InboxPanel.tsx`, `ai.ts`, `settings.ts`, `TopicDetailPage.tsx`, `Importers.tsx`, `add/store.ts`, `SpeechNotice.tsx`, `ShareReceiverPage.tsx`, `VocaDB`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `study/store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1425287356321839 - nodes in this community are weakly interconnected._
- **Why does `cx()` connect `cx` to `SettingsPage.tsx`, `ImagePicker.tsx`, `useSettings`, `BulkMove.tsx`, `HandsFreePage.tsx`, `StatsPage.tsx`, `HomePage.tsx`, `BackupPage.tsx`, `images.ts`, `LibraryPage.tsx`, `PlacementQuiz.tsx`, `MatchGamePage.tsx`, `SessionPage.tsx`, `manage/store.ts`, `WordComposer.tsx`, `Button`, `WordCard`, `DataDecksPage.tsx`, `InboxPanel.tsx`, `ladder.ts`, `settings.ts`, `TopicDetailPage.tsx`, `Importers.tsx`, `SpeechNotice.tsx`, `ShareReceiverPage.tsx`, `ui.tsx`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Why does `react` connect `useSettings` to `dependencies`, `SettingsPage.tsx`, `ImagePicker.tsx`, `BulkMove.tsx`, `HandsFreePage.tsx`, `StatsPage.tsx`, `HomePage.tsx`, `BackupPage.tsx`, `images.ts`, `package.json`, `LibraryPage.tsx`, `PlacementQuiz.tsx`, `MatchGamePage.tsx`, `cx`, `SessionPage.tsx`, `manage/store.ts`, `WordComposer.tsx`, `useSpeechCapture.ts`, `Button`, `App.tsx`, `ActiveClock`, `WordCard`, `main.tsx`, `DataDecksPage.tsx`, `InboxPanel.tsx`, `settings.ts`, `TopicDetailPage.tsx`, `Importers.tsx`, `SpeechNotice.tsx`, `ShareReceiverPage.tsx`, `ui.tsx`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Should `SettingsPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08022598870056497 - nodes in this community are weakly interconnected._
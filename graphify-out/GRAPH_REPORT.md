# Graph Report - vol_app  (2026-12-02)

## Corpus Check
- 696 files · ~4,836,715 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 15 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 1663 nodes · 5742 edges · 77 communities (73 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 62 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6d148f46`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Button
- prefill.ts
- study/store.ts
- dependencies
- SettingsPage.tsx
- LibraryPage.tsx
- DataDecksPage.tsx
- cx
- InboxPanel.tsx
- data-schema.ts
- validate.ts
- LibraryPage.tsx
- FreeSpeakingPage.tsx
- StatsPage.tsx
- resilience.test.ts
- tools
- themes.ts
- BackupPage.tsx
- OnboardingPage.tsx
- chinese.ts
- normalize.ts
- images.ts
- package.json
- lib/examples.ts
- score.ts
- Exercises.tsx
- compilerOptions
- spec.ts
- Importers.tsx
- vite.config.ts
- Card
- useSpeechCapture.ts
- SessionPage
- types.ts
- db
- compilerOptions
- SpeechPractice.tsx
- SpeechNotice.tsx
- WordComposer.tsx
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- cx
- App.tsx
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- Exercises.tsx
- engine.ts
- Button
- extras
- Layout.tsx
- ui.tsx
- reminder-sw.js
- db.ts
- backup.ts
- WordComposer.tsx
- Rà soát câu ví dụ (cập nhật 2026-11-15)
- react
- vercel.json
- update.test.ts
- tsconfig.json
- CLAUDE.md
- dev-entrypoint.sh
- useStudyReminder.ts
- ladder.ts
- main.tsx
- LearnPage.tsx
- ShareReceiverPage.tsx
- tsconfig.test.json
- legacyRoutes.ts
- LookupProvider.tsx
- package.json
- engine.test.ts
- findKeywordSpan
- SpeechNotice.tsx
- queue.ts
- allowScripts

## God Nodes (most connected - your core abstractions)
1. `cx()` - 147 edges
2. `Button()` - 98 edges
3. `Card()` - 78 edges
4. `useSettings()` - 71 edges
5. `Language` - 70 edges
6. `SessionPage()` - 61 edges
7. `react` - 59 edges
8. `vitest` - 55 edges
9. `db` - 51 edges
10. `lucide-react` - 50 edges

## Surprising Connections (you probably didn't know these)
- `Task 1: Game logic` --references--> `WordCard`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/db/types.ts
- `Task 2: Hangman page and route` --references--> `MatchGamePage()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/pages/MatchGamePage.tsx
- `Task 1: Game logic` --references--> `meaningOf()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/features/study/spec.ts
- `Thiết kế` --references--> `useSpeak()`  [INFERRED]
  docs/superpowers/specs/2026-11-30-hangman-design.md → src/hooks/useSpeak.ts
- `Task 3: Entry points` --references--> `ModeGroup()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/pages/LearnPage.tsx

## Import Cycles
- None detected.

## Communities (77 total, 4 thin omitted)

### Community 0 - "Button"
Cohesion: 0.19
Nodes (20): SyncPhase, EmailLoginForm(), PHASE_LABEL, SyncPanel(), Shell(), SyncNudge(), SyncWelcome(), useSyncNudge() (+12 more)

### Community 1 - "prefill.ts"
Cohesion: 0.12
Nodes (26): vitest, aiPatch(), AiWordInfo, emptyDraft(), prefillWord(), resolveEnglishBase(), run, swimming (+18 more)

### Community 2 - "study/store.ts"
Cohesion: 0.11
Nodes (38): LadderLevel, coveredByKnown(), easiest(), isComprehensible(), known, unknownWords(), LadderResult, RANK (+30 more)

### Community 3 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, @anthropic-ai/sdk@^1.3.0, dexie@^4.4.7, dexie-cloud-addon@^4.4.16, dexie-react-hooks@^4.4.0, emojilib@^4.0.3, hanzi-writer@^3.7.3, lucide-react@^1.64.0 (+11 more)

### Community 4 - "SettingsPage.tsx"
Cohesion: 0.09
Nodes (45): SettingsPage, newCardsForMinutes(), useSpeak(), canSpeak(), effectiveRate(), hasVoice(), isRoboticVoice(), listVoices() (+37 more)

### Community 5 - "LibraryPage.tsx"
Cohesion: 0.09
Nodes (46): StoredImage(), defaultDeckTitle(), ImageRef, ImagePicker(), KEY_HELP, PendingImage, defaultDeckId(), kindOf() (+38 more)

### Community 6 - "DataDecksPage.tsx"
Cohesion: 0.19
Nodes (20): buildSituationCards(), situationDeckId(), deckTitle(), importSituations(), importWordDeck(), loadManifest(), wordDeckId(), applyPlacement() (+12 more)

### Community 7 - "cx"
Cohesion: 0.11
Nodes (26): AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, batchStates(), collectBatches(), confirm() (+18 more)

### Community 8 - "InboxPanel.tsx"
Cohesion: 0.19
Nodes (18): @anthropic-ai/sdk, enrichWordWithAi(), toPinyin(), AiError, AiSentenceInfo, aiSentenceInfo(), AiSpeakingFeedback, aiSpeakingFeedback() (+10 more)

### Community 9 - "data-schema.ts"
Cohesion: 0.10
Nodes (20): zod@^4.6.7, zod, TatoebaData, CollocationSchema, EN_LEVELS, Example, ExampleSchema, LanguageSchema (+12 more)

### Community 10 - "validate.ts"
Cohesion: 0.10
Nodes (35): { ctx, zhRaw }, proposals, raws, cachedIds(), download(), main(), Source, SOURCES (+27 more)

### Community 11 - "LibraryPage.tsx"
Cohesion: 0.16
Nodes (20): SITUATION_TITLES, DeckFilter(), SelectMark(), SelectToggle(), CardStatus, LEECH_LAPSES, sentenceStatus(), STATUS_LABEL (+12 more)

### Community 12 - "FreeSpeakingPage.tsx"
Cohesion: 0.23
Nodes (12): FreeSpeakingPage, MatchGamePage, meaningOf(), defaultLanguage(), useDefaultLanguage(), candidateWords(), FeedbackCard(), FreeSpeakingPage() (+4 more)

### Community 13 - "StatsPage.tsx"
Cohesion: 0.06
Nodes (65): DayStamp(), RankSeal(), XpBar(), Ring(), ReviewLog, LevelInfo, levelInfo(), RANKS (+57 more)

### Community 14 - "resilience.test.ts"
Cohesion: 0.11
Nodes (19): food, put(), ACTIVE_SESSION_KEY, chain, clearActiveSession(), dayOf(), enqueue(), loadActiveSession() (+11 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "themes.ts"
Cohesion: 0.11
Nodes (19): TopicScope, THEME_OVERRIDES, ThemeStats, LABEL_THEME, byId, data, FILES, Theme (+11 more)

### Community 17 - "BackupPage.tsx"
Cohesion: 0.17
Nodes (20): BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), chooseBackupDir(), DirHandle, filesToPrune(), folderBackupSupported() (+12 more)

### Community 18 - "OnboardingPage.tsx"
Cohesion: 0.10
Nodes (20): diff(), Dirty, SyncItem, ADAPTERS, Card, cardPersonal(), deckAdapter, DEVICE_ONLY_APP (+12 more)

### Community 19 - "chinese.ts"
Cohesion: 0.36
Nodes (9): applyTone(), containsChineseWord(), MARK_TO_TONE, numericToMarks(), segmentChinese(), splitTone(), TONE_MARKS, toneVariants() (+1 more)

### Community 20 - "normalize.ts"
Cohesion: 0.15
Nodes (33): log(), readLines(), erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin(), syllablesInSentence() (+25 more)

### Community 21 - "images.ts"
Cohesion: 0.07
Nodes (56): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Review Focus, Task 1: Game logic, Task 2: Hangman page and route, Task 3: Entry points, Task 4: Final check, Cách tiếp cận đã chọn (+48 more)

### Community 22 - "package.json"
Cohesion: 0.12
Nodes (17): devDependencies, csv-parse@^7.0.3, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, @types/react@^19.3.0, @types/react-dom@^19.3.0, @types/unbzip2-stream@^1.4.3, typescript@^7.0.2 (+9 more)

### Community 23 - "lib/examples.ts"
Cohesion: 0.11
Nodes (31): check(), countHanzi(), isHan(), adjForms(), ADJS, containsEnglishWord(), englishMatchPatterns(), englishWordForms() (+23 more)

### Community 24 - "score.ts"
Cohesion: 0.22
Nodes (19): EN_ONES, EN_TENS, NO_APOSTROPHE, normalizeSpokenChinese(), normalizeSpokenEnglish(), scoreSpeech(), SpeechScore, alignmentScore() (+11 more)

### Community 25 - "Exercises.tsx"
Cohesion: 0.17
Nodes (27): CharReading, ChineseChars(), ChineseText(), HanVietLine(), loadPinyin(), PinyinFn, RadicalChips(), TONE_CLASS (+19 more)

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "spec.ts"
Cohesion: 0.14
Nodes (25): chooseDistractors(), DistractorCandidate, shuffle(), buildSentenceSpec(), buildSpec(), buildWordSpec(), cap(), capabilities() (+17 more)

### Community 28 - "Importers.tsx"
Cohesion: 0.22
Nodes (7): importWordsCsv(), Candidate, OCR_LANGS, DetectedLanguage, detectLanguage(), parseSubtitles(), SubtitleCue

### Community 29 - "vite.config.ts"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 30 - "Card"
Cohesion: 0.23
Nodes (15): useToast(), Card(), setDeckEnabled(), CaptureGuide(), CandidateList(), inboxCount(), OcrImport(), SubtitleImport() (+7 more)

### Community 31 - "useSpeechCapture.ts"
Cohesion: 0.14
Nodes (14): createSilenceDetector(), SilenceEvent, SilenceOptions, run(), captureErrorMessage(), CaptureMode, CaptureStatus, RecognitionAlternative (+6 more)

### Community 32 - "SessionPage"
Cohesion: 0.18
Nodes (19): learn(), CharProgress, CharState, getCharProgress(), hanChars(), HandwritingMode, handwritingOn(), mark() (+11 more)

### Community 33 - "types.ts"
Cohesion: 0.11
Nodes (29): buildWordCard(), companionContent(), LinkableWord, linkKeywords(), SENTENCE_PERSONAL_FIELDS, SituationFile, SituationFileSchema, SituationSentenceSchema (+21 more)

### Community 34 - "db"
Cohesion: 0.22
Nodes (14): fake-indexeddb, db, DeckScope, deckScope(), isCompanionDeck(), foundationFits(), enabledWords(), foundationWords() (+6 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "SpeechPractice.tsx"
Cohesion: 0.19
Nodes (15): pinyin-pro, applyHintCap(), bestOfAlternatives(), CharPinyin, chineseNumber(), englishNumberWords(), ratingFromSpeech(), speechHint() (+7 more)

### Community 37 - "SpeechNotice.tsx"
Cohesion: 0.18
Nodes (13): errText(), initSync(), listeners, logout(), restore(), setStatus(), start(), status (+5 more)

### Community 38 - "WordComposer.tsx"
Cohesion: 0.15
Nodes (24): Register, SentenceSource, addInboxSentence(), approveSentence(), deleteSentence(), ensureDeck(), findExistingWordOrLemma(), knownWordsIn() (+16 more)

### Community 39 - "VocaMaster"
Cohesion: 0.14
Nodes (13): 10. Cấu trúc thư mục, 11. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Đồng bộ giữa các thiết bị (không bắt buộc), 6. Bắt câu (+5 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "cx"
Cohesion: 0.16
Nodes (24): HandsFreePage, DiffView(), zhFont(), FlipCard(), LangMark(), cx(), RecentWords(), AudioButton() (+16 more)

### Community 42 - "App.tsx"
Cohesion: 0.09
Nodes (25): AddPage, ApiKeysPage, App(), BackupPage, DataDecksPage, DialoguePage, DialoguesPage, HangmanPage (+17 more)

### Community 43 - "ActiveClock"
Cohesion: 0.24
Nodes (5): ActiveClock, ACTIVITY, IDLE_GAP_MS, clockAt(), useActiveClock()

### Community 44 - "Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)"
Cohesion: 0.18
Nodes (10): EN A2 (20/1411), EN B1 (20/2445), EN B2 (20/2778), EN C1 (20/1064), Mẫu kiểm tra thủ công (20 mục/cấp, seed 42), ZH HSK1 (20/508), ZH HSK2 (20/752), ZH HSK3 (20/955) (+2 more)

### Community 45 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, data:enrich, data:fetch, data:normalize, data:validate, dev, preview (+3 more)

### Community 46 - "Exercises.tsx"
Cohesion: 0.16
Nodes (17): WordTarget, BaseProps, ExerciseResult, REGISTER, ExerciseKind, Rating, Current, ChoiceSpec (+9 more)

### Community 47 - "engine.ts"
Cohesion: 0.15
Nodes (6): onLocalChange(), SyncKind, lastTouched(), SyncEngine, device(), KindAdapter

### Community 48 - "Button"
Cohesion: 0.27
Nodes (13): hanzi-writer, Button(), charDataLoader(), HandwritingPractice(), loadWriter(), strokeColors(), StrokeOrder(), WriterCtor (+5 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "Layout.tsx"
Cohesion: 0.24
Nodes (14): Brand(), Layout(), NAV, ProgressCard(), SideLink(), StreakFlame(), shouldNudgeBackup(), AutoBackupBanner() (+6 more)

### Community 51 - "ui.tsx"
Cohesion: 0.10
Nodes (32): dexie-react-hooks, lucide-react, react, react-router, GuidePage, SourcesPage, ToastMessage, inputClass (+24 more)

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - "db.ts"
Cohesion: 0.18
Nodes (12): dexie, VocaDB, Deck, Dialogue, Setting, StoredImage, SyncSeen, captureMiddleware (+4 more)

### Community 54 - "backup.ts"
Cohesion: 0.15
Nodes (17): BACKUP_FORMAT, BACKUP_VERSION, BackupFile, blobToDataUrl(), dataUrlToBlob(), DATE_KEYS, exportBackup(), importBackup() (+9 more)

### Community 55 - "WordComposer.tsx"
Cohesion: 0.16
Nodes (18): clearComposerDraft(), ComposerDraft, loadComposerDraft(), saveComposerDraft(), ExampleOption, gatherExamples(), norm(), now (+10 more)

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 57 - "react"
Cohesion: 0.27
Nodes (10): knownBands(), pickPlacementQuestions(), PlacementWord, words, wordsInBands(), PLACEMENT_BANDS, PlacementOutcome, PlacementQuiz() (+2 more)

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 59 - "update.test.ts"
Cohesion: 0.25
Nodes (8): A, apple(), B, importWith(), meta, P, pear(), zhMeta

### Community 63 - "useStudyReminder.ts"
Cohesion: 0.28
Nodes (14): buildIcs(), isReminderDue(), localDayKey(), pad(), parseTime(), ReminderSettings(), toggle(), checkNow() (+6 more)

### Community 64 - "ladder.ts"
Cohesion: 0.08
Nodes (33): CardType, XP_CORRECT, XP_WRONG, isShortTerm(), reviewCard(), scheduler(), schedulers, decodeItems() (+25 more)

### Community 66 - "LearnPage.tsx"
Cohesion: 0.13
Nodes (29): EmptyState(), ProgressBar(), Kbd(), SessionDone(), TopicBanner(), DailyCounts, parseTopicScope(), topicDetailHref() (+21 more)

### Community 67 - "ShareReceiverPage.tsx"
Cohesion: 0.37
Nodes (8): addCaptured(), QuickAdd(), bookmarkletCode(), captureLanguage(), cleanCaptured(), isSingleWord(), splitSentences(), ShareReceiverPage()

### Community 68 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 69 - "legacyRoutes.ts"
Cohesion: 0.33
Nodes (5): HASHES, KEYS, legacyUrl(), PATHS, VALUES

### Community 70 - "LookupProvider.tsx"
Cohesion: 0.35
Nodes (10): DeckSelect(), deckTitleOf(), ensureDefaultDeck(), readLast(), useDeckChoice(), userWordDeck(), BulkWords(), LookupContext (+2 more)

### Community 71 - "package.json"
Cohesion: 0.18
Nodes (10): ts-fsrs@^6.0.0, tsx@^4.23.15, @types/node@^26.6.6, name, private, type, version, ts-fsrs (+2 more)

### Community 72 - "engine.test.ts"
Cohesion: 0.24
Nodes (5): NEW_STUDY_STATE, Fetcher, opened, needsImport(), missingBuiltinDecks()

### Community 73 - "findKeywordSpan"
Cohesion: 0.43
Nodes (5): Highlighted(), escapeRegExp(), findKeywordSpan(), Span, splitBySpans()

### Community 74 - "SpeechNotice.tsx"
Cohesion: 0.60
Nodes (5): HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice()

### Community 75 - "queue.ts"
Cohesion: 0.73
Nodes (4): buildQueue(), mixByRatio(), reinsertOffset(), spread()

### Community 76 - "allowScripts"
Cohesion: 0.67
Nodes (3): allowScripts, esbuild@0.28.2, tesseract.js

## Knowledge Gaps
- **1 isolated node(s):** `./tsconfig.app.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 427 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Language` connect `types.ts` to `prefill.ts`, `study/store.ts`, `SettingsPage.tsx`, `LibraryPage.tsx`, `DataDecksPage.tsx`, `cx`, `InboxPanel.tsx`, `data-schema.ts`, `validate.ts`, `LibraryPage.tsx`, `FreeSpeakingPage.tsx`, `themes.ts`, `images.ts`, `lib/examples.ts`, `score.ts`, `Exercises.tsx`, `spec.ts`, `Importers.tsx`, `useSpeechCapture.ts`, `db`, `SpeechPractice.tsx`, `WordComposer.tsx`, `cx`, `Exercises.tsx`, `ui.tsx`, `db.ts`, `backup.ts`, `WordComposer.tsx`, `ladder.ts`, `LearnPage.tsx`, `ShareReceiverPage.tsx`, `LookupProvider.tsx`, `engine.test.ts`, `findKeywordSpan`, `SpeechNotice.tsx`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `prefill.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11931818181818182 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `prefill.ts` to `study/store.ts`, `SettingsPage.tsx`, `LibraryPage.tsx`, `LibraryPage.tsx`, `FreeSpeakingPage.tsx`, `StatsPage.tsx`, `resilience.test.ts`, `themes.ts`, `BackupPage.tsx`, `chinese.ts`, `normalize.ts`, `images.ts`, `package.json`, `lib/examples.ts`, `score.ts`, `spec.ts`, `Importers.tsx`, `useSpeechCapture.ts`, `SessionPage`, `types.ts`, `db`, `SpeechPractice.tsx`, `WordComposer.tsx`, `ActiveClock`, `db.ts`, `backup.ts`, `WordComposer.tsx`, `react`, `update.test.ts`, `useStudyReminder.ts`, `ladder.ts`, `ShareReceiverPage.tsx`, `legacyRoutes.ts`, `package.json`, `engine.test.ts`, `findKeywordSpan`, `queue.ts`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Should `study/store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10520487264673312 - nodes in this community are weakly interconnected._
- **Why does `cx()` connect `cx` to `Button`, `SettingsPage.tsx`, `LibraryPage.tsx`, `DataDecksPage.tsx`, `LibraryPage.tsx`, `FreeSpeakingPage.tsx`, `StatsPage.tsx`, `BackupPage.tsx`, `images.ts`, `Exercises.tsx`, `Importers.tsx`, `Card`, `SpeechPractice.tsx`, `WordComposer.tsx`, `App.tsx`, `Exercises.tsx`, `Button`, `Layout.tsx`, `ui.tsx`, `WordComposer.tsx`, `useStudyReminder.ts`, `ladder.ts`, `LearnPage.tsx`, `ShareReceiverPage.tsx`, `LookupProvider.tsx`, `SpeechNotice.tsx`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
# Graph Report - vocamaster  (2026-12-18)

## Corpus Check
- 731 files · ~4,897,884 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 2121 nodes · 7213 edges · 91 communities (86 shown, 5 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 74 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `caa46d34`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- add/store.ts
- HomePage.tsx
- LibraryPage.tsx
- dependencies
- db/types.ts
- SettingsPage.tsx
- SyncEngine
- SessionPage.tsx
- JourneyPage.tsx
- Card
- getDailyCounts
- WordEditor.tsx
- useSpeechCapture.ts
- vitest
- scripts/enrich.ts
- tools
- TopicDetailPage.tsx
- Button
- kinds.ts
- validate.ts
- normalize.ts
- dictionary.ts
- devDependencies
- cloud.ts
- ai.ts
- useProgress.ts
- compilerOptions
- spec.ts
- Exercises.tsx
- ui.tsx
- hangman.ts
- resilience.test.ts
- data-schema.ts
- ImagePicker.tsx
- english.ts
- compilerOptions
- DictationPage.tsx
- cx
- DataDecksPage.tsx
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- db/types.ts
- ShareReceiverPage.tsx
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- backup.ts
- importer.ts
- fsrs.ts
- extras
- chinese.ts
- grade.ts
- reminder-sw.js
- BackupPage.tsx
- DictationPage.tsx
- ImagePicker.tsx
- Rà soát câu ví dụ (cập nhật 2026-11-15)
- YouTubeTab.tsx
- vercel.json
- db.ts
- tsconfig.json
- CLAUDE.md
- dev-entrypoint.sh
- charProgress.ts
- update.test.ts
- legacyRoutes.ts
- cx
- vite.config.ts
- tsconfig.test.json
- Thiết kế: game Hangman tiếng Anh ("Mèo leo thang")
- lessons-data.test.ts
- dictation/store.ts
- stats.ts
- fsrs.ts
- package.json
- PlacementQuiz.tsx
- answers.ts
- transcript.ts
- 2026-12-06-hanzi-writing-design.md
- StatsPage.tsx
- ladder.ts
- dictation/types.ts
- TopicDetailPage.tsx
- WordComposer.tsx
- videoPlayer.ts
- starter.ts
- check
- LearnPage.tsx
- ExerciseKind
- SpeechNotice.tsx
- fake-indexeddb

## God Nodes (most connected - your core abstractions)
1. `cx()` - 174 edges
2. `Button()` - 113 edges
3. `Card()` - 86 edges
4. `useSettings()` - 80 edges
5. `Language` - 75 edges
6. `vitest` - 67 edges
7. `react` - 65 edges
8. `SessionPage()` - 59 edges
9. `db` - 54 edges
10. `lucide-react` - 54 edges

## Surprising Connections (you probably didn't know these)
- `Task 1: Game logic` --references--> `WordCard`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/db/types.ts
- `Task 1: Game logic` --references--> `meaningOf()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/features/study/spec.ts
- `Task 2: Hangman page and route` --references--> `posLabel()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/lib/pos.ts
- `Task 2: Hangman page and route` --references--> `guessWord()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/features/games/hangman.ts
- `Task 2: Hangman page and route` --references--> `pickRound()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/features/games/hangman.ts

## Import Cycles
- 2-file cycle: `src/components/Mascot.tsx -> src/components/ui.tsx -> src/components/Mascot.tsx`

## Communities (91 total, 5 thin omitted)

### Community 0 - "add/store.ts"
Cohesion: 0.13
Nodes (29): defaultDeckTitle(), Register, SentenceSource, DeckSelect(), deckTitleOf(), ensureDefaultDeck(), readLast(), useDeckChoice() (+21 more)

### Community 1 - "HomePage.tsx"
Cohesion: 0.09
Nodes (47): Brand(), Layout(), NAV, ProgressCard(), SideLink(), MascotName, DayStamp(), RankSeal() (+39 more)

### Community 2 - "LibraryPage.tsx"
Cohesion: 0.14
Nodes (21): CardType, CardCapabilities, QueueItem, ACTIVE_SESSION_KEY, chain, clearActiveSession(), dayOf(), enqueue() (+13 more)

### Community 3 - "dependencies"
Cohesion: 0.12
Nodes (16): dependencies, @anthropic-ai/sdk@^1.3.0, dexie@^4.4.7, dexie-cloud-addon@^4.4.16, dexie-react-hooks@^4.4.0, emojilib@^4.0.3, hanzi-writer@^3.7.3, lucide-react@^1.64.0 (+8 more)

### Community 4 - "db/types.ts"
Cohesion: 0.11
Nodes (23): Highlighted(), SITUATION_TITLES, SituationFile, SituationSentenceSchema, USER_FIELDS, Dialogue, DialogueLine, SentenceCard (+15 more)

### Community 5 - "SettingsPage.tsx"
Cohesion: 0.11
Nodes (39): HandsFreePage, FlipCard(), altVoice(), canSpeak(), effectiveRate(), hasVoice(), isRoboticVoice(), listVoices() (+31 more)

### Community 6 - "SyncEngine"
Cohesion: 0.19
Nodes (4): SyncKind, lastTouched(), SyncEngine, KindAdapter

### Community 7 - "SessionPage.tsx"
Cohesion: 0.16
Nodes (18): StickyActions(), useIsMobile(), decodeItems(), audioOf(), CardHeader(), Feedback(), Pools, PracticeDone() (+10 more)

### Community 8 - "JourneyPage.tsx"
Cohesion: 0.08
Nodes (63): bossHp(), bossStars(), catReply(), chainQuestion(), chainStart(), choiceCount(), continuations(), CONTRAST (+55 more)

### Community 9 - "Card"
Cohesion: 0.13
Nodes (19): Global Constraints, Luyện viết chữ Hán Implementation Plan, Review Focus, Task 1: `pickWritingRound`, Task 2: `WritingPage` + route + link, WordCard, exampleFor(), hanCount() (+11 more)

### Community 10 - "getDailyCounts"
Cohesion: 0.07
Nodes (44): ts-fsrs@^6.0.0, ts-fsrs, learn(), byRisk(), dailyReviewCapacity(), forgetRisk(), isComeback(), RAMP (+36 more)

### Community 11 - "WordEditor.tsx"
Cohesion: 0.20
Nodes (16): SentenceEditor(), deleteDeck(), deleteSentenceCard(), deleteWord(), moveCardsToDeck(), moveToDeck(), resetProgress(), draft (+8 more)

### Community 12 - "useSpeechCapture.ts"
Cohesion: 0.14
Nodes (14): createSilenceDetector(), SilenceEvent, SilenceOptions, run(), captureErrorMessage(), CaptureMode, CaptureStatus, RecognitionAlternative (+6 more)

### Community 13 - "vitest"
Cohesion: 0.21
Nodes (14): vitest, LevelInfo, levelInfo(), RANKS, totalXp(), XP_CORRECT, XP_WRONG, xpForLevel() (+6 more)

### Community 14 - "scripts/enrich.ts"
Cohesion: 0.12
Nodes (25): AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, batchStates(), collectBatches(), confirm() (+17 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "TopicDetailPage.tsx"
Cohesion: 0.15
Nodes (19): cardCosts(), counted(), countedMs(), DailyGoal, estimateSessionMinutes(), EXTRA_ROUND_SEC, forgetRate(), Log (+11 more)

### Community 17 - "Button"
Cohesion: 0.15
Nodes (22): applyHintCap(), bestOfAlternatives(), CharPinyin, chineseNumber(), EN_ONES, EN_TENS, englishNumberWords(), NO_APOSTROPHE (+14 more)

### Community 18 - "kinds.ts"
Cohesion: 0.09
Nodes (23): diff(), Card, cardAdapter(), table(), cardPersonal(), deckAdapter, DEVICE_ONLY_APP, DICTATION_FIELDS (+15 more)

### Community 19 - "validate.ts"
Cohesion: 0.09
Nodes (36): { ctx, zhRaw }, proposals, raws, cachedIds(), EnrichCacheFile, EnrichedItem, download(), main() (+28 more)

### Community 20 - "normalize.ts"
Cohesion: 0.17
Nodes (28): log(), readLines(), buildCedict(), buildChinese(), buildCvdictCompact(), buildEnglish(), CsvRow, cvKey() (+20 more)

### Community 21 - "dictionary.ts"
Cohesion: 0.09
Nodes (34): enrichWordWithAi(), aiPatch(), AiWordInfo, emptyDraft(), prefillWord(), resolveEnglishBase(), run, swimming (+26 more)

### Community 22 - "devDependencies"
Cohesion: 0.12
Nodes (16): devDependencies, tailwindcss@^4.3.3, tsx@^4.23.15, @types/react@^19.3.0, @types/react-dom@^19.3.0, @types/unbzip2-stream@^1.4.3, typescript@^7.0.2, unbzip2-stream@^1.4.3 (+8 more)

### Community 23 - "cloud.ts"
Cohesion: 0.12
Nodes (22): loadManifest(), errText(), initSync(), listeners, logout(), restore(), setStatus(), start() (+14 more)

### Community 24 - "ai.ts"
Cohesion: 0.11
Nodes (28): dexie-react-hooks, lucide-react, react, react-router, GuidePage, SourcesPage, ChineseText(), PinyinFn (+20 more)

### Community 25 - "useProgress.ts"
Cohesion: 0.11
Nodes (18): LadderLevel, AnswerSignal, applyLadder(), availableExercises(), EXERCISE_LABEL, FAST_MS, LADDER_LABEL, LadderResult (+10 more)

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "spec.ts"
Cohesion: 0.13
Nodes (28): buildSentenceSpec(), buildSpec(), buildWordSpec(), cap(), capabilities(), choice(), ChoiceOption, ChoiceSpec (+20 more)

### Community 28 - "Exercises.tsx"
Cohesion: 0.08
Nodes (50): hanzi-writer, CharReading, ChineseChars(), HanVietLine(), RadicalChips(), TONE_CLASS, useCharReadings(), ViReading() (+42 more)

### Community 29 - "ui.tsx"
Cohesion: 0.08
Nodes (24): react-dom@^19.3.1, react-dom, AddPage, App(), BackupPage, DataDecksPage, DictationLessonPage, DictationPage (+16 more)

### Community 30 - "hangman.ts"
Cohesion: 0.13
Nodes (33): Task 1: Game logic, COLORS, Confetti(), allRevealed(), comboMultiplier(), guessLetter(), guessWord(), Hint (+25 more)

### Community 31 - "resilience.test.ts"
Cohesion: 0.09
Nodes (24): db, DeckScope, deckScope(), DeckFilter(), SelectMark(), SelectToggle(), CardStatus, isLeech() (+16 more)

### Community 32 - "data-schema.ts"
Cohesion: 0.07
Nodes (25): zod@^4.6.7, zod, LABEL_THEME, byId, data, FILES, appLevel(), CollocationSchema (+17 more)

### Community 33 - "ImagePicker.tsx"
Cohesion: 0.10
Nodes (34): @anthropic-ai/sdk, ApiKeysPage, InlineImageKey(), submit(), AI_PROVIDERS, AiError, AiProvider, AiSentenceInfo (+26 more)

### Community 34 - "english.ts"
Cohesion: 0.14
Nodes (22): applyTone(), containsChineseWord(), countHanzi(), MARK_TO_TONE, numericToMarks(), segmentChinese(), splitTone(), TONE_MARKS (+14 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "DictationPage.tsx"
Cohesion: 0.16
Nodes (15): Mascot(), urls, formatDuration(), levelSuggestion(), isSnoozed(), usableProgress(), KIND_SHORT, DictationPage() (+7 more)

### Community 37 - "cx"
Cohesion: 0.15
Nodes (36): DiffView(), zhFont(), Badge(), Button(), cx(), approveSentence(), deleteSentence(), findExistingWordOrLemma() (+28 more)

### Community 38 - "DataDecksPage.tsx"
Cohesion: 0.14
Nodes (32): LangMark(), buildSituationCards(), situationDeckId(), deckTitle(), importSituations(), importWordDeck(), Manifest, setDeckEnabled() (+24 more)

### Community 39 - "VocaMaster"
Cohesion: 0.14
Nodes (13): 10. Cấu trúc thư mục, 11. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Đồng bộ giữa các thiết bị (không bắt buộc), 6. Bắt câu (+5 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "db/types.ts"
Cohesion: 0.12
Nodes (20): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Review Focus, Task 2: Hangman page and route, Task 3: Entry points, Task 4: Final check, Cách tiếp cận đã chọn, Mục đích (+12 more)

### Community 42 - "ShareReceiverPage.tsx"
Cohesion: 0.25
Nodes (16): buildIcs(), isReminderDue(), localDayKey(), pad(), parseTime(), ReminderSettings(), toggle(), checkNow() (+8 more)

### Community 43 - "ActiveClock"
Cohesion: 0.24
Nodes (5): ActiveClock, ACTIVITY, IDLE_GAP_MS, clockAt(), useActiveClock()

### Community 44 - "Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)"
Cohesion: 0.18
Nodes (10): EN A2 (20/1411), EN B1 (20/2445), EN B2 (20/2778), EN C1 (20/1064), Mẫu kiểm tra thủ công (20 mục/cấp, seed 42), ZH HSK1 (20/508), ZH HSK2 (20/752), ZH HSK3 (20/955) (+2 more)

### Community 45 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, data:enrich, data:fetch, data:normalize, data:validate, dev, preview (+3 more)

### Community 46 - "backup.ts"
Cohesion: 0.16
Nodes (16): BACKUP_FORMAT, BACKUP_VERSION, BackupFile, dataUrlToBlob(), DATE_KEYS, exportAnki(), importBackup(), LOCAL_ONLY_SETTINGS (+8 more)

### Community 47 - "importer.ts"
Cohesion: 0.13
Nodes (20): buildWordCard(), companionContent(), LinkableWord, linkKeywords(), SENTENCE_PERSONAL_FIELDS, SituationFileSchema, Fetcher, refreshCompanions() (+12 more)

### Community 48 - "fsrs.ts"
Cohesion: 0.11
Nodes (21): clozeParts(), dayNumber(), estimateSeconds(), Gap, gapCandidates(), gapsReading(), hintText(), LessonResult (+13 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "chinese.ts"
Cohesion: 0.20
Nodes (12): FINAL_VI, FINALS, INITIAL_VI, INITIALS, MARK, PALATAL, placeTone(), RETROFLEX (+4 more)

### Community 51 - "grade.ts"
Cohesion: 0.16
Nodes (21): attemptScore(), blankReading(), canonicalEnglish(), englishParts(), gradeChinese(), GradedToken, gradeEnglish(), gradeLine() (+13 more)

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - "BackupPage.tsx"
Cohesion: 0.17
Nodes (19): BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), chooseBackupDir(), DirHandle, filesToPrune(), folderBackupSupported() (+11 more)

### Community 54 - "DictationPage.tsx"
Cohesion: 0.10
Nodes (25): ProgressBar(), lineSeed(), RenameForm(), save(), saveLinesToLibrary(), useDictationState(), levelLabel(), DictationLessonPage() (+17 more)

### Community 55 - "ImagePicker.tsx"
Cohesion: 0.13
Nodes (24): StoredImage(), ImageRef, ImagePicker(), KEY_HELP, PendingImage, EmojiData, loadEmojiData(), STOP (+16 more)

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 57 - "YouTubeTab.tsx"
Cohesion: 0.13
Nodes (31): defaultLevel(), levelsOf(), buildVideoLesson(), cleanTitle(), fetchVideoTitle(), formatClock(), guessDuration(), MAX_TITLE (+23 more)

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 59 - "db.ts"
Cohesion: 0.10
Nodes (18): dexie, NEW_STUDY_STATE, VocaDB, Deck, Setting, StoredImage, SyncSeen, captureMiddleware (+10 more)

### Community 63 - "charProgress.ts"
Cohesion: 0.21
Nodes (14): CharProgress, CharState, getCharProgress(), hanChars(), HandwritingMode, handwritingOn(), mark(), markTraced() (+6 more)

### Community 64 - "update.test.ts"
Cohesion: 0.15
Nodes (13): ManifestDeck, A, apple(), B, importWith(), meta, P, pear() (+5 more)

### Community 65 - "legacyRoutes.ts"
Cohesion: 0.16
Nodes (21): SettingsPage, applyTheme(), getTheme(), media(), Theme, watchSystemTheme(), Fold(), Group() (+13 more)

### Community 66 - "cx"
Cohesion: 0.25
Nodes (9): knownBands(), pickPlacementQuestions(), PlacementWord, words, wordsInBands(), PLACEMENT_BANDS, PlacementQuiz(), chooseDistractors() (+1 more)

### Community 67 - "vite.config.ts"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 68 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 69 - "Thiết kế: game Hangman tiếng Anh ("Mèo leo thang")"
Cohesion: 0.13
Nodes (29): ShareReceiverPage, useToast(), Card(), importWordsCsv(), addCaptured(), CaptureGuide(), BulkWords(), Candidate (+21 more)

### Community 70 - "lessons-data.test.ts"
Cohesion: 0.15
Nodes (15): all, DATA, EN_ORDER, enCoverage(), enLowest, enWords, files, knownZh() (+7 more)

### Community 71 - "dictation/store.ts"
Cohesion: 0.14
Nodes (27): LineGrade, cache, capVideos(), clearLessonProgress(), createdAt(), deleteVideoLesson(), EMPTY, findLesson() (+19 more)

### Community 72 - "stats.ts"
Cohesion: 0.28
Nodes (14): ReviewLog, addDays(), dayKey(), DUE_RECALL_GAP_MS, forecast(), HeatCell, heatmap(), isKnownWord() (+6 more)

### Community 73 - "fsrs.ts"
Cohesion: 0.21
Nodes (11): FIRST_REVIEW_MAX_DAYS, isShortTerm(), LEARNING_STEPS, RELEARNING_STEPS, reviewCard(), scheduler(), schedulers, t0 (+3 more)

### Community 74 - "package.json"
Cohesion: 0.17
Nodes (11): allowScripts, esbuild@0.28.2, tesseract.js, csv-parse@^7.0.3, @types/node@^26.6.6, name, private, type (+3 more)

### Community 75 - "PlacementQuiz.tsx"
Cohesion: 0.25
Nodes (14): adjForms(), ADJS, containsEnglishWord(), englishMatchPatterns(), englishWordForms(), MODALS, nounForms(), PLURALS (+6 more)

### Community 76 - "answers.ts"
Cohesion: 0.27
Nodes (14): scoreSpeech(), alignmentScore(), alignTokens(), checkSentence(), checkWord(), CONTRACTIONS, isNearMiss(), levenshtein() (+6 more)

### Community 77 - "transcript.ts"
Cohesion: 0.16
Nodes (22): autoBlank(), buildManualLesson(), cleanCaption(), clockParts(), clockText(), Cue, cuesToSentences(), join() (+14 more)

### Community 79 - "StatsPage.tsx"
Cohesion: 0.21
Nodes (13): dueRecall(), ladderDistribution(), levelProgress(), dailyGoal(), Goal(), HEAT, knownChars(), LEVEL_ORDER (+5 more)

### Community 80 - "ladder.ts"
Cohesion: 0.47
Nodes (6): buildQueue(), mixByRatio(), quickReview(), readyQueue(), reinsertOffset(), waiting()

### Community 81 - "dictation/types.ts"
Cohesion: 0.08
Nodes (18): ALL_LEVELS, DICTATION_LEVELS, DictationFile, DictationFileSchema, DictationLesson, DictationLessonSchema, DictationLine, DictationLineSchema (+10 more)

### Community 82 - "TopicDetailPage.tsx"
Cohesion: 0.11
Nodes (38): NotFoundPage, TopicsPage, EmptyState(), isNewWord(), isStudyable(), TopicScope, foundationFits(), topicDetailHref() (+30 more)

### Community 83 - "WordComposer.tsx"
Cohesion: 0.27
Nodes (10): clearComposerDraft(), ComposerDraft, loadComposerDraft(), saveComposerDraft(), ExampleOption, ImageChoice, WordDraft, SOURCE_LABEL (+2 more)

### Community 84 - "videoPlayer.ts"
Cohesion: 0.33
Nodes (5): HASHES, KEYS, legacyUrl(), PATHS, VALUES

### Community 85 - "starter.ts"
Cohesion: 0.50
Nodes (3): RANK, starterRank(), ZH_STARTER

### Community 86 - "check"
Cohesion: 0.29
Nodes (12): pinyin-pro@^3.29.5, pinyin-pro, erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin(), syllablesInSentence() (+4 more)

### Community 87 - "LearnPage.tsx"
Cohesion: 0.27
Nodes (10): isCompanionDeck(), Kbd(), DailyCounts, leechCards(), themeById(), LearnPage(), ModeGroup(), ModeRow() (+2 more)

### Community 88 - "ExerciseKind"
Cohesion: 0.33
Nodes (7): ExerciseResult, ExerciseKind, Current, ExampleRef, ExerciseSpec, StudyCard, AnswerRecord

### Community 89 - "SpeechNotice.tsx"
Cohesion: 0.60
Nodes (5): HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice()

## Knowledge Gaps
- **1 isolated node(s):** `./tsconfig.app.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 564 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `add/store.ts`, `db/types.ts`, `SettingsPage.tsx`, `JourneyPage.tsx`, `Card`, `getDailyCounts`, `WordEditor.tsx`, `useSpeechCapture.ts`, `TopicDetailPage.tsx`, `Button`, `dictionary.ts`, `devDependencies`, `useProgress.ts`, `spec.ts`, `hangman.ts`, `resilience.test.ts`, `data-schema.ts`, `ImagePicker.tsx`, `english.ts`, `ShareReceiverPage.tsx`, `ActiveClock`, `backup.ts`, `importer.ts`, `fsrs.ts`, `chinese.ts`, `grade.ts`, `BackupPage.tsx`, `ImagePicker.tsx`, `YouTubeTab.tsx`, `db.ts`, `charProgress.ts`, `update.test.ts`, `cx`, `Thiết kế: game Hangman tiếng Anh ("Mèo leo thang")`, `lessons-data.test.ts`, `dictation/store.ts`, `stats.ts`, `fsrs.ts`, `package.json`, `PlacementQuiz.tsx`, `answers.ts`, `transcript.ts`, `ladder.ts`, `WordComposer.tsx`, `videoPlayer.ts`, `starter.ts`, `check`, `fake-indexeddb`?**
  _High betweenness centrality (0.090) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `add/store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12773109243697478 - nodes in this community are weakly interconnected._
- **Why does `cx()` connect `cx` to `add/store.ts`, `HomePage.tsx`, `SettingsPage.tsx`, `SessionPage.tsx`, `JourneyPage.tsx`, `Card`, `WordEditor.tsx`, `Button`, `ai.ts`, `useProgress.ts`, `Exercises.tsx`, `hangman.ts`, `resilience.test.ts`, `ImagePicker.tsx`, `DictationPage.tsx`, `DataDecksPage.tsx`, `db/types.ts`, `ShareReceiverPage.tsx`, `fsrs.ts`, `BackupPage.tsx`, `DictationPage.tsx`, `ImagePicker.tsx`, `YouTubeTab.tsx`, `legacyRoutes.ts`, `Thiết kế: game Hangman tiếng Anh ("Mèo leo thang")`, `StatsPage.tsx`, `TopicDetailPage.tsx`, `WordComposer.tsx`, `LearnPage.tsx`, `SpeechNotice.tsx`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **Should `HomePage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08521303258145363 - nodes in this community are weakly interconnected._
- **Why does `Language` connect `db/types.ts` to `add/store.ts`, `SettingsPage.tsx`, `SessionPage.tsx`, `getDailyCounts`, `WordEditor.tsx`, `useSpeechCapture.ts`, `scripts/enrich.ts`, `Button`, `validate.ts`, `dictionary.ts`, `cloud.ts`, `ai.ts`, `spec.ts`, `Exercises.tsx`, `data-schema.ts`, `ImagePicker.tsx`, `english.ts`, `DictationPage.tsx`, `cx`, `DataDecksPage.tsx`, `backup.ts`, `importer.ts`, `fsrs.ts`, `grade.ts`, `YouTubeTab.tsx`, `db.ts`, `update.test.ts`, `legacyRoutes.ts`, `Thiết kế: game Hangman tiếng Anh ("Mèo leo thang")`, `dictation/store.ts`, `answers.ts`, `transcript.ts`, `dictation/types.ts`, `TopicDetailPage.tsx`, `WordComposer.tsx`, `SpeechNotice.tsx`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **Should `LibraryPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13852813852813853 - nodes in this community are weakly interconnected._
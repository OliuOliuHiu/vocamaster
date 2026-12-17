# Graph Report - vocamaster  (2026-12-17)

## Corpus Check
- 730 files · ~4,895,783 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 2103 nodes · 7174 edges · 86 communities (82 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 74 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e7020b6c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- WordComposer.tsx
- react-router
- resilience.test.ts
- dependencies
- importer.ts
- HandsFreePage.tsx
- SyncEngine
- Layout.tsx
- JourneyPage.tsx
- WritingPage.tsx
- getDailyCounts
- manage/store.ts
- useSpeechCapture.ts
- StatsPage.tsx
- scripts/enrich.ts
- tools
- vitest
- SpeechPractice.tsx
- kinds.ts
- validate.ts
- normalize.ts
- dictionary.ts
- devDependencies
- react
- Button
- ladder.ts
- compilerOptions
- spec.ts
- Exercises.tsx
- App.tsx
- hangman.ts
- LibraryPage.tsx
- ChineseText.tsx
- ai.ts
- english.ts
- compilerOptions
- cx
- InboxPanel.tsx
- DataDecksPage.tsx
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- practiceHref
- useStudyReminder.ts
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- LookupProvider.tsx
- comprehensible.ts
- lesson.ts
- extras
- chinese.ts
- grade.ts
- reminder-sw.js
- react
- DictationLessonPage.tsx
- WordEditor.tsx
- Rà soát câu ví dụ (cập nhật 2026-11-15)
- YouTubeTab.tsx
- vercel.json
- db/types.ts
- tsconfig.json
- CLAUDE.md
- dev-entrypoint.sh
- SessionPage.tsx
- topics/store.ts
- SettingsPage.tsx
- PlacementQuiz.tsx
- vite.config.ts
- tsconfig.test.json
- Importers.tsx
- lessons-data.test.ts
- dictation/store.ts
- HanziWriterViews.tsx
- study/store.test.ts
- allowScripts
- english.ts
- answers.ts
- transcript.ts
- 2026-12-06-hanzi-writing-design.md
- MatchGamePage.tsx
- queue.ts
- dictation/types.ts
- TopicDetailPage.tsx
- chinese.ts
- legacyRoutes.ts
- starter.ts

## God Nodes (most connected - your core abstractions)
1. `cx()` - 174 edges
2. `Button()` - 113 edges
3. `Card()` - 86 edges
4. `useSettings()` - 80 edges
5. `Language` - 75 edges
6. `vitest` - 66 edges
7. `react` - 65 edges
8. `SessionPage()` - 58 edges
9. `lucide-react` - 54 edges
10. `db` - 54 edges

## Surprising Connections (you probably didn't know these)
- `Task 1: Game logic` --references--> `WordCard`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/db/types.ts
- `Review Focus` --references--> `useKeys()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/hooks/useKeys.ts
- `Thiết kế` --references--> `useKeys()`  [INFERRED]
  docs/superpowers/specs/2026-11-30-hangman-design.md → src/hooks/useKeys.ts
- `Task 2: Hangman page and route` --references--> `posLabel()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/lib/pos.ts
- `Task 2: Hangman page and route` --references--> `guessWord()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/features/games/hangman.ts

## Import Cycles
- 2-file cycle: `src/components/Mascot.tsx -> src/components/ui.tsx -> src/components/Mascot.tsx`

## Communities (86 total, 4 thin omitted)

### Community 0 - "WordComposer.tsx"
Cohesion: 0.11
Nodes (31): ImageRef, Register, clearComposerDraft(), ComposerDraft, loadComposerDraft(), saveComposerDraft(), ExampleOption, ImageChoice (+23 more)

### Community 1 - "react-router"
Cohesion: 0.17
Nodes (22): alertText(), EmailLoginForm(), SyncInteractionDialog(), TITLES, PHASE_LABEL, SyncPanel(), Shell(), SyncNudge() (+14 more)

### Community 2 - "resilience.test.ts"
Cohesion: 0.17
Nodes (17): food, put(), ACTIVE_SESSION_KEY, chain, clearActiveSession(), dayOf(), enqueue(), loadActiveSession() (+9 more)

### Community 3 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, dexie@^4.4.7, dexie-cloud-addon@^4.4.16, dexie-react-hooks@^4.4.0, emojilib@^4.0.3, hanzi-writer@^3.7.3, lucide-react@^1.64.0, pinyin-pro@^3.29.5 (+11 more)

### Community 4 - "importer.ts"
Cohesion: 0.09
Nodes (23): Highlighted(), LinkableWord, SENTENCE_PERSONAL_FIELDS, SituationFile, SituationFileSchema, SituationSentenceSchema, USER_FIELDS, Fetcher (+15 more)

### Community 5 - "HandsFreePage.tsx"
Cohesion: 0.11
Nodes (39): HandsFreePage, FlipCard(), altVoice(), canSpeak(), effectiveRate(), hasVoice(), isRoboticVoice(), listVoices() (+31 more)

### Community 6 - "SyncEngine"
Cohesion: 0.10
Nodes (18): SyncKind, errText(), initSync(), listeners, logout(), restore(), setStatus(), start() (+10 more)

### Community 7 - "Layout.tsx"
Cohesion: 0.23
Nodes (14): Brand(), Layout(), NAV, ProgressCard(), SideLink(), RankSeal(), StreakFlame(), XpBar() (+6 more)

### Community 8 - "JourneyPage.tsx"
Cohesion: 0.05
Nodes (89): isCompanionDeck(), bossHp(), bossStars(), catReply(), chainQuestion(), chainStart(), choiceCount(), continuations() (+81 more)

### Community 9 - "WritingPage.tsx"
Cohesion: 0.15
Nodes (16): Global Constraints, Luyện viết chữ Hán Implementation Plan, Review Focus, Task 1: `pickWritingRound`, Task 2: `WritingPage` + route + link, WritingPage, exampleFor(), hanCount() (+8 more)

### Community 10 - "getDailyCounts"
Cohesion: 0.11
Nodes (30): byRisk(), dailyReviewCapacity(), forgetRisk(), isComeback(), RAMP, rampFactor(), rampLimit(), now (+22 more)

### Community 11 - "manage/store.ts"
Cohesion: 0.25
Nodes (16): defaultDeckTitle(), defaultDeckId(), kindOf(), MoveBar(), move(), Table, useDecks(), SentenceEditor() (+8 more)

### Community 12 - "useSpeechCapture.ts"
Cohesion: 0.14
Nodes (14): createSilenceDetector(), SilenceEvent, SilenceOptions, run(), captureErrorMessage(), CaptureMode, CaptureStatus, RecognitionAlternative (+6 more)

### Community 13 - "StatsPage.tsx"
Cohesion: 0.08
Nodes (52): Mascot(), MascotName, urls, DayStamp(), ProgressBar(), Ring(), ReviewLog, LevelInfo (+44 more)

### Community 14 - "scripts/enrich.ts"
Cohesion: 0.06
Nodes (47): zod@^4.6.7, zod, AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, collectBatches() (+39 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "vitest"
Cohesion: 0.17
Nodes (18): DailyCounts, counted(), countedMs(), DailyGoal, estimateSessionMinutes(), EXTRA_ROUND_SEC, forgetRate(), Log (+10 more)

### Community 17 - "SpeechPractice.tsx"
Cohesion: 0.17
Nodes (22): applyHintCap(), bestOfAlternatives(), CharPinyin, chineseNumber(), EN_ONES, EN_TENS, englishNumberWords(), NO_APOSTROPHE (+14 more)

### Community 18 - "kinds.ts"
Cohesion: 0.06
Nodes (34): captureMiddleware, ChangeListener, listeners, onLocalChange(), TABLE_KIND, SyncDB, diff(), Dirty (+26 more)

### Community 19 - "validate.ts"
Cohesion: 0.10
Nodes (35): { ctx, zhRaw }, proposals, raws, batchStates(), cachedIds(), download(), main(), Source (+27 more)

### Community 20 - "normalize.ts"
Cohesion: 0.14
Nodes (36): pinyin-pro, log(), readLines(), erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin() (+28 more)

### Community 21 - "dictionary.ts"
Cohesion: 0.12
Nodes (28): aiPatch(), AiWordInfo, emptyDraft(), prefillWord(), resolveEnglishBase(), run, swimming, tatoeba (+20 more)

### Community 22 - "devDependencies"
Cohesion: 0.10
Nodes (25): devDependencies, csv-parse@^7.0.3, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, tsx@^4.23.15, @types/node@^26.6.6, @types/react@^19.3.0, @types/react-dom@^19.3.0 (+17 more)

### Community 23 - "react"
Cohesion: 0.24
Nodes (5): react, subscribe(), useOnline(), loadCloud(), SYNC_URL

### Community 24 - "Button"
Cohesion: 0.11
Nodes (30): dexie-react-hooks, react-router, Button(), inputClass, PageHeader(), selectClass, Variant, VARIANTS (+22 more)

### Community 25 - "ladder.ts"
Cohesion: 0.10
Nodes (22): CardType, LadderLevel, AnswerSignal, applyLadder(), availableExercises(), CardCapabilities, EXERCISE_LABEL, FAST_MS (+14 more)

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "spec.ts"
Cohesion: 0.12
Nodes (30): WordTarget, buildSentenceSpec(), buildSpec(), buildWordSpec(), cap(), capabilities(), choice(), ChoiceOption (+22 more)

### Community 28 - "Exercises.tsx"
Cohesion: 0.24
Nodes (16): HanVietLine(), RadicalChips(), ViReading(), Collocation, CollocationList(), CopybookWord(), StoredImage(), enrichWordWithAi() (+8 more)

### Community 29 - "App.tsx"
Cohesion: 0.08
Nodes (27): AddPage, ApiKeysPage, App(), BackupPage, DataDecksPage, DictationLessonPage, DictationPage, FreeSpeakingPage (+19 more)

### Community 30 - "hangman.ts"
Cohesion: 0.12
Nodes (34): Task 1: Game logic, COLORS, Confetti(), allRevealed(), comboMultiplier(), guessLetter(), guessWord(), Hint (+26 more)

### Community 31 - "LibraryPage.tsx"
Cohesion: 0.10
Nodes (23): SITUATION_TITLES, deckScope(), DeckFilter(), SelectMark(), SelectToggle(), CardStatus, isLeech(), sentenceStatus() (+15 more)

### Community 32 - "ChineseText.tsx"
Cohesion: 0.20
Nodes (14): CharReading, ChineseChars(), loadPinyin(), PinyinFn, TONE_CLASS, useCharReadings(), InteractiveText(), Token (+6 more)

### Community 33 - "ai.ts"
Cohesion: 0.13
Nodes (32): @anthropic-ai/sdk@^1.3.0, @anthropic-ai/sdk, AI_PROVIDERS, aiAccess(), AiError, AiProvider, AiSentenceInfo, aiSentenceInfo() (+24 more)

### Community 34 - "english.ts"
Cohesion: 0.15
Nodes (19): gatherExamples(), norm(), now, tokenizeEnglish(), buildSentenceIndex(), ExampleCandidate, findSentencesWithWord(), IDEAL_LENGTH (+11 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "cx"
Cohesion: 0.20
Nodes (14): DiffView(), cx(), AudioButton(), ChoiceExercise(), IntroExercise(), afterTrace(), next(), PromptView() (+6 more)

### Community 37 - "InboxPanel.tsx"
Cohesion: 0.36
Nodes (10): zhFont(), Badge(), deleteSentence(), SuggestBadge(), InboxPanel(), InboxSentence(), InboxWord(), KeywordPreview (+2 more)

### Community 38 - "DataDecksPage.tsx"
Cohesion: 0.10
Nodes (45): LangMark(), buildSituationCards(), buildWordCard(), companionContent(), linkKeywords(), situationDeckId(), deckTitle(), importSituations() (+37 more)

### Community 39 - "VocaMaster"
Cohesion: 0.14
Nodes (13): 10. Cấu trúc thư mục, 11. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Đồng bộ giữa các thiết bị (không bắt buộc), 6. Bắt câu (+5 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "practiceHref"
Cohesion: 0.14
Nodes (17): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Review Focus, Task 2: Hangman page and route, Task 3: Entry points, Task 4: Final check, Cách tiếp cận đã chọn, Mục đích (+9 more)

### Community 42 - "useStudyReminder.ts"
Cohesion: 0.29
Nodes (14): buildIcs(), isReminderDue(), localDayKey(), pad(), parseTime(), ReminderSettings(), toggle(), checkNow() (+6 more)

### Community 43 - "ActiveClock"
Cohesion: 0.26
Nodes (4): ActiveClock, ACTIVITY, IDLE_GAP_MS, clockAt()

### Community 44 - "Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)"
Cohesion: 0.18
Nodes (10): EN A2 (20/1411), EN B1 (20/2445), EN B2 (20/2778), EN C1 (20/1064), Mẫu kiểm tra thủ công (20 mục/cấp, seed 42), ZH HSK1 (20/508), ZH HSK2 (20/752), ZH HSK3 (20/955) (+2 more)

### Community 45 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, data:enrich, data:fetch, data:normalize, data:validate, dev, preview (+3 more)

### Community 46 - "LookupProvider.tsx"
Cohesion: 0.31
Nodes (14): DeckSelect(), deckTitleOf(), ensureDefaultDeck(), readLast(), useDeckChoice(), userWordDeck(), WordComposer(), BulkWords() (+6 more)

### Community 47 - "comprehensible.ts"
Cohesion: 0.33
Nodes (9): coveredByKnown(), easiest(), isComprehensible(), known, unknownWords(), ensureCompanionSentence(), readable(), exampleForWord() (+1 more)

### Community 48 - "lesson.ts"
Cohesion: 0.10
Nodes (28): dayNumber(), estimateSeconds(), formatDuration(), Gap, gapCandidates(), gapsReading(), LessonResult, LevelSuggestion (+20 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "chinese.ts"
Cohesion: 0.20
Nodes (13): splitTone(), FINAL_VI, FINALS, INITIAL_VI, INITIALS, MARK, PALATAL, placeTone() (+5 more)

### Community 51 - "grade.ts"
Cohesion: 0.20
Nodes (18): attemptScore(), blankReading(), canonicalEnglish(), englishParts(), gradeChinese(), gradeEnglish(), gradeLine(), hanziWithReadings() (+10 more)

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - "react"
Cohesion: 0.06
Nodes (54): ToastMessage, useToast(), BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), chooseBackupDir(), DirHandle (+46 more)

### Community 54 - "DictationLessonPage.tsx"
Cohesion: 0.07
Nodes (34): StickyActions(), useIsMobile(), GradedToken, MODE_NOTE, TypedToken, clozeParts(), hintText(), lineSeed() (+26 more)

### Community 55 - "WordEditor.tsx"
Cohesion: 0.10
Nodes (23): ImagePicker(), InlineImageKey(), submit(), KEY_HELP, updateWord(), Field(), Offer(), WordEditor() (+15 more)

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 57 - "YouTubeTab.tsx"
Cohesion: 0.13
Nodes (31): defaultLevel(), levelsOf(), buildVideoLesson(), cleanTitle(), fetchVideoTitle(), formatClock(), guessDuration(), MAX_TITLE (+23 more)

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 59 - "db/types.ts"
Cohesion: 0.11
Nodes (26): dexie, fake-indexeddb, vitest, NEW_STUDY_STATE, db, VocaDB, DeckScope, Deck (+18 more)

### Community 63 - "SessionPage.tsx"
Cohesion: 0.09
Nodes (41): HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice(), CharProgress, CharState, getCharProgress() (+33 more)

### Community 64 - "topics/store.ts"
Cohesion: 0.16
Nodes (17): inScope(), isNewWord(), isStudyable(), newCards(), isBase(), FOUNDATION_IDS, foundationFits(), interleaveFoundation() (+9 more)

### Community 65 - "SettingsPage.tsx"
Cohesion: 0.17
Nodes (21): newCardsForMinutes(), applyTheme(), getTheme(), media(), Theme, watchSystemTheme(), Fold(), Group() (+13 more)

### Community 66 - "PlacementQuiz.tsx"
Cohesion: 0.23
Nodes (11): knownBands(), pickPlacementQuestions(), PlacementWord, words, wordsInBands(), PLACEMENT_BANDS, PlacementQuiz(), Question (+3 more)

### Community 67 - "vite.config.ts"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 68 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 69 - "Importers.tsx"
Cohesion: 0.14
Nodes (25): lucide-react, Card(), SentenceSource, findExistingWordOrLemma(), addCaptured(), CaptureGuide(), Candidate, CandidateList() (+17 more)

### Community 70 - "lessons-data.test.ts"
Cohesion: 0.14
Nodes (16): all, DATA, EN_ORDER, enCoverage(), enLowest, enWords, files, knownZh() (+8 more)

### Community 71 - "dictation/store.ts"
Cohesion: 0.14
Nodes (27): LineGrade, cache, capVideos(), clearLessonProgress(), createdAt(), deleteVideoLesson(), EMPTY, findLesson() (+19 more)

### Community 72 - "HanziWriterViews.tsx"
Cohesion: 0.30
Nodes (10): hanzi-writer, charDataLoader(), HandwritingPractice(), loadWriter(), strokeColors(), StrokeOrder(), WriterCtor, WritingQuiz() (+2 more)

### Community 73 - "study/store.test.ts"
Cohesion: 0.18
Nodes (12): ts-fsrs, learn(), isShortTerm(), reviewCard(), scheduler(), schedulers, cancelAuto(), onRate() (+4 more)

### Community 74 - "allowScripts"
Cohesion: 0.67
Nodes (3): allowScripts, esbuild@0.28.2, tesseract.js

### Community 75 - "english.ts"
Cohesion: 0.24
Nodes (13): adjForms(), ADJS, containsEnglishWord(), englishMatchPatterns(), englishWordForms(), MODALS, nounForms(), PLURALS (+5 more)

### Community 76 - "answers.ts"
Cohesion: 0.33
Nodes (11): alignmentScore(), alignTokens(), checkSentence(), checkWord(), CONTRACTIONS, isNearMiss(), levenshtein(), SentenceCheck (+3 more)

### Community 77 - "transcript.ts"
Cohesion: 0.15
Nodes (23): autoBlank(), buildManualLesson(), cleanCaption(), clockParts(), clockText(), Cue, cuesToSentences(), join() (+15 more)

### Community 79 - "MatchGamePage.tsx"
Cohesion: 0.26
Nodes (10): MatchGamePage, ChineseText(), shortMeaning(), splitKnown(), WordGloss(), useDefaultLanguage(), bestTimes(), MatchGamePage() (+2 more)

### Community 80 - "queue.ts"
Cohesion: 0.60
Nodes (3): buildQueue(), mixByRatio(), reinsertOffset()

### Community 81 - "dictation/types.ts"
Cohesion: 0.09
Nodes (17): ALL_LEVELS, DICTATION_LEVELS, DictationFile, DictationLesson, DictationLessonSchema, DictationLine, DictationLineSchema, KIND_LABEL (+9 more)

### Community 82 - "TopicDetailPage.tsx"
Cohesion: 0.32
Nodes (11): EmptyState(), isThemeId(), wordStatus(), NotFoundPage(), Filter, FoundationCard(), LANG_INLINE, LANG_LABEL (+3 more)

### Community 83 - "chinese.ts"
Cohesion: 0.35
Nodes (9): applyTone(), containsChineseWord(), countHanzi(), MARK_TO_TONE, numericToMarks(), segmentChinese(), TONE_MARKS, toneVariants() (+1 more)

### Community 84 - "legacyRoutes.ts"
Cohesion: 0.33
Nodes (5): HASHES, KEYS, legacyUrl(), PATHS, VALUES

### Community 85 - "starter.ts"
Cohesion: 0.40
Nodes (4): RANK, starterRank(), ZH_STARTER, byRoute()

## Knowledge Gaps
- **1 isolated node(s):** `./tsconfig.app.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 555 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cx()` connect `cx` to `WordComposer.tsx`, `react-router`, `HandsFreePage.tsx`, `Layout.tsx`, `JourneyPage.tsx`, `WritingPage.tsx`, `manage/store.ts`, `StatsPage.tsx`, `SpeechPractice.tsx`, `Button`, `ladder.ts`, `Exercises.tsx`, `hangman.ts`, `LibraryPage.tsx`, `ChineseText.tsx`, `ai.ts`, `InboxPanel.tsx`, `DataDecksPage.tsx`, `useStudyReminder.ts`, `LookupProvider.tsx`, `lesson.ts`, `react`, `DictationLessonPage.tsx`, `WordEditor.tsx`, `YouTubeTab.tsx`, `SessionPage.tsx`, `SettingsPage.tsx`, `Importers.tsx`, `HanziWriterViews.tsx`, `MatchGamePage.tsx`, `TopicDetailPage.tsx`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `WordComposer.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11336032388663968 - nodes in this community are weakly interconnected._
- **Why does `Language` connect `db/types.ts` to `WordComposer.tsx`, `importer.ts`, `HandsFreePage.tsx`, `JourneyPage.tsx`, `getDailyCounts`, `manage/store.ts`, `useSpeechCapture.ts`, `scripts/enrich.ts`, `SpeechPractice.tsx`, `validate.ts`, `dictionary.ts`, `Button`, `spec.ts`, `Exercises.tsx`, `ChineseText.tsx`, `ai.ts`, `english.ts`, `InboxPanel.tsx`, `DataDecksPage.tsx`, `LookupProvider.tsx`, `comprehensible.ts`, `lesson.ts`, `grade.ts`, `react`, `YouTubeTab.tsx`, `SessionPage.tsx`, `topics/store.ts`, `SettingsPage.tsx`, `Importers.tsx`, `dictation/store.ts`, `answers.ts`, `transcript.ts`, `MatchGamePage.tsx`, `dictation/types.ts`, `TopicDetailPage.tsx`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `db/types.ts` to `WordComposer.tsx`, `resilience.test.ts`, `importer.ts`, `HandsFreePage.tsx`, `JourneyPage.tsx`, `WritingPage.tsx`, `getDailyCounts`, `manage/store.ts`, `useSpeechCapture.ts`, `StatsPage.tsx`, `vitest`, `SpeechPractice.tsx`, `normalize.ts`, `dictionary.ts`, `devDependencies`, `ladder.ts`, `spec.ts`, `hangman.ts`, `LibraryPage.tsx`, `ai.ts`, `english.ts`, `DataDecksPage.tsx`, `useStudyReminder.ts`, `ActiveClock`, `comprehensible.ts`, `lesson.ts`, `chinese.ts`, `grade.ts`, `react`, `WordEditor.tsx`, `YouTubeTab.tsx`, `SessionPage.tsx`, `PlacementQuiz.tsx`, `Importers.tsx`, `lessons-data.test.ts`, `dictation/store.ts`, `study/store.test.ts`, `english.ts`, `answers.ts`, `transcript.ts`, `queue.ts`, `chinese.ts`, `legacyRoutes.ts`, `starter.ts`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Should `importer.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0896551724137931 - nodes in this community are weakly interconnected._
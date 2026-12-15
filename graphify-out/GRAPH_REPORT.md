# Graph Report - vocamaster  (2026-12-15)

## Corpus Check
- 728 files · ~4,886,213 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 2017 nodes · 6927 edges · 89 communities (85 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 73 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7288d7c9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- PageHeader
- ai.ts
- comprehensible.ts
- dependencies
- useSettings
- SettingsPage.tsx
- data-schema.ts
- db
- JourneyPage.tsx
- react
- study/store.test.ts
- DictationPage.tsx
- SpeechPractice.tsx
- StatsPage.tsx
- common.ts
- tools
- vitest
- backup.ts
- kinds.ts
- pinyin.ts
- normalize.ts
- dictionary.ts
- devDependencies
- lib/examples.ts
- TopicDetailPage.tsx
- SessionPage.tsx
- compilerOptions
- spec.ts
- LibraryPage.tsx
- JourneyPage.tsx
- Importers.tsx
- add/store.ts
- study/store.ts
- InboxPanel.tsx
- themes.ts
- compilerOptions
- DictationLessonPage.tsx
- App.tsx
- speech.ts
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- practiceHref
- cx
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- WordComposer.tsx
- LearnPage.tsx
- WritingPage.tsx
- extras
- chinese.ts
- importer.ts
- reminder-sw.js
- react
- lessons-data.test.ts
- MatchGamePage.tsx
- Rà soát câu ví dụ (cập nhật 2026-11-15)
- YouTubeTab.tsx
- vercel.json
- SyncEngine
- tsconfig.json
- CLAUDE.md
- dev-entrypoint.sh
- resilience.test.ts
- grade.ts
- db/types.ts
- useSpeechCapture.ts
- comeback.ts
- tsconfig.test.json
- react
- getDailyCounts
- useKeys
- dictation/store.ts
- HangmanPage.tsx
- allowScripts
- cloud.ts
- vite.config.ts
- transcript.ts
- 2026-12-06-hanzi-writing-design.md
- answers.ts
- db/types.ts
- DataDecksPage.tsx
- findKeywordSpan
- videoPlayer.ts
- cx
- HanziWriterViews.tsx
- dictation/types.ts
- Luyện viết chữ Hán Implementation Plan
- useLinePlayer

## God Nodes (most connected - your core abstractions)
1. `cx()` - 169 edges
2. `Button()` - 112 edges
3. `Card()` - 86 edges
4. `useSettings()` - 79 edges
5. `Language` - 76 edges
6. `vitest` - 65 edges
7. `react` - 64 edges
8. `SessionPage()` - 58 edges
9. `lucide-react` - 53 edges
10. `db` - 53 edges

## Surprising Connections (you probably didn't know these)
- `Task 1: `pickWritingRound`` --references--> `pickWritingRound()`  [INFERRED]
  docs/superpowers/plans/2026-12-06-hanzi-writing.md → src/features/games/writing.ts
- `Task 2: `WritingPage` + route + link` --references--> `WritingPage()`  [INFERRED]
  docs/superpowers/plans/2026-12-06-hanzi-writing.md → src/pages/WritingPage.tsx
- `Task 1: Game logic` --references--> `WordCard`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/db/types.ts
- `Task 2: Hangman page and route` --references--> `guessWord()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/features/games/hangman.ts
- `Task 2: Hangman page and route` --references--> `pickRound()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/features/games/hangman.ts

## Import Cycles
- 2-file cycle: `src/components/Mascot.tsx -> src/components/ui.tsx -> src/components/Mascot.tsx`

## Communities (89 total, 4 thin omitted)

### Community 0 - "PageHeader"
Cohesion: 0.27
Nodes (8): EmptyState(), PageHeader(), HASHES, KEYS, legacyUrl(), PATHS, VALUES, NotFoundPage()

### Community 1 - "ai.ts"
Cohesion: 0.09
Nodes (39): @anthropic-ai/sdk, ApiKeysPage, InlineImageKey(), submit(), TopicChoice, AI_PROVIDERS, AiError, AiProvider (+31 more)

### Community 2 - "comprehensible.ts"
Cohesion: 0.33
Nodes (9): coveredByKnown(), easiest(), isComprehensible(), known, unknownWords(), ensureCompanionSentence(), readable(), exampleForWord() (+1 more)

### Community 3 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, @anthropic-ai/sdk@^1.3.0, dexie@^4.4.7, dexie-cloud-addon@^4.4.16, dexie-react-hooks@^4.4.0, emojilib@^4.0.3, hanzi-writer@^3.7.3, lucide-react@^1.64.0 (+11 more)

### Community 4 - "useSettings"
Cohesion: 0.12
Nodes (40): CharReading, ChineseChars(), ChineseText(), HanVietLine(), loadPinyin(), PinyinFn, RadicalChips(), TONE_CLASS (+32 more)

### Community 5 - "SettingsPage.tsx"
Cohesion: 0.17
Nodes (20): applyTheme(), getTheme(), media(), Theme, watchSystemTheme(), Fold(), Group(), HANDWRITING_LABEL (+12 more)

### Community 6 - "data-schema.ts"
Cohesion: 0.05
Nodes (42): zod@^4.6.7, zod, AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, confirm() (+34 more)

### Community 7 - "db"
Cohesion: 0.19
Nodes (18): db, SentenceEditor(), deleteDeck(), deleteSentenceCard(), deleteWord(), moveToDeck(), renameDeck(), resetProgress() (+10 more)

### Community 8 - "JourneyPage.tsx"
Cohesion: 0.11
Nodes (37): catReply(), chainQuestion(), chainStart(), choiceCount(), continuations(), CONTRAST, first(), FIRST_REGION (+29 more)

### Community 9 - "react"
Cohesion: 0.17
Nodes (22): alertText(), EmailLoginForm(), SyncInteractionDialog(), TITLES, PHASE_LABEL, SyncPanel(), Shell(), SyncNudge() (+14 more)

### Community 10 - "study/store.test.ts"
Cohesion: 0.13
Nodes (16): ts-fsrs@^6.0.0, ts-fsrs, learn(), isShortTerm(), reviewCard(), scheduler(), schedulers, applyLadder() (+8 more)

### Community 11 - "DictationPage.tsx"
Cohesion: 0.18
Nodes (18): dayNumber(), defaultLevel(), estimateSeconds(), formatDuration(), LessonResult, LevelSuggestion, levelSuggestion(), todayLesson() (+10 more)

### Community 12 - "SpeechPractice.tsx"
Cohesion: 0.16
Nodes (23): applyHintCap(), bestOfAlternatives(), CharPinyin, chineseNumber(), EN_ONES, EN_TENS, englishNumberWords(), NO_APOSTROPHE (+15 more)

### Community 13 - "StatsPage.tsx"
Cohesion: 0.09
Nodes (46): ReviewLog, CharProgress, CharState, getCharProgress(), hanChars(), HandwritingMode, handwritingOn(), mark() (+38 more)

### Community 14 - "common.ts"
Cohesion: 0.09
Nodes (41): { ctx, zhRaw }, proposals, raws, batchStates(), cachedIds(), collectBatches(), main(), pendingIds() (+33 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "vitest"
Cohesion: 0.18
Nodes (17): DailyCounts, counted(), DailyGoal, dailyGoal(), estimateSessionMinutes(), EXTRA_ROUND_SEC, forgetRate(), Log (+9 more)

### Community 17 - "backup.ts"
Cohesion: 0.06
Nodes (60): ToastMessage, useToast(), BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), chooseBackupDir(), DirHandle (+52 more)

### Community 18 - "kinds.ts"
Cohesion: 0.07
Nodes (26): captureMiddleware, ChangeListener, listeners, newUid(), onLocalChange(), TABLE_KIND, diff(), Dirty (+18 more)

### Community 19 - "pinyin.ts"
Cohesion: 0.42
Nodes (9): erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin(), syllablesInSentence(), buildCandidates(), check() (+1 more)

### Community 20 - "normalize.ts"
Cohesion: 0.20
Nodes (25): log(), readLines(), buildCedict(), buildChinese(), buildCvdictCompact(), buildEnglish(), CsvRow, cvKey() (+17 more)

### Community 21 - "dictionary.ts"
Cohesion: 0.18
Nodes (15): vitest, lookupWord(), clean(), shortViMeaning(), SKIP, appLevel(), cache, DECK_FILES (+7 more)

### Community 22 - "devDependencies"
Cohesion: 0.10
Nodes (25): devDependencies, csv-parse@^7.0.3, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, tsx@^4.23.15, @types/node@^26.6.6, @types/react@^19.3.0, @types/react-dom@^19.3.0 (+17 more)

### Community 23 - "lib/examples.ts"
Cohesion: 0.11
Nodes (31): gatherExamples(), norm(), now, adjForms(), ADJS, containsEnglishWord(), englishMatchPatterns(), englishWordForms() (+23 more)

### Community 24 - "TopicDetailPage.tsx"
Cohesion: 0.18
Nodes (26): ProgressBar(), isNewWord(), isStudyable(), foundationFits(), topicDetailHref(), topicSessionHref(), enabledWords(), foundationWords() (+18 more)

### Community 25 - "SessionPage.tsx"
Cohesion: 0.06
Nodes (58): HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice(), CardType, XP_CORRECT, XP_WRONG (+50 more)

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "spec.ts"
Cohesion: 0.07
Nodes (44): knownBands(), pickPlacementQuestions(), PlacementWord, words, wordsInBands(), applyPlacement(), PLACEMENT_BANDS, PlacementOutcome (+36 more)

### Community 28 - "LibraryPage.tsx"
Cohesion: 0.10
Nodes (27): SITUATION_TITLES, defaultDeckTitle(), DeckScope, deckScope(), userSentenceDeck(), DeckFilter(), defaultDeckId(), kindOf() (+19 more)

### Community 29 - "JourneyPage.tsx"
Cohesion: 0.11
Nodes (26): COLORS, Confetti(), bossHp(), bossStars(), isScored(), JOURNEY_LEVELS, lastChar, previewWords() (+18 more)

### Community 30 - "Importers.tsx"
Cohesion: 0.22
Nodes (17): Task 1: Game logic, allRevealed(), comboMultiplier(), guessLetter(), guessWord(), isHangmanWord(), isLetter(), letterCount() (+9 more)

### Community 31 - "add/store.ts"
Cohesion: 0.10
Nodes (40): NEW_STUDY_STATE, Register, SentenceSource, enrichWordWithAi(), aiPatch(), AiWordInfo, emptyDraft(), prefillWord() (+32 more)

### Community 32 - "study/store.ts"
Cohesion: 0.18
Nodes (14): LadderLevel, LadderResult, RANK, starterRank(), ZH_STARTER, AnswerOutcome, byRoute(), Candidate (+6 more)

### Community 33 - "InboxPanel.tsx"
Cohesion: 0.11
Nodes (28): dexie-react-hooks, react-router, inputClass, selectClass, ImageRef, ImageChoice, ImagePicker(), KEY_HELP (+20 more)

### Community 34 - "themes.ts"
Cohesion: 0.14
Nodes (16): TopicScope, parseTopicScope(), THEME_OVERRIDES, ThemeStats, ICON, TONE, isThemeId(), LABEL_THEME (+8 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "DictationLessonPage.tsx"
Cohesion: 0.11
Nodes (24): DictationLessonPage, GradedToken, LineGrade, hintText(), splitBlank(), findLesson(), saveLinesToLibrary(), levelLabel() (+16 more)

### Community 37 - "App.tsx"
Cohesion: 0.07
Nodes (26): AddPage, App(), BackupPage, DataDecksPage, DictationPage, FreeSpeakingPage, GuidePage, JourneyPage (+18 more)

### Community 38 - "speech.ts"
Cohesion: 0.24
Nodes (19): altVoice(), canSpeak(), effectiveRate(), hasVoice(), isRoboticVoice(), listVoices(), loadVoices(), matchesLanguage() (+11 more)

### Community 39 - "VocaMaster"
Cohesion: 0.14
Nodes (13): 10. Cấu trúc thư mục, 11. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Đồng bộ giữa các thiết bị (không bắt buộc), 6. Bắt câu (+5 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "practiceHref"
Cohesion: 0.13
Nodes (13): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Review Focus, Task 3: Entry points, Task 4: Final check, Cách tiếp cận đã chọn, Mục đích, Thiết kế: game Hangman tiếng Anh ("Mèo leo thang") (+5 more)

### Community 42 - "cx"
Cohesion: 0.12
Nodes (32): Brand(), Layout(), NAV, ProgressCard(), SideLink(), Mascot(), MascotName, urls (+24 more)

### Community 43 - "ActiveClock"
Cohesion: 0.24
Nodes (5): ActiveClock, ACTIVITY, IDLE_GAP_MS, clockAt(), useActiveClock()

### Community 44 - "Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)"
Cohesion: 0.18
Nodes (10): EN A2 (20/1411), EN B1 (20/2445), EN B2 (20/2778), EN C1 (20/1064), Mẫu kiểm tra thủ công (20 mục/cấp, seed 42), ZH HSK1 (20/508), ZH HSK2 (20/752), ZH HSK3 (20/955) (+2 more)

### Community 45 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, data:enrich, data:fetch, data:normalize, data:validate, dev, preview (+3 more)

### Community 46 - "WordComposer.tsx"
Cohesion: 0.15
Nodes (22): DeckSelect(), deckTitleOf(), ensureDefaultDeck(), readLast(), useDeckChoice(), clearComposerDraft(), ComposerDraft, loadComposerDraft() (+14 more)

### Community 47 - "LearnPage.tsx"
Cohesion: 0.16
Nodes (17): LearnPage, isCompanionDeck(), loadLevel(), loadProgress(), readJson(), Kbd(), CardStatus, LEECH_LAPSES (+9 more)

### Community 48 - "WritingPage.tsx"
Cohesion: 0.20
Nodes (13): WritingPage, exampleFor(), hanCount(), pickWritingRound(), ROUND_SIZE, now, WritingItem, isLeech() (+5 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "chinese.ts"
Cohesion: 0.14
Nodes (21): applyTone(), containsChineseWord(), countHanzi(), MARK_TO_TONE, numericToMarks(), segmentChinese(), splitTone(), TONE_MARKS (+13 more)

### Community 51 - "importer.ts"
Cohesion: 0.09
Nodes (29): buildWordCard(), companionContent(), LinkableWord, linkKeywords(), SENTENCE_PERSONAL_FIELDS, SituationFile, SituationFileSchema, SituationSentenceSchema (+21 more)

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - "react"
Cohesion: 0.22
Nodes (13): react, HandsFreePage, FlipCard(), sleep(), stopSpeaking(), HandsFreePage(), run(), stop() (+5 more)

### Community 54 - "lessons-data.test.ts"
Cohesion: 0.13
Nodes (17): pinyin-pro, all, DATA, EN_ORDER, enCoverage(), enLowest, enWords, files (+9 more)

### Community 55 - "MatchGamePage.tsx"
Cohesion: 0.29
Nodes (11): Task 2: Hangman page and route, Thiết kế, MatchGamePage, playCorrect(), playLevelUp(), playWrong(), tone(), bestTimes() (+3 more)

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 57 - "YouTubeTab.tsx"
Cohesion: 0.18
Nodes (21): deleteVideoLesson(), getVideoLessons(), patchVideos(), saveVideoLesson(), useVideoLessons(), buildVideoLesson(), formatClock(), guessDuration() (+13 more)

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 59 - "SyncEngine"
Cohesion: 0.16
Nodes (5): SyncKind, lastTouched(), SyncEngine, device(), KindAdapter

### Community 63 - "resilience.test.ts"
Cohesion: 0.20
Nodes (4): food, put(), FOUNDATION_IDS, SET

### Community 64 - "grade.ts"
Cohesion: 0.27
Nodes (12): blankReading(), canonicalEnglish(), englishParts(), gradeChinese(), gradeEnglish(), gradeLine(), hanziWithReadings(), MODE_NOTE (+4 more)

### Community 65 - "db/types.ts"
Cohesion: 0.14
Nodes (21): dexie, fake-indexeddb, VocaDB, Deck, Dialogue, DialogueLine, SentenceCard, Setting (+13 more)

### Community 66 - "useSpeechCapture.ts"
Cohesion: 0.14
Nodes (14): createSilenceDetector(), SilenceEvent, SilenceOptions, run(), captureErrorMessage(), CaptureMode, CaptureStatus, RecognitionAlternative (+6 more)

### Community 67 - "comeback.ts"
Cohesion: 0.21
Nodes (12): byRisk(), dailyReviewCapacity(), forgetRisk(), isComeback(), RAMP, rampFactor(), now, pace (+4 more)

### Community 68 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 69 - "react"
Cohesion: 0.13
Nodes (32): lucide-react, Button(), Card(), findExistingWord(), importWordsCsv(), addCaptured(), CaptureGuide(), BulkWords() (+24 more)

### Community 70 - "getDailyCounts"
Cohesion: 0.18
Nodes (14): rampLimit(), buildSessionQueue(), comebackState(), dueCards(), enabledDeckIds(), getDailyCounts(), introducedToday(), isDailyPlan() (+6 more)

### Community 71 - "useKeys"
Cohesion: 0.22
Nodes (11): AudioButton(), ChoiceExercise(), IntroExercise(), afterTrace(), next(), PromptView(), ReorderExercise(), TypeExercise() (+3 more)

### Community 72 - "dictation/store.ts"
Cohesion: 0.24
Nodes (12): ProgressMap, cache, DictationState, EMPTY, getDictationState(), patch(), saveLessonResult(), setDictationLevel() (+4 more)

### Community 73 - "HangmanPage.tsx"
Cohesion: 0.17
Nodes (16): HangmanPage, Hint, HINT_COST, MAX_LIVES, newWordState(), CatLadder(), escapeRe(), firstMeaning() (+8 more)

### Community 74 - "allowScripts"
Cohesion: 0.67
Nodes (3): allowScripts, esbuild@0.28.2, tesseract.js

### Community 75 - "cloud.ts"
Cohesion: 0.13
Nodes (18): errText(), initSync(), listeners, logout(), restore(), setStatus(), start(), status (+10 more)

### Community 76 - "vite.config.ts"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 77 - "transcript.ts"
Cohesion: 0.32
Nodes (10): autoBlank(), buildManualLesson(), cleanCaption(), Cue, cuesToSentences(), dedupe(), parseTranscript(), seconds() (+2 more)

### Community 79 - "answers.ts"
Cohesion: 0.33
Nodes (11): alignmentScore(), alignTokens(), checkSentence(), checkWord(), CONTRACTIONS, isNearMiss(), levenshtein(), SentenceCheck (+3 more)

### Community 80 - "db/types.ts"
Cohesion: 0.73
Nodes (4): buildQueue(), mixByRatio(), reinsertOffset(), spread()

### Community 81 - "DataDecksPage.tsx"
Cohesion: 0.14
Nodes (30): LangMark(), buildSituationCards(), situationDeckId(), deckTitle(), importSituations(), loadManifest(), Manifest, setDeckEnabled() (+22 more)

### Community 82 - "findKeywordSpan"
Cohesion: 0.36
Nodes (5): Highlighted(), SentenceKeyword, escapeRegExp(), Span, splitBySpans()

### Community 83 - "videoPlayer.ts"
Cohesion: 0.15
Nodes (7): ERRORS, LinePlayer, loadApi(), useVideoPlayer(), Window, YTNamespace, YTPlayer

### Community 84 - "cx"
Cohesion: 0.41
Nodes (10): DiffView(), zhFont(), cx(), KeywordPreviews(), Feedback(), OutcomeList(), meaningOf(), candidateWords() (+2 more)

### Community 85 - "HanziWriterViews.tsx"
Cohesion: 0.33
Nodes (9): hanzi-writer, charDataLoader(), HandwritingPractice(), loadWriter(), strokeColors(), StrokeOrder(), WriterCtor, WritingQuiz() (+1 more)

### Community 86 - "dictation/types.ts"
Cohesion: 0.18
Nodes (10): ALL_LEVELS, DICTATION_LEVELS, DictationFile, DictationLessonSchema, DictationLine, DictationLineSchema, KIND_LABEL, KIND_SHORT (+2 more)

### Community 87 - "Luyện viết chữ Hán Implementation Plan"
Cohesion: 0.33
Nodes (5): Global Constraints, Luyện viết chữ Hán Implementation Plan, Review Focus, Task 1: `pickWritingRound`, Task 2: `WritingPage` + route + link

### Community 88 - "useLinePlayer"
Cohesion: 0.67
Nodes (6): useLinePlayer(), play(), playAll(), rate(), sayLine(), stop()

## Knowledge Gaps
- **1 isolated node(s):** `./tsconfig.app.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 536 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Language` connect `db/types.ts` to `ai.ts`, `comprehensible.ts`, `useSettings`, `SettingsPage.tsx`, `data-schema.ts`, `db`, `DictationPage.tsx`, `SpeechPractice.tsx`, `common.ts`, `backup.ts`, `dictionary.ts`, `lib/examples.ts`, `TopicDetailPage.tsx`, `SessionPage.tsx`, `spec.ts`, `LibraryPage.tsx`, `add/store.ts`, `study/store.ts`, `themes.ts`, `speech.ts`, `WordComposer.tsx`, `importer.ts`, `react`, `MatchGamePage.tsx`, `YouTubeTab.tsx`, `grade.ts`, `useSpeechCapture.ts`, `react`, `dictation/store.ts`, `transcript.ts`, `answers.ts`, `DataDecksPage.tsx`, `findKeywordSpan`, `cx`, `dictation/types.ts`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ai.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08888888888888889 - nodes in this community are weakly interconnected._
- **Why does `cx()` connect `cx` to `ai.ts`, `useSettings`, `SettingsPage.tsx`, `db`, `JourneyPage.tsx`, `react`, `DictationPage.tsx`, `SpeechPractice.tsx`, `StatsPage.tsx`, `backup.ts`, `TopicDetailPage.tsx`, `SessionPage.tsx`, `spec.ts`, `LibraryPage.tsx`, `JourneyPage.tsx`, `add/store.ts`, `InboxPanel.tsx`, `themes.ts`, `DictationLessonPage.tsx`, `cx`, `WordComposer.tsx`, `LearnPage.tsx`, `WritingPage.tsx`, `react`, `MatchGamePage.tsx`, `YouTubeTab.tsx`, `react`, `useKeys`, `HangmanPage.tsx`, `DataDecksPage.tsx`, `HanziWriterViews.tsx`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `dictionary.ts` to `PageHeader`, `ai.ts`, `comprehensible.ts`, `db`, `JourneyPage.tsx`, `study/store.test.ts`, `DictationPage.tsx`, `SpeechPractice.tsx`, `StatsPage.tsx`, `vitest`, `backup.ts`, `pinyin.ts`, `devDependencies`, `lib/examples.ts`, `SessionPage.tsx`, `spec.ts`, `LibraryPage.tsx`, `Importers.tsx`, `add/store.ts`, `study/store.ts`, `InboxPanel.tsx`, `themes.ts`, `speech.ts`, `ActiveClock`, `WordComposer.tsx`, `LearnPage.tsx`, `WritingPage.tsx`, `chinese.ts`, `importer.ts`, `lessons-data.test.ts`, `YouTubeTab.tsx`, `resilience.test.ts`, `grade.ts`, `db/types.ts`, `useSpeechCapture.ts`, `comeback.ts`, `react`, `transcript.ts`, `answers.ts`, `db/types.ts`, `findKeywordSpan`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Should `useSettings` be split into smaller, more focused modules?**
  _Cohesion score 0.12313725490196079 - nodes in this community are weakly interconnected._
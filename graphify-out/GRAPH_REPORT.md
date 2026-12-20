# Graph Report - vol_app  (2026-12-20)

## Corpus Check
- 733 files · ~4,897,593 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 15 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 2036 nodes · 7103 edges · 85 communities (81 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 75 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b5410f9c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- TopicDetailPage.tsx
- types.ts
- SessionPage.tsx
- dependencies
- useSettings
- speech.ts
- WritingPage.tsx
- topics/store.ts
- JourneyPage.tsx
- SettingsPage.tsx
- ladder.ts
- manage/store.ts
- resilience.test.ts
- HomePage.tsx
- scripts/enrich.ts
- tools
- LibraryPage.tsx
- cloud.ts
- OnboardingPage.tsx
- common.ts
- normalize.ts
- LibraryPage.tsx
- package.json
- lib/examples.ts
- backup.ts
- SpeechPractice.tsx
- compilerOptions
- spec.ts
- MatchGamePage.tsx
- check
- HangmanPage.tsx
- ui.tsx
- TopicDetailPage.tsx
- HandsFreePage.tsx
- WordComposer.tsx
- compilerOptions
- DictationLessonPage.tsx
- HandsFreePage.tsx
- ImagePicker.tsx
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- package.json
- useSpeechCapture.ts
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- fsrs.ts
- importer.ts
- WordCard
- extras
- viReading.ts
- grade.ts
- reminder-sw.js
- types.ts
- Review Focus
- keywords.ts
- Rà soát câu ví dụ (cập nhật 2026-11-15)
- YouTubeTab.tsx
- vercel.json
- plan.ts
- tsconfig.json
- CLAUDE.md
- dev-entrypoint.sh
- main.tsx
- settings.ts
- PlacementQuiz.tsx
- Layout.tsx
- english.ts
- tsconfig.test.json
- Button
- keywords.ts
- DictationLessonPage.tsx
- sync/capture.ts
- status.ts
- queue.ts
- queue.ts
- 2026-12-06-hanzi-writing-design.md
- HanziWriterViews.tsx
- videoPlayer.ts
- dictation/types.ts
- LearnPage.tsx
- WordComposer.tsx
- SpeechNotice.tsx
- check
- cx

## God Nodes (most connected - your core abstractions)
1. `cx()` - 174 edges
2. `Button()` - 113 edges
3. `Card()` - 86 edges
4. `Language` - 82 edges
5. `useSettings()` - 80 edges
6. `vitest` - 68 edges
7. `react` - 65 edges
8. `SessionPage()` - 64 edges
9. `db` - 54 edges
10. `lucide-react` - 54 edges

## Surprising Connections (you probably didn't know these)
- `Task 1: `pickWritingRound`` --references--> `pickWritingRound()`  [INFERRED]
  docs/superpowers/plans/2026-12-06-hanzi-writing.md → src/features/games/writing.ts
- `Task 2: `WritingPage` + route + link` --references--> `WritingPage()`  [INFERRED]
  docs/superpowers/plans/2026-12-06-hanzi-writing.md → src/pages/WritingPage.tsx
- `Task 1: Game logic` --references--> `WordCard`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/db/types.ts
- `Review Focus` --references--> `useKeys()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/hooks/useKeys.ts
- `Thiết kế` --references--> `useKeys()`  [INFERRED]
  docs/superpowers/specs/2026-11-30-hangman-design.md → src/hooks/useKeys.ts

## Import Cycles
- 2-file cycle: `src/components/Mascot.tsx -> src/components/ui.tsx -> src/components/Mascot.tsx`

## Communities (85 total, 4 thin omitted)

### Community 0 - "TopicDetailPage.tsx"
Cohesion: 0.11
Nodes (39): db, Register, SentenceSource, enrichWordWithAi(), aiPatch(), AiWordInfo, emptyDraft(), prefillWord() (+31 more)

### Community 1 - "types.ts"
Cohesion: 0.16
Nodes (23): SyncPhase, alertText(), EmailLoginForm(), SyncInteractionDialog(), TITLES, PHASE_LABEL, SyncPanel(), Shell() (+15 more)

### Community 2 - "SessionPage.tsx"
Cohesion: 0.12
Nodes (35): CharProgress, CharState, getCharProgress(), hanChars(), HandwritingMode, handwritingOn(), mark(), markTraced() (+27 more)

### Community 3 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, dexie@^4.4.7, dexie-cloud-addon@^4.4.16, dexie-react-hooks@^4.4.0, emojilib@^4.0.3, hanzi-writer@^3.7.3, lucide-react@^1.64.0, pinyin-pro@^3.29.5 (+11 more)

### Community 4 - "useSettings"
Cohesion: 0.13
Nodes (40): react, CharReading, ChineseChars(), ChineseText(), HanVietLine(), loadPinyin(), PinyinFn, RadicalChips() (+32 more)

### Community 5 - "speech.ts"
Cohesion: 0.25
Nodes (17): altVoice(), canSpeak(), effectiveRate(), isRoboticVoice(), listVoices(), loadVoices(), matchesLanguage(), norm() (+9 more)

### Community 6 - "WritingPage.tsx"
Cohesion: 0.16
Nodes (16): Global Constraints, Luyện viết chữ Hán Implementation Plan, Review Focus, Task 1: `pickWritingRound`, Task 2: `WritingPage` + route + link, exampleFor(), hanCount(), pickWritingRound() (+8 more)

### Community 7 - "topics/store.ts"
Cohesion: 0.22
Nodes (12): isNewWord(), FOUNDATION_IDS, foundationFits(), SET, enabledWords(), foundationWords(), statsFor(), themeWords() (+4 more)

### Community 8 - "JourneyPage.tsx"
Cohesion: 0.06
Nodes (76): COLORS, Confetti(), bossHp(), bossStars(), catReply(), chainQuestion(), chainStart(), choiceCount() (+68 more)

### Community 9 - "SettingsPage.tsx"
Cohesion: 0.20
Nodes (16): newCardsForMinutes(), parseBoundedInt(), Fold(), Group(), HANDWRITING_LABEL, Icon, LinkRow(), NumberField() (+8 more)

### Community 10 - "ladder.ts"
Cohesion: 0.08
Nodes (47): ts-fsrs, LadderLevel, learn(), byRisk(), dailyReviewCapacity(), forgetRisk(), isComeback(), RAMP (+39 more)

### Community 11 - "manage/store.ts"
Cohesion: 0.25
Nodes (17): defaultDeckTitle(), defaultDeckId(), kindOf(), MoveBar(), move(), Table, useDecks(), SentenceEditor() (+9 more)

### Community 12 - "resilience.test.ts"
Cohesion: 0.16
Nodes (18): food, put(), ACTIVE_SESSION_KEY, chain, clearActiveSession(), dayOf(), enqueue(), loadActiveSession() (+10 more)

### Community 13 - "HomePage.tsx"
Cohesion: 0.10
Nodes (40): StatsPage, ReviewLog, LevelInfo, levelInfo(), RANKS, totalXp(), XP_CORRECT, XP_WRONG (+32 more)

### Community 14 - "scripts/enrich.ts"
Cohesion: 0.06
Nodes (44): zod, AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, collectBatches(), confirm() (+36 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "LibraryPage.tsx"
Cohesion: 0.18
Nodes (17): DailyCounts, counted(), countedMs(), DailyGoal, estimateSessionMinutes(), EXTRA_ROUND_SEC, forgetRate(), Log (+9 more)

### Community 17 - "cloud.ts"
Cohesion: 0.16
Nodes (16): errText(), initSync(), listeners, logout(), restore(), setStatus(), start(), status (+8 more)

### Community 18 - "OnboardingPage.tsx"
Cohesion: 0.08
Nodes (26): SyncDB, diff(), Dirty, SyncItem, ADAPTERS, Card, cardPersonal(), deckAdapter (+18 more)

### Community 19 - "common.ts"
Cohesion: 0.10
Nodes (36): { ctx, zhRaw }, proposals, raws, batchStates(), cachedIds(), download(), main(), Source (+28 more)

### Community 20 - "normalize.ts"
Cohesion: 0.18
Nodes (27): log(), readLines(), buildCedict(), buildChinese(), buildCvdictCompact(), buildEnglish(), CsvRow, cvKey() (+19 more)

### Community 21 - "LibraryPage.tsx"
Cohesion: 0.20
Nodes (12): buildWordCard(), appLevel(), cache, DECK_FILES, findInBuiltinDecks(), index(), loadChineseDictionaries(), loadJson() (+4 more)

### Community 22 - "package.json"
Cohesion: 0.12
Nodes (17): devDependencies, fake-indexeddb@^6.2.6, tsx@^4.23.15, @types/node@^26.6.6, @types/react@^19.3.0, @types/react-dom@^19.3.0, @types/unbzip2-stream@^1.4.3, typescript@^7.0.2 (+9 more)

### Community 23 - "lib/examples.ts"
Cohesion: 0.15
Nodes (6): onLocalChange(), SyncKind, lastTouched(), SyncEngine, device(), KindAdapter

### Community 24 - "backup.ts"
Cohesion: 0.15
Nodes (17): BACKUP_FORMAT, BACKUP_VERSION, BackupFile, blobToDataUrl(), dataUrlToBlob(), DATE_KEYS, exportBackup(), importBackup() (+9 more)

### Community 25 - "SpeechPractice.tsx"
Cohesion: 0.10
Nodes (24): CardType, ExerciseResult, AnswerSignal, applyLadder(), availableExercises(), CardCapabilities, EXERCISE_LABEL, ExerciseKind (+16 more)

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "spec.ts"
Cohesion: 0.12
Nodes (30): WordTarget, buildSentenceSpec(), buildSpec(), buildWordSpec(), cap(), capabilities(), choice(), ChoiceOption (+22 more)

### Community 28 - "MatchGamePage.tsx"
Cohesion: 0.20
Nodes (15): Task 2: Hangman page and route, Cách tiếp cận đã chọn, Mục đích, Thiết kế, Thiết kế: game Hangman tiếng Anh ("Mèo leo thang"), Để người làm tự quyết, practiceHref(), playCorrect() (+7 more)

### Community 29 - "check"
Cohesion: 0.07
Nodes (31): AddPage, ApiKeysPage, App(), BackupPage, DataDecksPage, DictationLessonPage, DictationPage, FreeSpeakingPage (+23 more)

### Community 30 - "HangmanPage.tsx"
Cohesion: 0.13
Nodes (32): Task 1: Game logic, allRevealed(), comboMultiplier(), guessLetter(), guessWord(), Hint, HINT_COST, isHangmanWord() (+24 more)

### Community 31 - "ui.tsx"
Cohesion: 0.15
Nodes (21): SITUATION_TITLES, DeckScope, deckScope(), DeckFilter(), SelectMark(), SelectToggle(), posLabel(), ZH_POS (+13 more)

### Community 32 - "TopicDetailPage.tsx"
Cohesion: 0.21
Nodes (14): isThemeId(), CardStatus, LEECH_LAPSES, sentenceStatus(), STATUS_LABEL, base, wordStatus(), Filter (+6 more)

### Community 33 - "HandsFreePage.tsx"
Cohesion: 0.09
Nodes (43): @anthropic-ai/sdk@^1.3.0, @anthropic-ai/sdk, zhFont(), inputClass, AI_PROVIDERS, aiAccess(), AiError, AiProvider (+35 more)

### Community 34 - "WordComposer.tsx"
Cohesion: 0.10
Nodes (33): buildCandidates(), gatherExamples(), norm(), now, adjForms(), ADJS, containsEnglishWord(), englishMatchPatterns() (+25 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "DictationLessonPage.tsx"
Cohesion: 0.10
Nodes (39): StickyActions(), useIsMobile(), attemptScore(), blankReading(), canonicalEnglish(), englishParts(), GradedToken, gradeEnglish() (+31 more)

### Community 37 - "HandsFreePage.tsx"
Cohesion: 0.23
Nodes (15): hasVoice(), sleep(), speakAndWait(), stopSpeaking(), SpeakerVoices(), useLinePlayer(), HandsFreePage(), run() (+7 more)

### Community 38 - "ImagePicker.tsx"
Cohesion: 0.14
Nodes (31): LangMark(), buildSituationCards(), situationDeckId(), deckTitle(), importSituations(), importWordDeck(), loadManifest(), setDeckEnabled() (+23 more)

### Community 39 - "VocaMaster"
Cohesion: 0.14
Nodes (13): 10. Cấu trúc thư mục, 11. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Đồng bộ giữa các thiết bị (không bắt buộc), 6. Bắt câu (+5 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "package.json"
Cohesion: 0.18
Nodes (10): recharts@^3.10.1, csv-parse@^7.0.3, tailwindcss@^4.3.3, name, private, type, version, csv-parse (+2 more)

### Community 42 - "useSpeechCapture.ts"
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

### Community 46 - "fsrs.ts"
Cohesion: 0.67
Nodes (3): allowScripts, esbuild@0.28.2, tesseract.js

### Community 47 - "importer.ts"
Cohesion: 0.14
Nodes (22): companionContent(), LinkableWord, linkKeywords(), SENTENCE_PERSONAL_FIELDS, SituationFile, SituationFileSchema, SituationSentenceSchema, USER_FIELDS (+14 more)

### Community 48 - "WordCard"
Cohesion: 0.13
Nodes (31): clozeParts(), dayNumber(), defaultLevel(), estimateSeconds(), formatDuration(), Gap, gapCandidates(), gapsReading() (+23 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "viReading.ts"
Cohesion: 0.14
Nodes (21): applyTone(), containsChineseWord(), countHanzi(), MARK_TO_TONE, numericToMarks(), segmentChinese(), splitTone(), TONE_MARKS (+13 more)

### Community 51 - "grade.ts"
Cohesion: 0.05
Nodes (67): DiffView(), gradeChinese(), hanziWithReadings(), all, DATA, EN_ORDER, enCoverage(), enLowest (+59 more)

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - "types.ts"
Cohesion: 0.13
Nodes (27): ToastMessage, useToast(), InlineImageKey(), submit(), BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture() (+19 more)

### Community 54 - "Review Focus"
Cohesion: 0.29
Nodes (6): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Review Focus, Task 3: Entry points, Task 4: Final check, Outcome

### Community 55 - "keywords.ts"
Cohesion: 0.11
Nodes (31): selectClass, ImageRef, ImageChoice, ImagePicker(), KEY_HELP, PendingImage, updateWord(), Field() (+23 more)

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 57 - "YouTubeTab.tsx"
Cohesion: 0.16
Nodes (24): RenameForm(), useDictationState(), buildVideoLesson(), cleanTitle(), fetchVideoTitle(), formatClock(), guessDuration(), MAX_TITLE (+16 more)

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 59 - "plan.ts"
Cohesion: 0.15
Nodes (20): dexie, NEW_STUDY_STATE, VocaDB, Deck, Dialogue, DialogueLine, SentenceCard, Setting (+12 more)

### Community 63 - "main.tsx"
Cohesion: 0.36
Nodes (5): applyTheme(), getTheme(), media(), Theme, watchSystemTheme()

### Community 64 - "settings.ts"
Cohesion: 0.13
Nodes (15): fake-indexeddb, vitest, ManifestDeck, A, apple(), B, importWith(), meta (+7 more)

### Community 65 - "PlacementQuiz.tsx"
Cohesion: 0.23
Nodes (11): knownBands(), pickPlacementQuestions(), PlacementWord, words, wordsInBands(), PLACEMENT_BANDS, PlacementQuiz(), Question (+3 more)

### Community 66 - "Layout.tsx"
Cohesion: 0.25
Nodes (11): Brand(), Layout(), NAV, SideLink(), AutoBackupBanner(), AutoBackupState, BackupNudge(), snoozed() (+3 more)

### Community 67 - "english.ts"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 68 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 69 - "Button"
Cohesion: 0.13
Nodes (31): lucide-react, react-router, Button(), Card(), CaptureGuide(), BulkWords(), Candidate, CandidateList() (+23 more)

### Community 70 - "keywords.ts"
Cohesion: 0.36
Nodes (5): Highlighted(), SentenceKeyword, escapeRegExp(), Span, splitBySpans()

### Community 71 - "DictationLessonPage.tsx"
Cohesion: 0.15
Nodes (26): LineGrade, cache, capVideos(), clearLessonProgress(), createdAt(), deleteVideoLesson(), EMPTY, findLesson() (+18 more)

### Community 72 - "sync/capture.ts"
Cohesion: 0.29
Nodes (4): captureMiddleware, ChangeListener, listeners, TABLE_KIND

### Community 73 - "status.ts"
Cohesion: 0.24
Nodes (9): FIRST_REVIEW_MAX_DAYS, isShortTerm(), LEARNING_STEPS, RELEARNING_STEPS, reviewCard(), scheduler(), schedulers, t0 (+1 more)

### Community 76 - "queue.ts"
Cohesion: 0.50
Nodes (7): buildQueue(), mixByRatio(), QueueItem, quickReview(), readyQueue(), reinsertOffset(), waiting()

### Community 77 - "queue.ts"
Cohesion: 0.19
Nodes (20): autoBlank(), buildManualLesson(), cleanCaption(), clockParts(), clockText(), Cue, cuesToSentences(), dedupe() (+12 more)

### Community 79 - "HanziWriterViews.tsx"
Cohesion: 0.33
Nodes (9): hanzi-writer, charDataLoader(), HandwritingPractice(), loadWriter(), strokeColors(), StrokeOrder(), WriterCtor, WritingQuiz() (+1 more)

### Community 80 - "videoPlayer.ts"
Cohesion: 0.15
Nodes (7): ERRORS, LinePlayer, loadApi(), useVideoPlayer(), Window, YTNamespace, YTPlayer

### Community 81 - "dictation/types.ts"
Cohesion: 0.18
Nodes (10): ALL_LEVELS, DICTATION_LEVELS, DictationFile, DictationLessonSchema, DictationLine, DictationLineSchema, KIND_LABEL, KIND_SHORT (+2 more)

### Community 82 - "LearnPage.tsx"
Cohesion: 0.11
Nodes (28): NotFoundPage, EmptyState(), PageHeader(), isCompanionDeck(), Kbd(), TopicBanner(), enabledDeckIds(), leechCards() (+20 more)

### Community 83 - "WordComposer.tsx"
Cohesion: 0.11
Nodes (32): dexie-react-hooks, DeckSelect(), deckTitleOf(), ensureDefaultDeck(), readLast(), useDeckChoice(), clearComposerDraft(), ComposerDraft (+24 more)

### Community 85 - "SpeechNotice.tsx"
Cohesion: 0.60
Nodes (5): HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice()

### Community 86 - "check"
Cohesion: 0.47
Nodes (8): erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin(), syllablesInSentence(), check(), normalizePinyin()

### Community 87 - "cx"
Cohesion: 0.16
Nodes (28): FlipCard(), ProgressCard(), Mascot(), MascotName, urls, DayStamp(), RankSeal(), StreakFlame() (+20 more)

## Knowledge Gaps
- **1 isolated node(s):** `./tsconfig.app.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 520 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cx()` connect `cx` to `TopicDetailPage.tsx`, `types.ts`, `SessionPage.tsx`, `useSettings`, `WritingPage.tsx`, `JourneyPage.tsx`, `SettingsPage.tsx`, `manage/store.ts`, `HomePage.tsx`, `SpeechPractice.tsx`, `MatchGamePage.tsx`, `HangmanPage.tsx`, `ui.tsx`, `TopicDetailPage.tsx`, `HandsFreePage.tsx`, `DictationLessonPage.tsx`, `HandsFreePage.tsx`, `ImagePicker.tsx`, `useSpeechCapture.ts`, `WordCard`, `grade.ts`, `types.ts`, `keywords.ts`, `YouTubeTab.tsx`, `Layout.tsx`, `Button`, `HanziWriterViews.tsx`, `LearnPage.tsx`, `WordComposer.tsx`, `SpeechNotice.tsx`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `TopicDetailPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11170212765957446 - nodes in this community are weakly interconnected._
- **Why does `Language` connect `plan.ts` to `TopicDetailPage.tsx`, `SessionPage.tsx`, `useSettings`, `speech.ts`, `topics/store.ts`, `JourneyPage.tsx`, `SettingsPage.tsx`, `ladder.ts`, `manage/store.ts`, `scripts/enrich.ts`, `common.ts`, `LibraryPage.tsx`, `backup.ts`, `spec.ts`, `MatchGamePage.tsx`, `ui.tsx`, `TopicDetailPage.tsx`, `HandsFreePage.tsx`, `WordComposer.tsx`, `DictationLessonPage.tsx`, `HandsFreePage.tsx`, `ImagePicker.tsx`, `importer.ts`, `WordCard`, `grade.ts`, `YouTubeTab.tsx`, `settings.ts`, `Button`, `keywords.ts`, `DictationLessonPage.tsx`, `queue.ts`, `dictation/types.ts`, `LearnPage.tsx`, `WordComposer.tsx`, `SpeechNotice.tsx`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **Should `SessionPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11794871794871795 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `settings.ts` to `TopicDetailPage.tsx`, `SessionPage.tsx`, `speech.ts`, `WritingPage.tsx`, `topics/store.ts`, `JourneyPage.tsx`, `SettingsPage.tsx`, `ladder.ts`, `manage/store.ts`, `resilience.test.ts`, `HomePage.tsx`, `LibraryPage.tsx`, `LibraryPage.tsx`, `package.json`, `backup.ts`, `SpeechPractice.tsx`, `spec.ts`, `HangmanPage.tsx`, `ui.tsx`, `TopicDetailPage.tsx`, `HandsFreePage.tsx`, `WordComposer.tsx`, `DictationLessonPage.tsx`, `package.json`, `useSpeechCapture.ts`, `ActiveClock`, `importer.ts`, `WordCard`, `viReading.ts`, `grade.ts`, `types.ts`, `keywords.ts`, `YouTubeTab.tsx`, `plan.ts`, `PlacementQuiz.tsx`, `Button`, `keywords.ts`, `DictationLessonPage.tsx`, `status.ts`, `queue.ts`, `queue.ts`, `LearnPage.tsx`, `WordComposer.tsx`, `check`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
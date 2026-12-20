# Graph Report - vol_app  (2026-12-20)

## Corpus Check
- 733 files · ~4,897,800 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 15 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 2039 nodes · 7107 edges · 92 communities (86 shown, 6 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 75 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `991daeef`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- db/types.ts
- Button
- SessionPage.tsx
- dependencies
- useSettings
- SettingsPage.tsx
- WritingPage.tsx
- LearnPage.tsx
- JourneyPage.tsx
- grade.ts
- study/store.ts
- manage/store.ts
- resilience.test.ts
- HomePage.tsx
- data-schema.ts
- tools
- LibraryPage.tsx
- themes.ts
- OnboardingPage.tsx
- common.ts
- normalize.ts
- Language
- package.json
- lib/examples.ts
- useSpeechCapture.ts
- SpeechPractice.tsx
- compilerOptions
- spec.ts
- Thiết kế: game Hangman tiếng Anh ("Mèo leo thang")
- check
- HangmanPage.tsx
- vitest
- themes.ts
- ai.ts
- WordComposer.tsx
- compilerOptions
- DictationLessonPage.tsx
- InboxPanel.tsx
- ImagePicker.tsx
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- Exercises.tsx
- useSpeechCapture.ts
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- useSpeechCapture.ts
- comprehensible.ts
- WordCard
- extras
- chinese.ts
- SpeechPractice.tsx
- reminder-sw.js
- autoBackup.ts
- grade.ts
- keywords.ts
- Rà soát câu ví dụ (cập nhật 2026-11-15)
- YouTubeTab.tsx
- vercel.json
- engine.test.ts
- tsconfig.json
- CLAUDE.md
- dev-entrypoint.sh
- english.ts
- update.test.ts
- comeback.ts
- BackupPage.tsx
- english.ts
- tsconfig.test.json
- Button
- lessons-data.test.ts
- DictationLessonPage.tsx
- db.ts
- status.ts
- useSync.ts
- ApiKeysPage.tsx
- queue.ts
- queue.ts
- 2026-12-06-hanzi-writing-design.md
- Exercises.tsx
- YTPlayer
- dictation/types.ts
- TopicDetailPage.tsx
- WordComposer.tsx
- answers.ts
- SpeechNotice.tsx
- validate.ts
- .reconcileChunk
- settings.ts
- legacyRoutes.ts
- Luyện viết chữ Hán Implementation Plan
- starter.ts

## God Nodes (most connected - your core abstractions)
1. `cx()` - 175 edges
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
- `Cách tiếp cận đã chọn` --references--> `practiceHref()`  [INFERRED]
  docs/superpowers/specs/2026-11-30-hangman-design.md → src/features/study/items.ts
- `Task 1: `pickWritingRound`` --references--> `pickWritingRound()`  [INFERRED]
  docs/superpowers/plans/2026-12-06-hanzi-writing.md → src/features/games/writing.ts
- `Task 2: `WritingPage` + route + link` --references--> `WritingPage()`  [INFERRED]
  docs/superpowers/plans/2026-12-06-hanzi-writing.md → src/pages/WritingPage.tsx
- `Task 3: Entry points` --references--> `Outcome`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/features/study/SessionPage.tsx
- `Task 1: Game logic` --references--> `WordCard`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/db/types.ts

## Import Cycles
- 2-file cycle: `src/components/Mascot.tsx -> src/components/ui.tsx -> src/components/Mascot.tsx`

## Communities (92 total, 6 thin omitted)

### Community 0 - "db/types.ts"
Cohesion: 0.12
Nodes (27): Highlighted(), relinkSentences(), Deck, DialogueLine, Register, SentenceKeyword, SentenceSource, gatherExamples() (+19 more)

### Community 1 - "Button"
Cohesion: 0.08
Nodes (48): react, GuidePage, HandsFreePage, PlacementPage, SourcesPage, FlipCard(), Button(), Card() (+40 more)

### Community 2 - "SessionPage.tsx"
Cohesion: 0.16
Nodes (22): CharProgress, CharState, hanChars(), HandwritingMode, handwritingOn(), mark(), markTraced(), markWritten() (+14 more)

### Community 3 - "dependencies"
Cohesion: 0.12
Nodes (17): dependencies, dexie@^4.4.7, dexie-cloud-addon@^4.4.16, dexie-react-hooks@^4.4.0, emojilib@^4.0.3, hanzi-writer@^3.7.3, lucide-react@^1.64.0, react@^19.3.1 (+9 more)

### Community 4 - "useSettings"
Cohesion: 0.11
Nodes (50): CharReading, ChineseChars(), ChineseText(), HanVietLine(), loadPinyin(), PinyinFn, RadicalChips(), TONE_CLASS (+42 more)

### Community 5 - "SettingsPage.tsx"
Cohesion: 0.20
Nodes (23): altVoice(), canSpeak(), effectiveRate(), hasVoice(), isRoboticVoice(), listVoices(), loadVoices(), matchesLanguage() (+15 more)

### Community 6 - "WritingPage.tsx"
Cohesion: 0.09
Nodes (31): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Review Focus, Task 2: Hangman page and route, Task 3: Entry points, Task 4: Final check, Thiết kế, exampleFor() (+23 more)

### Community 7 - "LearnPage.tsx"
Cohesion: 0.16
Nodes (16): buildWordCard(), food, put(), FOUNDATION_IDS, foundationFits(), interleaveFoundation(), SET, enabledWords() (+8 more)

### Community 8 - "JourneyPage.tsx"
Cohesion: 0.08
Nodes (60): bossHp(), bossStars(), catReply(), chainQuestion(), chainStart(), choiceCount(), continuations(), CONTRAST (+52 more)

### Community 9 - "grade.ts"
Cohesion: 0.16
Nodes (22): InlineImageKey(), submit(), ReminderSettings(), toggle(), disableReminder(), downloadReminderIcs(), parseBoundedInt(), saveSettings() (+14 more)

### Community 10 - "study/store.ts"
Cohesion: 0.19
Nodes (23): rampLimit(), buildSessionQueue(), Candidate, Due, dueCards(), enabledDeckIds(), Fresh, getDailyCounts() (+15 more)

### Community 11 - "manage/store.ts"
Cohesion: 0.18
Nodes (24): defaultDeckTitle(), defaultDeckId(), kindOf(), MoveBar(), move(), Table, useDecks(), SentenceEditor() (+16 more)

### Community 12 - "resilience.test.ts"
Cohesion: 0.13
Nodes (21): CardType, CardCapabilities, QueueItem, ACTIVE_SESSION_KEY, chain, clearActiveSession(), dayOf(), enqueue() (+13 more)

### Community 13 - "HomePage.tsx"
Cohesion: 0.06
Nodes (68): StatsPage, Brand(), Layout(), NAV, ProgressCard(), SideLink(), DayStamp(), RankSeal() (+60 more)

### Community 14 - "data-schema.ts"
Cohesion: 0.11
Nodes (18): appLevel(), CollocationSchema, EN_LEVELS, ExampleSchema, LanguageSchema, LEVEL_RANK, LevelSchema, RadicalBreakdown (+10 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "LibraryPage.tsx"
Cohesion: 0.16
Nodes (20): DailyCounts, counted(), countedMs(), DailyGoal, dailyGoal(), estimateSessionMinutes(), EXTRA_ROUND_SEC, forgetRate() (+12 more)

### Community 17 - "themes.ts"
Cohesion: 0.22
Nodes (12): errText(), initSync(), listeners, logout(), restore(), setStatus(), start(), status (+4 more)

### Community 18 - "OnboardingPage.tsx"
Cohesion: 0.09
Nodes (20): diff(), Card, cardPersonal(), deckAdapter, DEVICE_ONLY_APP, DICTATION_FIELDS, DICTATION_MAPS, imageAdapter (+12 more)

### Community 19 - "common.ts"
Cohesion: 0.07
Nodes (49): { ctx, zhRaw }, proposals, raws, AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState (+41 more)

### Community 20 - "normalize.ts"
Cohesion: 0.18
Nodes (27): log(), readLines(), buildCedict(), buildChinese(), buildCvdictCompact(), buildEnglish(), CsvRow, cvKey() (+19 more)

### Community 21 - "Language"
Cohesion: 0.11
Nodes (31): linkKeywords(), aiPatch(), AiWordInfo, emptyDraft(), prefillWord(), resolveEnglishBase(), run, swimming (+23 more)

### Community 22 - "package.json"
Cohesion: 0.09
Nodes (28): allowScripts, esbuild@0.28.2, tesseract.js, devDependencies, csv-parse@^7.0.3, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, tsx@^4.23.15 (+20 more)

### Community 23 - "lib/examples.ts"
Cohesion: 0.30
Nodes (4): onLocalChange(), SyncKind, SyncEngine, device()

### Community 24 - "useSpeechCapture.ts"
Cohesion: 0.17
Nodes (15): BACKUP_FORMAT, BACKUP_VERSION, BackupFile, blobToDataUrl(), dataUrlToBlob(), DATE_KEYS, importBackup(), LOCAL_ONLY_SETTINGS (+7 more)

### Community 25 - "SpeechPractice.tsx"
Cohesion: 0.12
Nodes (19): LadderLevel, AnswerSignal, applyLadder(), availableExercises(), EXERCISE_LABEL, FAST_MS, LADDER_LABEL, LadderResult (+11 more)

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "spec.ts"
Cohesion: 0.13
Nodes (30): SentenceCard, StudyState, WordCard, WordTarget, chooseDistractors(), buildSentenceSpec(), buildSpec(), buildWordSpec() (+22 more)

### Community 28 - "Thiết kế: game Hangman tiếng Anh ("Mèo leo thang")"
Cohesion: 0.40
Nodes (4): Cách tiếp cận đã chọn, Mục đích, Thiết kế: game Hangman tiếng Anh ("Mèo leo thang"), Để người làm tự quyết

### Community 29 - "check"
Cohesion: 0.09
Nodes (24): AddPage, ApiKeysPage, App(), BackupPage, DataDecksPage, DictationLessonPage, DictationPage, FreeSpeakingPage (+16 more)

### Community 30 - "HangmanPage.tsx"
Cohesion: 0.12
Nodes (36): Task 1: Game logic, COLORS, Confetti(), allRevealed(), comboMultiplier(), guessLetter(), guessWord(), Hint (+28 more)

### Community 31 - "vitest"
Cohesion: 0.19
Nodes (9): fake-indexeddb, vitest, db, DeckScope, deckScope(), isCompanionDeck(), fakeFetcher(), publicData() (+1 more)

### Community 32 - "themes.ts"
Cohesion: 0.24
Nodes (10): parseTopicScope(), THEME_OVERRIDES, isThemeId(), LABEL_THEME, byId, data, FILES, Theme (+2 more)

### Community 33 - "ai.ts"
Cohesion: 0.21
Nodes (18): @anthropic-ai/sdk@^1.3.0, @anthropic-ai/sdk, AiError, AiSentenceInfo, AiSpeakingFeedback, aiTranscribeYouTube(), call(), checkClaudeKey() (+10 more)

### Community 34 - "WordComposer.tsx"
Cohesion: 0.12
Nodes (30): check(), containsChineseWord(), countHanzi(), segmentChinese(), adjForms(), ADJS, containsEnglishWord(), englishMatchPatterns() (+22 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "DictationLessonPage.tsx"
Cohesion: 0.12
Nodes (33): ProgressBar(), StickyActions(), useIsMobile(), isPerfect(), clozeParts(), gapsReading(), lineSeed(), RenameForm() (+25 more)

### Community 37 - "InboxPanel.tsx"
Cohesion: 0.18
Nodes (20): zhFont(), Badge(), enrichWordWithAi(), deleteSentence(), SuggestBadge(), InboxPanel(), InboxSentence(), InboxWord() (+12 more)

### Community 38 - "ImagePicker.tsx"
Cohesion: 0.07
Nodes (53): LangMark(), buildSituationCards(), LinkableWord, SENTENCE_PERSONAL_FIELDS, SITUATION_TITLES, situationDeckId(), SituationFile, SituationFileSchema (+45 more)

### Community 39 - "VocaMaster"
Cohesion: 0.14
Nodes (13): 10. Cấu trúc thư mục, 11. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Đồng bộ giữa các thiết bị (không bắt buộc), 6. Bắt câu (+5 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "Exercises.tsx"
Cohesion: 0.15
Nodes (22): AudioButton(), BaseProps, ChoiceExercise(), ExerciseResult, IntroExercise(), PromptView(), REGISTER, ReorderExercise() (+14 more)

### Community 42 - "useSpeechCapture.ts"
Cohesion: 0.36
Nodes (10): buildIcs(), isReminderDue(), localDayKey(), pad(), parseTime(), checkNow(), enableReminder(), notificationsSupported() (+2 more)

### Community 43 - "ActiveClock"
Cohesion: 0.24
Nodes (5): ActiveClock, ACTIVITY, IDLE_GAP_MS, clockAt(), useActiveClock()

### Community 44 - "Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)"
Cohesion: 0.18
Nodes (10): EN A2 (20/1411), EN B1 (20/2445), EN B2 (20/2778), EN C1 (20/1064), Mẫu kiểm tra thủ công (20 mục/cấp, seed 42), ZH HSK1 (20/508), ZH HSK2 (20/752), ZH HSK3 (20/955) (+2 more)

### Community 45 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, data:enrich, data:fetch, data:normalize, data:validate, dev, preview (+3 more)

### Community 46 - "useSpeechCapture.ts"
Cohesion: 0.14
Nodes (14): createSilenceDetector(), SilenceEvent, SilenceOptions, run(), captureErrorMessage(), CaptureMode, CaptureStatus, RecognitionAlternative (+6 more)

### Community 47 - "comprehensible.ts"
Cohesion: 0.36
Nodes (9): companionContent(), refreshCompanions(), coveredByKnown(), easiest(), isComprehensible(), known, unknownWords(), ensureCompanionSentence() (+1 more)

### Community 48 - "WordCard"
Cohesion: 0.14
Nodes (27): dayNumber(), defaultLevel(), estimateSeconds(), formatDuration(), Gap, gapCandidates(), hintText(), LessonResult (+19 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "chinese.ts"
Cohesion: 0.15
Nodes (19): applyTone(), MARK_TO_TONE, numericToMarks(), splitTone(), TONE_MARKS, toneVariants(), v(), FINAL_VI (+11 more)

### Community 51 - "SpeechPractice.tsx"
Cohesion: 0.14
Nodes (24): pinyin-pro@^3.29.5, pinyin-pro, DiffView(), applyHintCap(), bestOfAlternatives(), CharPinyin, chineseNumber(), EN_ONES (+16 more)

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - "autoBackup.ts"
Cohesion: 0.18
Nodes (11): BACKUP_DIR_KEY, backupFileName(), BackupFrequency, DirHandle, filesToPrune(), forgetBackupDir(), INTERVAL, isBackupDue() (+3 more)

### Community 54 - "grade.ts"
Cohesion: 0.21
Nodes (17): attemptScore(), blankReading(), canonicalEnglish(), englishParts(), gradeChinese(), GradedToken, gradeEnglish(), gradeLine() (+9 more)

### Community 55 - "keywords.ts"
Cohesion: 0.13
Nodes (25): StoredImage(), ImageRef, ImageChoice, ImagePicker(), KEY_HELP, PendingImage, EmojiData, loadEmojiData() (+17 more)

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 57 - "YouTubeTab.tsx"
Cohesion: 0.15
Nodes (27): clearLessonProgress(), deleteVideoLesson(), setVideoPinned(), useVideoLessons(), buildVideoLesson(), cleanTitle(), fetchVideoTitle(), formatClock() (+19 more)

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 59 - "engine.test.ts"
Cohesion: 0.15
Nodes (11): NEW_STUDY_STATE, Fetcher, SyncDB, Dirty, SyncItem, opened, ADAPTERS, KIND_ORDER (+3 more)

### Community 63 - "english.ts"
Cohesion: 0.27
Nodes (7): react-dom@^19.3.1, react-dom, applyTheme(), getTheme(), media(), Theme, watchSystemTheme()

### Community 64 - "update.test.ts"
Cohesion: 0.21
Nodes (11): A, apple(), B, learn(), meta, P, pear(), zhMeta (+3 more)

### Community 65 - "comeback.ts"
Cohesion: 0.18
Nodes (15): ts-fsrs@^6.0.0, ts-fsrs, byRisk(), dailyReviewCapacity(), forgetRisk(), isComeback(), RAMP, rampFactor() (+7 more)

### Community 66 - "BackupPage.tsx"
Cohesion: 0.23
Nodes (16): ToastMessage, useToast(), backupWithGesture(), chooseBackupDir(), folderBackupSupported(), getBackupDir(), markBackupDone(), runAutoBackup() (+8 more)

### Community 67 - "english.ts"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 68 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 69 - "Button"
Cohesion: 0.14
Nodes (24): ShareReceiverPage, findExistingWordOrLemma(), importWordsCsv(), addCaptured(), BulkWords(), Candidate, CandidateList(), inboxCount() (+16 more)

### Community 70 - "lessons-data.test.ts"
Cohesion: 0.15
Nodes (15): all, DATA, EN_ORDER, enCoverage(), enLowest, enWords, files, knownZh() (+7 more)

### Community 71 - "DictationLessonPage.tsx"
Cohesion: 0.15
Nodes (22): LineGrade, ProgressMap, cache, capVideos(), createdAt(), DictationState, EMPTY, freshProgress() (+14 more)

### Community 72 - "db.ts"
Cohesion: 0.18
Nodes (11): dexie, VocaDB, Dialogue, Setting, StoredImage, SyncSeen, captureMiddleware, ChangeListener (+3 more)

### Community 73 - "status.ts"
Cohesion: 0.24
Nodes (9): FIRST_REVIEW_MAX_DAYS, isShortTerm(), LEARNING_STEPS, RELEARNING_STEPS, reviewCard(), scheduler(), schedulers, t0 (+1 more)

### Community 74 - "useSync.ts"
Cohesion: 0.18
Nodes (14): SyncStatus, loadCloud(), SYNC_URL, useSyncNudge(), Cloud, markWelcomeDone(), NOT_LOADED, NUDGE_MIN_WORDS (+6 more)

### Community 75 - "ApiKeysPage.tsx"
Cohesion: 0.19
Nodes (10): AI_PROVIDERS, AiProvider, DEFAULT_MODEL, checkApiKey(), KeyName, LABEL, GROUP, KeyField() (+2 more)

### Community 76 - "queue.ts"
Cohesion: 0.57
Nodes (6): buildQueue(), mixByRatio(), quickReview(), readyQueue(), reinsertOffset(), waiting()

### Community 77 - "queue.ts"
Cohesion: 0.19
Nodes (20): autoBlank(), buildManualLesson(), cleanCaption(), clockParts(), clockText(), Cue, cuesToSentences(), dedupe() (+12 more)

### Community 79 - "Exercises.tsx"
Cohesion: 0.27
Nodes (11): hanzi-writer, charDataLoader(), HandwritingPractice(), loadWriter(), strokeColors(), StrokeOrder(), WriterCtor, WritingQuiz() (+3 more)

### Community 81 - "dictation/types.ts"
Cohesion: 0.11
Nodes (18): ALL_LEVELS, DICTATION_LEVELS, DictationFile, DictationFileSchema, DictationLesson, DictationLessonSchema, DictationLine, DictationLineSchema (+10 more)

### Community 82 - "TopicDetailPage.tsx"
Cohesion: 0.10
Nodes (38): dexie-react-hooks, lucide-react, react-router, Mascot(), MascotName, urls, EmptyState(), Kbd() (+30 more)

### Community 83 - "WordComposer.tsx"
Cohesion: 0.15
Nodes (23): DeckSelect(), deckTitleOf(), ensureDefaultDeck(), readLast(), useDeckChoice(), clearComposerDraft(), ComposerDraft, loadComposerDraft() (+15 more)

### Community 84 - "answers.ts"
Cohesion: 0.36
Nodes (11): scoreSpeech(), alignmentScore(), alignTokens(), checkSentence(), checkWord(), CONTRACTIONS, isNearMiss(), levenshtein() (+3 more)

### Community 85 - "SpeechNotice.tsx"
Cohesion: 0.60
Nodes (5): HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice()

### Community 86 - "validate.ts"
Cohesion: 0.15
Nodes (21): erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin(), syllablesInSentence(), buildCandidates(), Ctx (+13 more)

### Community 88 - "settings.ts"
Cohesion: 0.33
Nodes (6): TopicChoice, AppSettings, DEFAULT_SETTINGS, emit(), listeners, optimistic

### Community 89 - "legacyRoutes.ts"
Cohesion: 0.33
Nodes (5): HASHES, KEYS, legacyUrl(), PATHS, VALUES

### Community 90 - "Luyện viết chữ Hán Implementation Plan"
Cohesion: 0.33
Nodes (5): Global Constraints, Luyện viết chữ Hán Implementation Plan, Review Focus, Task 1: `pickWritingRound`, Task 2: `WritingPage` + route + link

### Community 91 - "starter.ts"
Cohesion: 0.40
Nodes (4): RANK, starterRank(), ZH_STARTER, byRoute()

## Knowledge Gaps
- **1 isolated node(s):** `./tsconfig.app.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 522 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Language` connect `Language` to `db/types.ts`, `Button`, `SessionPage.tsx`, `useSettings`, `SettingsPage.tsx`, `WritingPage.tsx`, `LearnPage.tsx`, `grade.ts`, `study/store.ts`, `manage/store.ts`, `resilience.test.ts`, `data-schema.ts`, `common.ts`, `useSpeechCapture.ts`, `spec.ts`, `themes.ts`, `ai.ts`, `WordComposer.tsx`, `InboxPanel.tsx`, `ImagePicker.tsx`, `Exercises.tsx`, `useSpeechCapture.ts`, `comprehensible.ts`, `WordCard`, `SpeechPractice.tsx`, `grade.ts`, `YouTubeTab.tsx`, `engine.test.ts`, `Button`, `DictationLessonPage.tsx`, `db.ts`, `queue.ts`, `dictation/types.ts`, `TopicDetailPage.tsx`, `WordComposer.tsx`, `answers.ts`, `SpeechNotice.tsx`, `validate.ts`, `settings.ts`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `db/types.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11711711711711711 - nodes in this community are weakly interconnected._
- **Why does `cx()` connect `useSettings` to `Button`, `SessionPage.tsx`, `SettingsPage.tsx`, `WritingPage.tsx`, `JourneyPage.tsx`, `grade.ts`, `manage/store.ts`, `HomePage.tsx`, `SpeechPractice.tsx`, `HangmanPage.tsx`, `DictationLessonPage.tsx`, `InboxPanel.tsx`, `ImagePicker.tsx`, `Exercises.tsx`, `WordCard`, `SpeechPractice.tsx`, `keywords.ts`, `YouTubeTab.tsx`, `BackupPage.tsx`, `Button`, `ApiKeysPage.tsx`, `Exercises.tsx`, `TopicDetailPage.tsx`, `WordComposer.tsx`, `SpeechNotice.tsx`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.08038914490527393 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `db/types.ts`, `Button`, `SessionPage.tsx`, `SettingsPage.tsx`, `WritingPage.tsx`, `LearnPage.tsx`, `JourneyPage.tsx`, `grade.ts`, `manage/store.ts`, `HomePage.tsx`, `data-schema.ts`, `LibraryPage.tsx`, `Language`, `package.json`, `useSpeechCapture.ts`, `SpeechPractice.tsx`, `spec.ts`, `HangmanPage.tsx`, `themes.ts`, `ai.ts`, `WordComposer.tsx`, `ImagePicker.tsx`, `useSpeechCapture.ts`, `ActiveClock`, `useSpeechCapture.ts`, `comprehensible.ts`, `WordCard`, `chinese.ts`, `SpeechPractice.tsx`, `autoBackup.ts`, `grade.ts`, `keywords.ts`, `YouTubeTab.tsx`, `engine.test.ts`, `update.test.ts`, `comeback.ts`, `Button`, `lessons-data.test.ts`, `DictationLessonPage.tsx`, `db.ts`, `status.ts`, `ApiKeysPage.tsx`, `queue.ts`, `queue.ts`, `TopicDetailPage.tsx`, `WordComposer.tsx`, `answers.ts`, `validate.ts`, `legacyRoutes.ts`, `starter.ts`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._
# Graph Report - vocamaster  (2026-12-23)

## Corpus Check
- 743 files · ~4,913,490 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 2236 nodes · 7647 edges · 97 communities (91 shown, 6 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 79 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f8ba8d5f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- useSettings
- react
- SessionPage.tsx
- dependencies
- useSettings
- speech.ts
- practiceHref
- BossGamePage.tsx
- adventure.ts
- kinds.ts
- study/store.ts
- zhGames.ts
- resilience.test.ts
- StatsPage.tsx
- cards.ts
- tools
- TopicDetailPage.tsx
- SettingsPage.tsx
- SyncEngine
- validate.ts
- normalize.ts
- vitest
- devDependencies
- boss.ts
- backup.ts
- ShareReceiverPage.tsx
- compilerOptions
- spec.ts
- cx
- ui.tsx
- hangman.ts
- AdventurePage.tsx
- data-schema.ts
- WordComposer.tsx
- chinese.ts
- compilerOptions
- DictationPage.tsx
- manage/store.ts
- shuffle
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- foundation.ts
- useStudyReminder.ts
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- allowScripts
- importer.ts
- Exercises.tsx
- extras
- chinese.ts
- adventureScene.ts
- reminder-sw.js
- WritingPage.tsx
- SyncWelcome.tsx
- cx
- Rà soát câu ví dụ (cập nhật 2026-11-15)
- YouTubeTab.tsx
- vercel.json
- db/types.ts
- tsconfig.json
- CLAUDE.md
- dev-entrypoint.sh
- cloud.ts
- ai.ts
- comprehensible.ts
- scripts/enrich.ts
- vite.config.ts
- tsconfig.test.json
- Button
- lessons-data.test.ts
- dictation/store.ts
- plan.ts
- fsrs.ts
- WritingPage.tsx
- SpeechPractice.tsx
- grade.ts
- transcript.ts
- 2026-12-06-hanzi-writing-design.md
- PageHeader
- main.tsx
- dictation/types.ts
- TopicDetailPage.tsx
- add/store.ts
- DictationPage.tsx
- allowScripts
- pinyin.ts
- dictation/types.ts
- Thiết kế: "Mèo phiêu lưu ký"
- comeback.ts
- LibraryPage.tsx
- WordCard
- engine.test.ts
- update.test.ts
- english.ts
- YTPlayer
- sync/capture.ts

## God Nodes (most connected - your core abstractions)
1. `cx()` - 175 edges
2. `Button()` - 118 edges
3. `Card()` - 87 edges
4. `useSettings()` - 84 edges
5. `Language` - 80 edges
6. `vitest` - 70 edges
7. `react` - 66 edges
8. `SessionPage()` - 61 edges
9. `WordCard` - 58 edges
10. `lucide-react` - 55 edges

## Surprising Connections (you probably didn't know these)
- `Ranh giới` --references--> `practiceHref()`  [INFERRED]
  docs/superpowers/specs/2026-12-23-boss-game-design.md → src/features/study/items.ts
- `Task 1: Game logic` --references--> `WordCard`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/db/types.ts
- `Task 2: `WritingPage` + route + link` --references--> `WritingPage()`  [INFERRED]
  docs/superpowers/plans/2026-12-06-hanzi-writing.md → src/pages/WritingPage.tsx
- `Task 1: Game logic` --references--> `meaningOf()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/features/study/spec.ts
- `Thiết kế` --references--> `useSpeak()`  [INFERRED]
  docs/superpowers/specs/2026-11-30-hangman-design.md → src/hooks/useSpeak.ts

## Import Cycles
- 2-file cycle: `src/components/Mascot.tsx -> src/components/ui.tsx -> src/components/Mascot.tsx`

## Communities (97 total, 6 thin omitted)

### Community 0 - "useSettings"
Cohesion: 0.13
Nodes (25): InlineImageKey(), submit(), TopicChoice, useSpeak(), aiAccess(), providerOf(), checkApiKey(), KeyName (+17 more)

### Community 1 - "react"
Cohesion: 0.19
Nodes (17): react, HandsFreePage, FlipCard(), hasVoice(), sleep(), speakAndWait(), stopSpeaking(), SpeakerVoices() (+9 more)

### Community 2 - "SessionPage.tsx"
Cohesion: 0.09
Nodes (40): LangMark(), HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice(), CharProgress, CharState (+32 more)

### Community 3 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, @anthropic-ai/sdk@^1.3.0, dexie@^4.4.7, dexie-cloud-addon@^4.4.16, dexie-react-hooks@^4.4.0, emojilib@^4.0.3, hanzi-writer@^3.7.3, lucide-react@^1.64.0 (+11 more)

### Community 4 - "useSettings"
Cohesion: 0.15
Nodes (31): CharReading, ChineseChars(), ChineseText(), HanVietLine(), loadPinyin(), PinyinFn, RadicalChips(), TONE_CLASS (+23 more)

### Community 5 - "speech.ts"
Cohesion: 0.27
Nodes (16): altVoice(), canSpeak(), effectiveRate(), isRoboticVoice(), listVoices(), loadVoices(), matchesLanguage(), norm() (+8 more)

### Community 6 - "practiceHref"
Cohesion: 0.11
Nodes (15): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Cách tiếp cận đã chọn, Mục đích, Thiết kế: game Hangman tiếng Anh ("Mèo leo thang"), Để người làm tự quyết, Chọn từ, Cấu trúc code (+7 more)

### Community 7 - "BossGamePage.tsx"
Cohesion: 0.12
Nodes (32): BOSS_X, LANES, move(), blob(), BOSS_COLORS, BOSS_NAMES, burst(), Ctx (+24 more)

### Community 8 - "adventure.ts"
Cohesion: 0.09
Nodes (51): ask(), AskMode, at(), COLS, DIRS, distances(), faint(), Fight (+43 more)

### Community 9 - "kinds.ts"
Cohesion: 0.08
Nodes (25): diff(), Dirty, SyncItem, ADAPTERS, Card, cardPersonal(), deckAdapter, DEVICE_ONLY_APP (+17 more)

### Community 10 - "study/store.ts"
Cohesion: 0.12
Nodes (31): LearnPage, rampLimit(), Kbd(), RANK, starterRank(), ZH_STARTER, buildSessionQueue(), byRoute() (+23 more)

### Community 11 - "zhGames.ts"
Cohesion: 0.08
Nodes (49): COLORS, Confetti(), CatEvent, catLine(), KIND, SASSY, toneRoast(), catReply() (+41 more)

### Community 12 - "resilience.test.ts"
Cohesion: 0.18
Nodes (16): food, put(), ACTIVE_SESSION_KEY, chain, clearActiveSession(), dayOf(), enqueue(), loadActiveSession() (+8 more)

### Community 13 - "StatsPage.tsx"
Cohesion: 0.10
Nodes (40): ReviewLog, getCharProgress(), LevelInfo, levelInfo(), RANKS, totalXp(), XP_CORRECT, XP_WRONG (+32 more)

### Community 14 - "cards.ts"
Cohesion: 0.11
Nodes (19): Highlighted(), buildWordCard(), LinkableWord, linkKeywords(), SENTENCE_PERSONAL_FIELDS, SituationFile, SituationFileSchema, SituationSentenceSchema (+11 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "TopicDetailPage.tsx"
Cohesion: 0.16
Nodes (20): DailyCounts, studyClock(), counted(), countedMs(), DailyGoal, estimateSessionMinutes(), EXTRA_ROUND_SEC, forgetRate() (+12 more)

### Community 17 - "SettingsPage.tsx"
Cohesion: 0.16
Nodes (20): parseBoundedInt(), applyTheme(), getTheme(), media(), Theme, watchSystemTheme(), Fold(), Group() (+12 more)

### Community 18 - "SyncEngine"
Cohesion: 0.15
Nodes (6): onLocalChange(), SyncKind, lastTouched(), SyncEngine, device(), KindAdapter

### Community 19 - "validate.ts"
Cohesion: 0.10
Nodes (36): { ctx, zhRaw }, proposals, raws, batchStates(), cachedIds(), download(), main(), Source (+28 more)

### Community 20 - "normalize.ts"
Cohesion: 0.18
Nodes (27): log(), readLines(), buildCedict(), buildChinese(), buildCvdictCompact(), buildEnglish(), CsvRow, cvKey() (+19 more)

### Community 21 - "vitest"
Cohesion: 0.11
Nodes (29): relinkSentences(), aiPatch(), AiWordInfo, emptyDraft(), prefillWord(), resolveEnglishBase(), run, swimming (+21 more)

### Community 22 - "devDependencies"
Cohesion: 0.10
Nodes (25): devDependencies, csv-parse@^7.0.3, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, tsx@^4.23.15, @types/node@^26.6.6, @types/react@^19.3.0, @types/react-dom@^19.3.0 (+17 more)

### Community 23 - "boss.ts"
Cohesion: 0.08
Nodes (41): makeAsk(), answer(), ask(), BOSS_HP, COLUMN_GAP, confusable(), GameEvent, GameState (+33 more)

### Community 24 - "backup.ts"
Cohesion: 0.08
Nodes (43): BackupPage, ToastMessage, useToast(), BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), chooseBackupDir() (+35 more)

### Community 25 - "ShareReceiverPage.tsx"
Cohesion: 0.09
Nodes (28): CardType, LadderLevel, ExerciseResult, AnswerSignal, applyLadder(), availableExercises(), CardCapabilities, EXERCISE_LABEL (+20 more)

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "spec.ts"
Cohesion: 0.16
Nodes (23): WordTarget, buildSentenceSpec(), buildWordSpec(), cap(), capabilities(), choice(), ChoiceOption, escapeRe() (+15 more)

### Community 28 - "cx"
Cohesion: 0.10
Nodes (38): Brand(), Layout(), NAV, ProgressCard(), SideLink(), MascotName, urls, DayStamp() (+30 more)

### Community 29 - "ui.tsx"
Cohesion: 0.08
Nodes (25): AddPage, AdventurePage, ApiKeysPage, App(), BossGamePage, ChainGamePage, DataDecksPage, DictationLessonPage (+17 more)

### Community 30 - "hangman.ts"
Cohesion: 0.12
Nodes (37): Review Focus, Task 1: Game logic, Task 2: Hangman page and route, Task 3: Entry points, Task 4: Final check, allRevealed(), comboMultiplier(), guessLetter() (+29 more)

### Community 31 - "AdventurePage.tsx"
Cohesion: 0.11
Nodes (25): Adventure, buy(), Save, toSave(), AdventureView, newAdventureView(), stepAdventureView(), loadGameWords() (+17 more)

### Community 32 - "data-schema.ts"
Cohesion: 0.10
Nodes (19): zod@^4.6.7, zod, CollocationSchema, EN_LEVELS, Example, ExampleSchema, LanguageSchema, LEVEL_RANK (+11 more)

### Community 33 - "WordComposer.tsx"
Cohesion: 0.17
Nodes (21): DeckSelect(), deckTitleOf(), ensureDefaultDeck(), readLast(), useDeckChoice(), clearComposerDraft(), loadComposerDraft(), saveComposerDraft() (+13 more)

### Community 34 - "chinese.ts"
Cohesion: 0.14
Nodes (24): buildCandidates(), check(), gatherExamples(), norm(), now, countHanzi(), containsEnglishWord(), englishMatchPatterns() (+16 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "DictationPage.tsx"
Cohesion: 0.12
Nodes (32): ProgressBar(), attemptScore(), gradeLine(), isPerfect(), clozeParts(), gapsReading(), hintText(), lineSeed() (+24 more)

### Community 37 - "manage/store.ts"
Cohesion: 0.17
Nodes (28): inputClass, selectClass, db, defaultDeckTitle(), userSentenceDeck(), saveLinesToLibrary(), defaultDeckId(), kindOf() (+20 more)

### Community 38 - "shuffle"
Cohesion: 0.18
Nodes (13): vitest, PlacementPage, knownBands(), pickPlacementQuestions(), PlacementWord, words, wordsInBands(), applyPlacement() (+5 more)

### Community 39 - "VocaMaster"
Cohesion: 0.14
Nodes (13): 10. Cấu trúc thư mục, 11. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Đồng bộ giữa các thiết bị (không bắt buộc), 6. Bắt câu (+5 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "foundation.ts"
Cohesion: 0.29
Nodes (3): FOUNDATION_IDS, interleaveFoundation(), SET

### Community 42 - "useStudyReminder.ts"
Cohesion: 0.26
Nodes (15): buildIcs(), isReminderDue(), localDayKey(), pad(), parseTime(), ReminderSettings(), toggle(), checkNow() (+7 more)

### Community 43 - "ActiveClock"
Cohesion: 0.24
Nodes (5): ActiveClock, ACTIVITY, IDLE_GAP_MS, clockAt(), useActiveClock()

### Community 44 - "Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)"
Cohesion: 0.18
Nodes (10): EN A2 (20/1411), EN B1 (20/2445), EN B2 (20/2778), EN C1 (20/1064), Mẫu kiểm tra thủ công (20 mục/cấp, seed 42), ZH HSK1 (20/508), ZH HSK2 (20/752), ZH HSK3 (20/955) (+2 more)

### Community 45 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, data:enrich, data:fetch, data:normalize, data:validate, dev, preview (+3 more)

### Community 46 - "allowScripts"
Cohesion: 0.14
Nodes (14): createSilenceDetector(), SilenceEvent, SilenceOptions, run(), captureErrorMessage(), CaptureMode, CaptureStatus, RecognitionAlternative (+6 more)

### Community 47 - "importer.ts"
Cohesion: 0.14
Nodes (31): OnboardingPage, buildSituationCards(), situationDeckId(), deckTitle(), importSituations(), importWordDeck(), loadManifest(), Manifest (+23 more)

### Community 48 - "Exercises.tsx"
Cohesion: 0.27
Nodes (12): DiffView(), zhFont(), AudioButton(), ChoiceExercise(), PromptView(), ReorderExercise(), SpeakExercise(), TypeExercise() (+4 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "chinese.ts"
Cohesion: 0.14
Nodes (21): applyTone(), containsChineseWord(), MARK_TO_TONE, numericToMarks(), segmentChinese(), splitTone(), TONE_MARKS, toneVariants() (+13 more)

### Community 51 - "adventureScene.ts"
Cohesion: 0.23
Nodes (17): biome(), sealsNeeded(), blob(), BOSS_COLORS, creature(), Ctx, drawAdventure(), drawFight() (+9 more)

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - "WritingPage.tsx"
Cohesion: 0.14
Nodes (20): Global Constraints, Luyện viết chữ Hán Implementation Plan, Review Focus, Task 1: `pickWritingRound`, Task 2: `WritingPage` + route + link, Thiết kế, exampleFor(), hanCount() (+12 more)

### Community 54 - "SyncWelcome.tsx"
Cohesion: 0.17
Nodes (22): alertText(), EmailLoginForm(), SyncInteractionDialog(), TITLES, PHASE_LABEL, SyncPanel(), Shell(), SyncNudge() (+14 more)

### Community 55 - "cx"
Cohesion: 0.11
Nodes (30): dexie-react-hooks, StoredImage(), ImageRef, ComposerDraft, ExampleOption, ImageChoice, ImagePicker(), KEY_HELP (+22 more)

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 57 - "YouTubeTab.tsx"
Cohesion: 0.14
Nodes (27): RenameForm(), clearLessonProgress(), deleteVideoLesson(), setVideoPinned(), useVideoLessons(), buildVideoLesson(), cleanTitle(), fetchVideoTitle() (+19 more)

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 59 - "db/types.ts"
Cohesion: 0.25
Nodes (14): VocaDB, Deck, Dialogue, DialogueLine, SentenceCard, Setting, StoredImage, StudyState (+6 more)

### Community 63 - "cloud.ts"
Cohesion: 0.17
Nodes (14): errText(), initSync(), listeners, logout(), restore(), setStatus(), start(), status (+6 more)

### Community 64 - "ai.ts"
Cohesion: 0.16
Nodes (25): @anthropic-ai/sdk, AI_PROVIDERS, AiError, AiProvider, AiSentenceInfo, aiSentenceInfo(), AiSpeakingFeedback, aiSpeakingFeedback() (+17 more)

### Community 65 - "comprehensible.ts"
Cohesion: 0.36
Nodes (9): companionContent(), refreshCompanions(), coveredByKnown(), easiest(), isComprehensible(), known, unknownWords(), ensureCompanionSentence() (+1 more)

### Community 66 - "scripts/enrich.ts"
Cohesion: 0.11
Nodes (25): AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, collectBatches(), confirm(), EnBatch (+17 more)

### Community 67 - "vite.config.ts"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 68 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 69 - "Button"
Cohesion: 0.13
Nodes (31): lucide-react, ShareReceiverPage, Button(), Card(), addCaptured(), CaptureGuide(), BulkWords(), Candidate (+23 more)

### Community 70 - "lessons-data.test.ts"
Cohesion: 0.14
Nodes (16): all, DATA, EN_ORDER, enCoverage(), enLowest, enWords, files, knownZh() (+8 more)

### Community 71 - "dictation/store.ts"
Cohesion: 0.19
Nodes (18): LineGrade, cache, capVideos(), createdAt(), EMPTY, freshProgress(), getDictationState(), getVideoLessons() (+10 more)

### Community 72 - "plan.ts"
Cohesion: 0.39
Nodes (5): ManifestDeck, levelLadder(), ORDER, starterPlan(), decks

### Community 73 - "fsrs.ts"
Cohesion: 0.14
Nodes (19): FIRST_REVIEW_MAX_DAYS, isShortTerm(), LEARNING_STEPS, RELEARNING_STEPS, reviewCard(), scheduler(), schedulers, t0 (+11 more)

### Community 74 - "WritingPage.tsx"
Cohesion: 0.33
Nodes (9): hanzi-writer, charDataLoader(), HandwritingPractice(), loadWriter(), strokeColors(), StrokeOrder(), WriterCtor, WritingQuiz() (+1 more)

### Community 75 - "SpeechPractice.tsx"
Cohesion: 0.16
Nodes (23): pinyin-pro, applyHintCap(), bestOfAlternatives(), CharPinyin, chineseNumber(), EN_ONES, EN_TENS, englishNumberWords() (+15 more)

### Community 76 - "grade.ts"
Cohesion: 0.17
Nodes (25): blankReading(), canonicalEnglish(), englishParts(), gradeChinese(), GradedToken, gradeEnglish(), hanziWithReadings(), MAX_TRIES (+17 more)

### Community 77 - "transcript.ts"
Cohesion: 0.20
Nodes (19): autoBlank(), buildManualLesson(), cleanCaption(), clockParts(), clockText(), Cue, cuesToSentences(), dedupe() (+11 more)

### Community 79 - "PageHeader"
Cohesion: 0.17
Nodes (12): react-router, SourcesPage, PageHeader(), HASHES, KEYS, legacyUrl(), PATHS, VALUES (+4 more)

### Community 81 - "dictation/types.ts"
Cohesion: 0.12
Nodes (17): ALL_LEVELS, DICTATION_LEVELS, DictationFile, DictationLesson, DictationLessonSchema, DictationLine, DictationLineSchema, KIND_LABEL (+9 more)

### Community 82 - "TopicDetailPage.tsx"
Cohesion: 0.15
Nodes (28): TopicsPage, promote(), isNewWord(), promoteCard(), foundationFits(), parseTopicScope(), topicDetailHref(), topicSessionHref() (+20 more)

### Community 83 - "add/store.ts"
Cohesion: 0.15
Nodes (23): Badge(), Register, SentenceSource, enrichWordWithAi(), addInboxSentence(), approveSentence(), deleteSentence(), ensureDeck() (+15 more)

### Community 84 - "DictationPage.tsx"
Cohesion: 0.11
Nodes (34): Mascot(), EmptyState(), dayNumber(), defaultLevel(), estimateSeconds(), formatDuration(), Gap, gapCandidates() (+26 more)

### Community 85 - "allowScripts"
Cohesion: 0.67
Nodes (3): allowScripts, esbuild@0.28.2, tesseract.js

### Community 86 - "pinyin.ts"
Cohesion: 0.47
Nodes (7): erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin(), syllablesInSentence(), normalizePinyin()

### Community 87 - "dictation/types.ts"
Cohesion: 0.20
Nodes (12): TopicScope, THEME_OVERRIDES, ThemeStats, LABEL_THEME, byId, data, FILES, Theme (+4 more)

### Community 88 - "Thiết kế: "Mèo phiêu lưu ký""
Cohesion: 0.29
Nodes (6): Câu hỏi theo ngôn ngữ, Cấu trúc code, Luật chơi, Mục đích, Ranh giới, Thiết kế: "Mèo phiêu lưu ký"

### Community 89 - "comeback.ts"
Cohesion: 0.20
Nodes (13): ts-fsrs@^6.0.0, ts-fsrs, byRisk(), dailyReviewCapacity(), forgetRisk(), isComeback(), RAMP, rampFactor() (+5 more)

### Community 90 - "LibraryPage.tsx"
Cohesion: 0.12
Nodes (26): SITUATION_TITLES, DeckScope, deckScope(), isCompanionDeck(), DeckFilter(), SelectMark(), SelectToggle(), useDefaultLanguage() (+18 more)

### Community 91 - "WordCard"
Cohesion: 0.15
Nodes (13): WordCard, Ask, PlayOptions, GameOptions, Question, Question, IntroSpec, SpecContext (+5 more)

### Community 92 - "engine.test.ts"
Cohesion: 0.21
Nodes (6): dexie, fake-indexeddb, NEW_STUDY_STATE, opened, needsImport(), missingBuiltinDecks()

### Community 93 - "update.test.ts"
Cohesion: 0.21
Nodes (11): A, apple(), B, importWith(), learn(), meta, P, pear() (+3 more)

### Community 94 - "english.ts"
Cohesion: 0.27
Nodes (11): adjForms(), ADJS, englishWordForms(), MODALS, nounForms(), PLURALS, sForm(), shouldDouble() (+3 more)

### Community 96 - "sync/capture.ts"
Cohesion: 0.29
Nodes (4): captureMiddleware, ChangeListener, listeners, TABLE_KIND

## Knowledge Gaps
- **1 isolated node(s):** `./tsconfig.app.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 573 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Language` connect `db/types.ts` to `useSettings`, `react`, `SessionPage.tsx`, `useSettings`, `speech.ts`, `study/store.ts`, `cards.ts`, `validate.ts`, `vitest`, `backup.ts`, `spec.ts`, `data-schema.ts`, `WordComposer.tsx`, `chinese.ts`, `manage/store.ts`, `allowScripts`, `importer.ts`, `Exercises.tsx`, `cx`, `YouTubeTab.tsx`, `ai.ts`, `comprehensible.ts`, `scripts/enrich.ts`, `Button`, `dictation/store.ts`, `plan.ts`, `SpeechPractice.tsx`, `grade.ts`, `transcript.ts`, `dictation/types.ts`, `TopicDetailPage.tsx`, `add/store.ts`, `DictationPage.tsx`, `dictation/types.ts`, `LibraryPage.tsx`, `engine.test.ts`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `useSettings` be split into smaller, more focused modules?**
  _Cohesion score 0.1310483870967742 - nodes in this community are weakly interconnected._
- **Why does `cx()` connect `cx` to `useSettings`, `react`, `SessionPage.tsx`, `useSettings`, `BossGamePage.tsx`, `study/store.ts`, `zhGames.ts`, `StatsPage.tsx`, `SettingsPage.tsx`, `backup.ts`, `ShareReceiverPage.tsx`, `hangman.ts`, `AdventurePage.tsx`, `WordComposer.tsx`, `DictationPage.tsx`, `manage/store.ts`, `shuffle`, `useStudyReminder.ts`, `importer.ts`, `Exercises.tsx`, `WritingPage.tsx`, `SyncWelcome.tsx`, `cx`, `YouTubeTab.tsx`, `Button`, `WritingPage.tsx`, `SpeechPractice.tsx`, `TopicDetailPage.tsx`, `add/store.ts`, `DictationPage.tsx`, `LibraryPage.tsx`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `SessionPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09371980676328502 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `shuffle` to `useSettings`, `SessionPage.tsx`, `speech.ts`, `adventure.ts`, `study/store.ts`, `zhGames.ts`, `resilience.test.ts`, `StatsPage.tsx`, `cards.ts`, `TopicDetailPage.tsx`, `SettingsPage.tsx`, `vitest`, `devDependencies`, `boss.ts`, `backup.ts`, `ShareReceiverPage.tsx`, `hangman.ts`, `WordComposer.tsx`, `chinese.ts`, `manage/store.ts`, `useStudyReminder.ts`, `ActiveClock`, `allowScripts`, `chinese.ts`, `WritingPage.tsx`, `cx`, `YouTubeTab.tsx`, `db/types.ts`, `ai.ts`, `comprehensible.ts`, `Button`, `lessons-data.test.ts`, `dictation/store.ts`, `plan.ts`, `fsrs.ts`, `SpeechPractice.tsx`, `grade.ts`, `transcript.ts`, `PageHeader`, `TopicDetailPage.tsx`, `add/store.ts`, `DictationPage.tsx`, `pinyin.ts`, `dictation/types.ts`, `comeback.ts`, `LibraryPage.tsx`, `WordCard`, `engine.test.ts`, `update.test.ts`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
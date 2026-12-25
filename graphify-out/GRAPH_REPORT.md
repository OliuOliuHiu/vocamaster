# Graph Report - vocamaster  (2026-12-25)

## Corpus Check
- 744 files · ~4,915,978 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 2280 nodes · 7753 edges · 99 communities (93 shown, 6 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 81 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c3bbc014`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- vitest
- Exercises.tsx
- SessionPage.tsx
- dependencies
- useSettings
- SettingsPage.tsx
- useProgress.ts
- bossScene.ts
- adventure.ts
- kinds.ts
- study/store.ts
- zhGames.ts
- ladder.ts
- StatsPage.tsx
- importer.test.ts
- tools
- TopicDetailPage.tsx
- SettingsPage.tsx
- SyncEngine
- common.ts
- normalize.ts
- WordComposer.tsx
- devDependencies
- boss.ts
- Layout.tsx
- data-schema.ts
- compilerOptions
- spec.ts
- Layout.tsx
- legacyRoutes.ts
- hangman.ts
- common.ts
- adventureScene.ts
- PageHeader
- chinese.ts
- compilerOptions
- DictationPage.tsx
- db
- OnboardingPage.tsx
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- SessionPage.tsx
- HomePage.tsx
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- allowScripts
- DataDecksPage.tsx
- Card
- extras
- ui.tsx
- practiceHref
- reminder-sw.js
- WritingPage.tsx
- plan.ts
- ai.ts
- Rà soát câu ví dụ (cập nhật 2026-11-15)
- YouTubeTab.tsx
- vercel.json
- db/types.ts
- tsconfig.json
- CLAUDE.md
- dev-entrypoint.sh
- LearnPage.tsx
- update.test.ts
- study/store.ts
- data-schema.ts
- vite.config.ts
- tsconfig.test.json
- Button
- useStudyReminder.ts
- dictation/store.ts
- viReading.ts
- fsrs.ts
- Button
- engine.test.ts
- grade.ts
- transcript.ts
- 2026-12-06-hanzi-writing-design.md
- english.ts
- HandsFreePage.tsx
- dictation/types.ts
- TopicDetailPage.tsx
- add/store.ts
- DictationPage.tsx
- LookupProvider.tsx
- validate.ts
- .reconcileChunk
- Thiết kế: "Mèo phiêu lưu ký"
- dictation/types.ts
- draft.ts
- engine.ts
- plan.ts
- Thiết kế: game đấu boss ("Mèo đấu Quái Quên")
- sync/capture.ts
- main.tsx
- SpeechNotice.tsx
- distractors.ts
- allowScripts

## God Nodes (most connected - your core abstractions)
1. `cx()` - 177 edges
2. `Button()` - 121 edges
3. `Card()` - 88 edges
4. `useSettings()` - 84 edges
5. `Language` - 78 edges
6. `vitest` - 70 edges
7. `react` - 66 edges
8. `SessionPage()` - 65 edges
9. `WordCard` - 58 edges
10. `lucide-react` - 55 edges

## Surprising Connections (you probably didn't know these)
- `Task 2: `WritingPage` + route + link` --references--> `WritingPage()`  [INFERRED]
  docs/superpowers/plans/2026-12-06-hanzi-writing.md → src/pages/WritingPage.tsx
- `Task 1: Game logic` --references--> `WordCard`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/db/types.ts
- `Task 2: Hangman page and route` --references--> `isLeech()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/lib/status.ts
- `Review Focus` --references--> `useKeys()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/hooks/useKeys.ts
- `Thiết kế` --references--> `useKeys()`  [INFERRED]
  docs/superpowers/specs/2026-11-30-hangman-design.md → src/hooks/useKeys.ts

## Import Cycles
- 2-file cycle: `src/components/Mascot.tsx -> src/components/ui.tsx -> src/components/Mascot.tsx`

## Communities (99 total, 6 thin omitted)

### Community 0 - "vitest"
Cohesion: 0.15
Nodes (25): cx(), DeckScope, deckScope(), DeckFilter(), SelectMark(), SelectToggle(), CardStatus, isLeech() (+17 more)

### Community 1 - "Exercises.tsx"
Cohesion: 0.10
Nodes (27): hanzi-writer@^3.7.3, hanzi-writer, StickyActions(), shortMeaning(), splitKnown(), WordGloss(), charDataLoader(), HandwritingPractice() (+19 more)

### Community 2 - "SessionPage.tsx"
Cohesion: 0.14
Nodes (20): CharProgress, CharState, hanChars(), HandwritingMode, handwritingOn(), mark(), markTraced(), markWritten() (+12 more)

### Community 3 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, @anthropic-ai/sdk@^1.3.0, dexie@^4.4.7, dexie-cloud-addon@^4.4.16, dexie-react-hooks@^4.4.0, emojilib@^4.0.3, lucide-react@^1.64.0, pinyin-pro@^3.29.5 (+11 more)

### Community 4 - "useSettings"
Cohesion: 0.16
Nodes (27): CharReading, ChineseChars(), ChineseText(), HanVietLine(), loadPinyin(), PinyinFn, RadicalChips(), TONE_CLASS (+19 more)

### Community 5 - "SettingsPage.tsx"
Cohesion: 0.17
Nodes (18): gameCandidates(), newGame(), pickBossWords(), ROUND_WORDS, loadGameWords(), pick(), Source, SOURCE_LABEL (+10 more)

### Community 6 - "useProgress.ts"
Cohesion: 0.20
Nodes (15): ReviewLog, LevelInfo, levelInfo(), RANKS, totalXp(), XP_CORRECT, XP_WRONG, xpForLevel() (+7 more)

### Community 7 - "bossScene.ts"
Cohesion: 0.14
Nodes (22): BOSS_X, GameState, LANES, blob(), BOSS_COLORS, BOSS_NAMES, burst(), Ctx (+14 more)

### Community 8 - "adventure.ts"
Cohesion: 0.10
Nodes (48): WordCard, Adventure, Ask, ask(), at(), buy(), DIRS, distances() (+40 more)

### Community 9 - "kinds.ts"
Cohesion: 0.09
Nodes (20): diff(), Card, cardPersonal(), deckAdapter, DEVICE_ONLY_APP, DICTATION_FIELDS, DICTATION_MAPS, imageAdapter (+12 more)

### Community 10 - "study/store.ts"
Cohesion: 0.09
Nodes (38): byRisk(), dailyReviewCapacity(), forgetRisk(), isComeback(), RAMP, rampFactor(), rampLimit(), now (+30 more)

### Community 11 - "zhGames.ts"
Cohesion: 0.08
Nodes (50): CatEvent, catLine(), KIND, SASSY, toneRoast(), loadSource(), catReply(), chainPool() (+42 more)

### Community 12 - "ladder.ts"
Cohesion: 0.12
Nodes (20): QueueItem, food, ACTIVE_SESSION_KEY, chain, clearActiveSession(), dayOf(), enqueue(), loadActiveSession() (+12 more)

### Community 13 - "StatsPage.tsx"
Cohesion: 0.14
Nodes (30): ProgressBar(), getCharProgress(), addDays(), dayKey(), DUE_RECALL_GAP_MS, dueRecall(), forecast(), HeatCell (+22 more)

### Community 14 - "importer.test.ts"
Cohesion: 0.19
Nodes (14): buildSituationCards(), buildWordCard(), LinkableWord, SENTENCE_PERSONAL_FIELDS, SITUATION_TITLES, situationDeckId(), SituationFile, SituationFileSchema (+6 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "TopicDetailPage.tsx"
Cohesion: 0.15
Nodes (22): onWriteStepDone(), addExtraTime(), studyClock(), counted(), countedMs(), dailyGoal(), estimateSessionMinutes(), EXTRA_ROUND_SEC (+14 more)

### Community 17 - "SettingsPage.tsx"
Cohesion: 0.16
Nodes (20): parseBoundedInt(), applyTheme(), getTheme(), media(), Theme, watchSystemTheme(), Fold(), Group() (+12 more)

### Community 18 - "SyncEngine"
Cohesion: 0.25
Nodes (4): onLocalChange(), SyncKind, SyncEngine, device()

### Community 19 - "common.ts"
Cohesion: 0.13
Nodes (12): { ctx, zhRaw }, proposals, raws, Source, SOURCES, ENRICHED_DIR, NORMALIZED_DIR, PUBLIC_DATA_DIR (+4 more)

### Community 20 - "normalize.ts"
Cohesion: 0.18
Nodes (27): log(), readLines(), buildCedict(), buildChinese(), buildCvdictCompact(), buildEnglish(), CsvRow, cvKey() (+19 more)

### Community 21 - "WordComposer.tsx"
Cohesion: 0.12
Nodes (25): fake-indexeddb, AiWordInfo, prefillWord(), resolveEnglishBase(), run, swimming, tatoeba, loadTatoebaIndex() (+17 more)

### Community 22 - "devDependencies"
Cohesion: 0.10
Nodes (25): devDependencies, csv-parse@^7.0.3, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, tsx@^4.23.15, @types/node@^26.6.6, @types/react@^19.3.0, @types/react-dom@^19.3.0 (+17 more)

### Community 23 - "boss.ts"
Cohesion: 0.07
Nodes (45): makeAsk(), misspellings(), answer(), ask(), BOSS_HP, COLUMN_GAP, confusable(), GameEvent (+37 more)

### Community 24 - "Layout.tsx"
Cohesion: 0.09
Nodes (39): BackupPage, BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), chooseBackupDir(), DirHandle, filesToPrune() (+31 more)

### Community 25 - "data-schema.ts"
Cohesion: 0.10
Nodes (20): zod@^4.6.7, zod, CollocationSchema, EN_LEVELS, Example, ExampleSchema, LanguageSchema, LEVEL_RANK (+12 more)

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "spec.ts"
Cohesion: 0.13
Nodes (28): WordTarget, chooseDistractors(), buildSentenceSpec(), buildSpec(), buildWordSpec(), cap(), capabilities(), choice() (+20 more)

### Community 28 - "Layout.tsx"
Cohesion: 0.20
Nodes (15): Brand(), Layout(), NAV, SideLink(), AutoBackupBanner(), AutoBackupState, BackupNudge(), snoozed() (+7 more)

### Community 29 - "legacyRoutes.ts"
Cohesion: 0.07
Nodes (31): AddPage, AdventurePage, App(), BossGamePage, ChainGamePage, DataDecksPage, DictationLessonPage, DictationPage (+23 more)

### Community 30 - "hangman.ts"
Cohesion: 0.12
Nodes (35): Task 1: Game logic, COLORS, Confetti(), allRevealed(), comboMultiplier(), guessLetter(), guessWord(), Hint (+27 more)

### Community 31 - "common.ts"
Cohesion: 0.11
Nodes (28): Thiết kế, AskMode, flee(), Item, ITEMS, LANDS, PRICE, toSave() (+20 more)

### Community 32 - "adventureScene.ts"
Cohesion: 0.17
Nodes (21): biome(), COLS, ROWS, Spot, AdventureView, blob(), BOSS_COLORS, creature() (+13 more)

### Community 33 - "PageHeader"
Cohesion: 0.13
Nodes (25): react-router, EmptyState(), PageHeader(), isCompanionDeck(), Kbd(), TopicBanner(), topicDetailHref(), themeState() (+17 more)

### Community 34 - "chinese.ts"
Cohesion: 0.14
Nodes (26): check(), applyTone(), containsChineseWord(), countHanzi(), MARK_TO_TONE, numericToMarks(), segmentChinese(), splitTone() (+18 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "DictationPage.tsx"
Cohesion: 0.13
Nodes (24): GradedToken, MODE_NOTE, TypedToken, lineSeed(), nextLineIndex(), saveVideoLesson(), levelLabel(), DictationLessonPage() (+16 more)

### Community 37 - "db"
Cohesion: 0.20
Nodes (22): db, defaultDeckTitle(), userSentenceDeck(), saveLinesToLibrary(), defaultDeckId(), kindOf(), MoveBar(), move() (+14 more)

### Community 38 - "OnboardingPage.tsx"
Cohesion: 0.16
Nodes (21): OnboardingPage, deckTitle(), knownBands(), pickPlacementQuestions(), PlacementWord, words, wordsInBands(), applyPlacement() (+13 more)

### Community 39 - "VocaMaster"
Cohesion: 0.14
Nodes (13): 10. Cấu trúc thư mục, 11. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Đồng bộ giữa các thiết bị (không bắt buộc), 6. Bắt câu (+5 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "SessionPage.tsx"
Cohesion: 0.07
Nodes (45): CardType, LadderLevel, ExerciseResult, decodeItems(), encodeItems(), AnswerSignal, applyLadder(), availableExercises() (+37 more)

### Community 42 - "HomePage.tsx"
Cohesion: 0.20
Nodes (18): ProgressCard(), Mascot(), MascotName, urls, DayStamp(), RankSeal(), StreakFlame(), XpBar() (+10 more)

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
Cohesion: 0.10
Nodes (22): createSilenceDetector(), SilenceEvent, SilenceOptions, run(), defaultLanguage(), useDefaultLanguage(), captureErrorMessage(), CaptureMode (+14 more)

### Community 47 - "DataDecksPage.tsx"
Cohesion: 0.23
Nodes (13): LangMark(), Manifest, setDeckEnabled(), renameDeck(), rememberLanguage(), coverOf(), DataDecksPage(), DeckRow() (+5 more)

### Community 48 - "Card"
Cohesion: 0.14
Nodes (37): zhFont(), ToastMessage, useToast(), Badge(), Card(), clearComposerDraft(), loadComposerDraft(), saveComposerDraft() (+29 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "ui.tsx"
Cohesion: 0.19
Nodes (13): dexie-react-hooks, lucide-react, react, PlacementPage, inputClass, selectClass, useIsMobile(), Variant (+5 more)

### Community 51 - "practiceHref"
Cohesion: 0.14
Nodes (13): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Review Focus, Task 2: Hangman page and route, Task 3: Entry points, Task 4: Final check, Cách tiếp cận đã chọn, Mục đích (+5 more)

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - "WritingPage.tsx"
Cohesion: 0.13
Nodes (17): Global Constraints, Luyện viết chữ Hán Implementation Plan, Review Focus, Task 1: `pickWritingRound`, Task 2: `WritingPage` + route + link, WritingPage, exampleFor(), hanCount() (+9 more)

### Community 54 - "plan.ts"
Cohesion: 0.19
Nodes (19): Button(), alertText(), EmailLoginForm(), SyncInteractionDialog(), TITLES, PHASE_LABEL, SyncPanel(), Shell() (+11 more)

### Community 55 - "ai.ts"
Cohesion: 0.05
Nodes (63): @anthropic-ai/sdk, ApiKeysPage, ImageRef, ImagePicker(), InlineImageKey(), submit(), KEY_HELP, PendingImage (+55 more)

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 57 - "YouTubeTab.tsx"
Cohesion: 0.17
Nodes (23): RenameForm(), buildVideoLesson(), cleanTitle(), fetchVideoTitle(), formatClock(), guessDuration(), MAX_TITLE, normalizeLevel() (+15 more)

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 59 - "db/types.ts"
Cohesion: 0.17
Nodes (19): dexie, VocaDB, Deck, Dialogue, DialogueLine, SentenceCard, Setting, StoredImage (+11 more)

### Community 63 - "LearnPage.tsx"
Cohesion: 0.18
Nodes (17): cloudStatus(), errText(), initSync(), onUser(), listeners, logout(), onVisibility(), restore() (+9 more)

### Community 64 - "update.test.ts"
Cohesion: 0.22
Nodes (10): importWordDeck(), wordDeckId(), A, apple(), B, importWith(), meta, P (+2 more)

### Community 65 - "study/store.ts"
Cohesion: 0.32
Nodes (10): companionContent(), refreshCompanions(), coveredByKnown(), easiest(), isComprehensible(), known, unknownWords(), ensureCompanionSentence() (+2 more)

### Community 66 - "data-schema.ts"
Cohesion: 0.10
Nodes (37): AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, batchStates(), cachedIds(), collectBatches() (+29 more)

### Community 67 - "vite.config.ts"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 68 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 69 - "Button"
Cohesion: 0.16
Nodes (20): vitest, SentenceSource, addInboxSentence(), addCaptured(), Candidate, CandidateList(), OCR_LANGS, OcrImport() (+12 more)

### Community 70 - "useStudyReminder.ts"
Cohesion: 0.29
Nodes (14): buildIcs(), isReminderDue(), localDayKey(), pad(), parseTime(), ReminderSettings(), toggle(), checkNow() (+6 more)

### Community 71 - "dictation/store.ts"
Cohesion: 0.14
Nodes (26): LineGrade, cache, capVideos(), clearLessonProgress(), createdAt(), deleteVideoLesson(), EMPTY, findLesson() (+18 more)

### Community 72 - "viReading.ts"
Cohesion: 0.20
Nodes (12): FINAL_VI, FINALS, INITIAL_VI, INITIALS, MARK, PALATAL, placeTone(), RETROFLEX (+4 more)

### Community 73 - "fsrs.ts"
Cohesion: 0.17
Nodes (14): ts-fsrs, learn(), FIRST_REVIEW_MAX_DAYS, isShortTerm(), LEARNING_STEPS, RELEARNING_STEPS, reviewCard(), scheduler() (+6 more)

### Community 74 - "Button"
Cohesion: 0.47
Nodes (7): buildQueue(), mixByRatio(), quickReview(), readyQueue(), reinsertOffset(), waiting(), onQuickReview()

### Community 75 - "engine.test.ts"
Cohesion: 0.22
Nodes (7): Fetcher, loadManifest(), WordEntry, opened, needsImport(), missingBuiltinDecks(), restoreBuiltinDecks()

### Community 76 - "grade.ts"
Cohesion: 0.06
Nodes (71): pinyin-pro, DiffView(), attemptScore(), blankReading(), canonicalEnglish(), englishParts(), gradeChinese(), gradeEnglish() (+63 more)

### Community 77 - "transcript.ts"
Cohesion: 0.19
Nodes (20): autoBlank(), buildManualLesson(), cleanCaption(), clockParts(), clockText(), Cue, cuesToSentences(), dedupe() (+12 more)

### Community 79 - "english.ts"
Cohesion: 0.27
Nodes (11): adjForms(), ADJS, englishWordForms(), MODALS, nounForms(), PLURALS, sForm(), shouldDouble() (+3 more)

### Community 80 - "HandsFreePage.tsx"
Cohesion: 0.13
Nodes (34): HandsFreePage, FlipCard(), altVoice(), canSpeak(), effectiveRate(), hasVoice(), isRoboticVoice(), listVoices() (+26 more)

### Community 81 - "dictation/types.ts"
Cohesion: 0.15
Nodes (7): ERRORS, LinePlayer, loadApi(), useVideoPlayer(), Window, YTNamespace, YTPlayer

### Community 82 - "TopicDetailPage.tsx"
Cohesion: 0.12
Nodes (33): isNewWord(), isStudyable(), TopicScope, foundationFits(), parseTopicScope(), topicSessionHref(), THEME_OVERRIDES, enabledWords() (+25 more)

### Community 83 - "add/store.ts"
Cohesion: 0.11
Nodes (25): Highlighted(), linkKeywords(), NEW_STUDY_STATE, relinkSentences(), Register, SentenceKeyword, enrichWordWithAi(), approveSentence() (+17 more)

### Community 84 - "DictationPage.tsx"
Cohesion: 0.12
Nodes (32): clozeParts(), dayNumber(), defaultLevel(), estimateSeconds(), formatDuration(), Gap, gapCandidates(), gapsReading() (+24 more)

### Community 85 - "LookupProvider.tsx"
Cohesion: 0.33
Nodes (10): DeckSelect(), deckTitleOf(), ensureDefaultDeck(), readLast(), useDeckChoice(), userWordDeck(), LookupResult, LookupContext (+2 more)

### Community 86 - "validate.ts"
Cohesion: 0.16
Nodes (20): erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin(), syllablesInSentence(), buildCandidates(), Ctx (+12 more)

### Community 87 - ".reconcileChunk"
Cohesion: 0.23
Nodes (3): agree(), putRow(), KindAdapter

### Community 88 - "Thiết kế: "Mèo phiêu lưu ký""
Cohesion: 0.29
Nodes (6): Câu hỏi theo ngôn ngữ, Cấu trúc code, Luật chơi, Mục đích, Ranh giới, Thiết kế: "Mèo phiêu lưu ký"

### Community 89 - "dictation/types.ts"
Cohesion: 0.20
Nodes (9): ALL_LEVELS, DICTATION_LEVELS, DictationFile, DictationLessonSchema, DictationLine, DictationLineSchema, KIND_LABEL, LESSON_KINDS (+1 more)

### Community 90 - "draft.ts"
Cohesion: 0.33
Nodes (5): ComposerDraft, ExampleOption, ImageChoice, WordDraft, ChineseLookup

### Community 91 - "engine.ts"
Cohesion: 0.25
Nodes (7): SyncDB, Dirty, lastTouched(), SyncItem, ADAPTERS, KIND_ORDER, Personal

### Community 92 - "plan.ts"
Cohesion: 0.39
Nodes (5): ManifestDeck, levelLadder(), ORDER, starterPlan(), decks

### Community 93 - "Thiết kế: game đấu boss ("Mèo đấu Quái Quên")"
Cohesion: 0.29
Nodes (6): Chọn từ, Cấu trúc code, Luật chơi, Mục đích, Thiết kế: game đấu boss ("Mèo đấu Quái Quên"), Tách Hành trình chữ Hán thành game riêng

### Community 94 - "sync/capture.ts"
Cohesion: 0.29
Nodes (4): captureMiddleware, ChangeListener, listeners, TABLE_KIND

### Community 96 - "SpeechNotice.tsx"
Cohesion: 0.60
Nodes (5): HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice()

### Community 98 - "allowScripts"
Cohesion: 0.67
Nodes (3): allowScripts, esbuild@0.28.2, tesseract.js

## Knowledge Gaps
- **1 isolated node(s):** `./tsconfig.app.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 590 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Language` connect `db/types.ts` to `vitest`, `Exercises.tsx`, `useSettings`, `importer.test.ts`, `WordComposer.tsx`, `Layout.tsx`, `data-schema.ts`, `spec.ts`, `PageHeader`, `chinese.ts`, `db`, `OnboardingPage.tsx`, `SessionPage.tsx`, `allowScripts`, `DataDecksPage.tsx`, `Card`, `ai.ts`, `YouTubeTab.tsx`, `study/store.ts`, `data-schema.ts`, `Button`, `dictation/store.ts`, `engine.test.ts`, `grade.ts`, `transcript.ts`, `HandsFreePage.tsx`, `TopicDetailPage.tsx`, `add/store.ts`, `DictationPage.tsx`, `LookupProvider.tsx`, `validate.ts`, `dictation/types.ts`, `draft.ts`, `plan.ts`, `SpeechNotice.tsx`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Exercises.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10158730158730159 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `Button` to `vitest`, `SessionPage.tsx`, `useProgress.ts`, `adventure.ts`, `study/store.ts`, `zhGames.ts`, `ladder.ts`, `StatsPage.tsx`, `importer.test.ts`, `TopicDetailPage.tsx`, `SettingsPage.tsx`, `WordComposer.tsx`, `devDependencies`, `boss.ts`, `Layout.tsx`, `spec.ts`, `hangman.ts`, `PageHeader`, `chinese.ts`, `db`, `OnboardingPage.tsx`, `SessionPage.tsx`, `ActiveClock`, `allowScripts`, `WritingPage.tsx`, `ai.ts`, `YouTubeTab.tsx`, `db/types.ts`, `update.test.ts`, `study/store.ts`, `useStudyReminder.ts`, `dictation/store.ts`, `viReading.ts`, `fsrs.ts`, `Button`, `engine.test.ts`, `grade.ts`, `transcript.ts`, `HandsFreePage.tsx`, `TopicDetailPage.tsx`, `add/store.ts`, `DictationPage.tsx`, `validate.ts`, `draft.ts`, `plan.ts`, `distractors.ts`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Should `SessionPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13768115942028986 - nodes in this community are weakly interconnected._
- **Why does `cx()` connect `vitest` to `Exercises.tsx`, `SessionPage.tsx`, `useSettings`, `SettingsPage.tsx`, `bossScene.ts`, `zhGames.ts`, `StatsPage.tsx`, `SettingsPage.tsx`, `Layout.tsx`, `Layout.tsx`, `hangman.ts`, `common.ts`, `PageHeader`, `DictationPage.tsx`, `db`, `OnboardingPage.tsx`, `SessionPage.tsx`, `HomePage.tsx`, `allowScripts`, `DataDecksPage.tsx`, `Card`, `ui.tsx`, `WritingPage.tsx`, `plan.ts`, `ai.ts`, `YouTubeTab.tsx`, `Button`, `useStudyReminder.ts`, `grade.ts`, `HandsFreePage.tsx`, `TopicDetailPage.tsx`, `DictationPage.tsx`, `LookupProvider.tsx`, `SpeechNotice.tsx`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
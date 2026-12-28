# Graph Report - vol_app  (2026-12-28)

## Corpus Check
- 747 files · ~4,919,261 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 15 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 2252 nodes · 7813 edges · 94 communities (87 shown, 7 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 82 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4908a879`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- LibraryPage.tsx
- DictationLessonPage.tsx
- settings.ts
- dependencies
- Card
- ImagePicker.tsx
- WritingPage.tsx
- useSpeechCapture.ts
- JourneyPage.tsx
- data-schema.ts
- study/store.ts
- manage/store.ts
- resilience.test.ts
- HomePage.tsx
- add/examples.ts
- tools
- LibraryPage.tsx
- SettingsPage.tsx
- OnboardingPage.tsx
- validate.ts
- normalize.ts
- prefill.ts
- package.json
- lib/examples.ts
- lessons-data.test.ts
- topics/store.ts
- compilerOptions
- spec.ts
- WordCard
- check
- HangmanPage.tsx
- engine.test.ts
- HanziWriterViews.tsx
- Language
- WordComposer.tsx
- compilerOptions
- cx
- DataDecksPage.tsx
- engine.ts
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- SessionPage.tsx
- settings.ts
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- useSpeechCapture.ts
- OnboardingPage.tsx
- grade.ts
- extras
- TopicDetailPage.tsx
- legacyRoutes.ts
- reminder-sw.js
- Layout.tsx
- english.ts
- keywords.ts
- Rà soát câu ví dụ (cập nhật 2026-11-15)
- YouTubeTab.tsx
- vercel.json
- vitest
- tsconfig.json
- CLAUDE.md
- dev-entrypoint.sh
- comprehensible.ts
- Luyện viết chữ Hán Implementation Plan
- main.tsx
- scripts/enrich.ts
- english.ts
- tsconfig.test.json
- Importers.tsx
- FreeSpeakingPage.tsx
- DictationLessonPage.tsx
- chinese.ts
- status.ts
- queue.ts
- backup.ts
- KindAdapter
- queue.ts
- 2026-12-06-hanzi-writing-design.md
- allowScripts
- Confetti
- dictation/types.ts
- themes.ts
- add/store.ts
- lesson.ts
- Language
- check
- Thiết kế: "Mèo phiêu lưu ký"
- dictation/types.ts
- Layout.tsx
- practiceHref
- meaningOf
- package.json
- db/types.ts

## God Nodes (most connected - your core abstractions)
1. `cx()` - 183 edges
2. `Button()` - 124 edges
3. `Card()` - 92 edges
4. `Language` - 85 edges
5. `useSettings()` - 84 edges
6. `vitest` - 71 edges
7. `SessionPage()` - 67 edges
8. `react` - 67 edges
9. `WordCard` - 64 edges
10. `lucide-react` - 56 edges

## Surprising Connections (you probably didn't know these)
- `Task 1: `pickWritingRound`` --references--> `pickWritingRound()`  [INFERRED]
  docs/superpowers/plans/2026-12-06-hanzi-writing.md → src/features/games/writing.ts
- `Task 2: `WritingPage` + route + link` --references--> `WritingPage()`  [INFERRED]
  docs/superpowers/plans/2026-12-06-hanzi-writing.md → src/pages/WritingPage.tsx
- `Task 1: Game logic` --references--> `WordCard`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/db/types.ts
- `Task 2: Hangman page and route` --references--> `practiceHref()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/features/study/items.ts
- `Cách tiếp cận đã chọn` --references--> `practiceHref()`  [INFERRED]
  docs/superpowers/specs/2026-11-30-hangman-design.md → src/features/study/items.ts

## Import Cycles
- 2-file cycle: `src/components/Mascot.tsx -> src/components/ui.tsx -> src/components/Mascot.tsx`

## Communities (94 total, 7 thin omitted)

### Community 0 - "LibraryPage.tsx"
Cohesion: 0.19
Nodes (18): SITUATION_TITLES, DeckScope, deckScope(), DeckFilter(), SelectMark(), SelectToggle(), CardLink(), LibraryPage() (+10 more)

### Community 1 - "DictationLessonPage.tsx"
Cohesion: 0.11
Nodes (32): StickyActions(), useIsMobile(), GradedToken, isPerfect(), MODE_NOTE, TypedToken, lineSeed(), nextLineIndex() (+24 more)

### Community 2 - "settings.ts"
Cohesion: 0.15
Nodes (14): ApiKeysPage, InlineImageKey(), submit(), TopicChoice, checkApiKey(), KeyName, LABEL, AppSettings (+6 more)

### Community 3 - "dependencies"
Cohesion: 0.10
Nodes (20): dependencies, @anthropic-ai/sdk@^1.3.0, dexie@^4.4.7, dexie-cloud-addon@^4.4.16, dexie-react-hooks@^4.4.0, emojilib@^4.0.3, hanzi-writer@^3.7.3, lucide-react@^1.64.0 (+12 more)

### Community 4 - "Card"
Cohesion: 0.10
Nodes (42): lucide-react, react, react-router, GuidePage, PlacementPage, SourcesPage, WritingPage, FlipCard() (+34 more)

### Community 5 - "ImagePicker.tsx"
Cohesion: 0.13
Nodes (24): ImageRef, ImagePicker(), KEY_HELP, PendingImage, EmojiData, emojiKeywords(), loadEmojiData(), STOP (+16 more)

### Community 6 - "WritingPage.tsx"
Cohesion: 0.22
Nodes (13): LevelInfo, levelInfo(), RANKS, totalXp(), XP_CORRECT, XP_WRONG, xpForLevel(), XpLog (+5 more)

### Community 7 - "useSpeechCapture.ts"
Cohesion: 0.13
Nodes (28): Thiết kế, BOSS_X, LANES, blob(), BOSS_COLORS, BOSS_NAMES, burst(), Ctx (+20 more)

### Community 8 - "JourneyPage.tsx"
Cohesion: 0.06
Nodes (83): AdventurePage, Adventure, ask(), AskMode, at(), biome(), buy(), COLS (+75 more)

### Community 9 - "data-schema.ts"
Cohesion: 0.09
Nodes (21): diff(), Card, cardPersonal(), deckAdapter, DEVICE_ONLY_APP, DICTATION_FIELDS, DICTATION_MAPS, imageAdapter (+13 more)

### Community 10 - "study/store.ts"
Cohesion: 0.11
Nodes (37): ts-fsrs, byRisk(), dailyReviewCapacity(), forgetRisk(), isComeback(), RAMP, rampFactor(), rampLimit() (+29 more)

### Community 11 - "manage/store.ts"
Cohesion: 0.09
Nodes (47): ChainGamePage, ToneGamePage, CatEvent, catLine(), KIND, SASSY, toneRoast(), loadSource() (+39 more)

### Community 12 - "resilience.test.ts"
Cohesion: 0.19
Nodes (15): food, ACTIVE_SESSION_KEY, chain, clearActiveSession(), dayOf(), enqueue(), loadActiveSession(), peekActiveSession() (+7 more)

### Community 13 - "HomePage.tsx"
Cohesion: 0.17
Nodes (26): ProgressBar(), addDays(), dayKey(), DUE_RECALL_GAP_MS, dueRecall(), forecast(), HeatCell, heatmap() (+18 more)

### Community 14 - "add/examples.ts"
Cohesion: 0.31
Nodes (7): Highlighted(), SentenceKeyword, CustomExample(), escapeRegExp(), findKeywordSpan(), Span, splitBySpans()

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "LibraryPage.tsx"
Cohesion: 0.15
Nodes (22): DailyCounts, cardCosts(), counted(), countedMs(), DailyGoal, dailyGoal(), estimateSessionMinutes(), EXTRA_ROUND_SEC (+14 more)

### Community 17 - "SettingsPage.tsx"
Cohesion: 0.07
Nodes (61): SettingsPage, buildIcs(), isReminderDue(), localDayKey(), pad(), parseTime(), ReminderSettings(), toggle() (+53 more)

### Community 18 - "OnboardingPage.tsx"
Cohesion: 0.23
Nodes (4): onLocalChange(), SyncKind, SyncEngine, device()

### Community 19 - "validate.ts"
Cohesion: 0.09
Nodes (40): { ctx, zhRaw }, proposals, raws, batchStates(), cachedIds(), collectBatches(), main(), pendingIds() (+32 more)

### Community 20 - "normalize.ts"
Cohesion: 0.20
Nodes (25): log(), readLines(), buildCedict(), buildChinese(), buildCvdictCompact(), buildEnglish(), CsvRow, cvKey() (+17 more)

### Community 21 - "prefill.ts"
Cohesion: 0.15
Nodes (21): linkKeywords(), AiWordInfo, resolveEnglishBase(), findExistingWord(), loadTatoebaIndex(), LookupResult, lookupWord(), clean() (+13 more)

### Community 22 - "package.json"
Cohesion: 0.12
Nodes (17): devDependencies, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, @types/node@^26.6.6, @types/react@^19.3.0, @types/react-dom@^19.3.0, @types/unbzip2-stream@^1.4.3, typescript@^7.0.2 (+9 more)

### Community 23 - "lib/examples.ts"
Cohesion: 0.08
Nodes (52): answer(), ask(), BOSS_HP, COLUMN_GAP, confusable(), gameCandidates(), GameEvent, HEAL_EVERY (+44 more)

### Community 24 - "lessons-data.test.ts"
Cohesion: 0.16
Nodes (22): BackupPage, BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), chooseBackupDir(), DirHandle, filesToPrune() (+14 more)

### Community 25 - "topics/store.ts"
Cohesion: 0.19
Nodes (14): isNewWord(), isStudyable(), FOUNDATION_IDS, foundationFits(), interleaveFoundation(), SET, enabledWords(), foundationWords() (+6 more)

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "spec.ts"
Cohesion: 0.12
Nodes (30): WordTarget, buildSentenceSpec(), buildSpec(), buildWordSpec(), cap(), capabilities(), choice(), ChoiceOption (+22 more)

### Community 28 - "WordCard"
Cohesion: 0.11
Nodes (33): WordCard, Ask, PlayOptions, GameOptions, GameState, Question, bossDamage(), comboMultiplier() (+25 more)

### Community 29 - "check"
Cohesion: 0.11
Nodes (20): AddPage, App(), BossGamePage, DictationLessonPage, DictationPage, HandsFreePage, HangmanPage, LibraryPage (+12 more)

### Community 30 - "HangmanPage.tsx"
Cohesion: 0.12
Nodes (36): Review Focus, Task 1: Game logic, Task 2: Hangman page and route, Task 3: Entry points, Task 4: Final check, allRevealed(), comboMultiplier(), guessLetter() (+28 more)

### Community 31 - "engine.test.ts"
Cohesion: 0.24
Nodes (6): Fetcher, restore(), opened, needsImport(), missingBuiltinDecks(), restoreBuiltinDecks()

### Community 32 - "HanziWriterViews.tsx"
Cohesion: 0.33
Nodes (7): hanzi-writer, charDataLoader(), loadWriter(), strokeColors(), StrokeOrder(), WriterCtor, WritingResult

### Community 33 - "Language"
Cohesion: 0.38
Nodes (9): DeckSelect(), deckTitleOf(), ensureDefaultDeck(), readLast(), useDeckChoice(), userWordDeck(), LookupContext, LookupProvider() (+1 more)

### Community 34 - "WordComposer.tsx"
Cohesion: 0.10
Nodes (30): now, s(), adjForms(), ADJS, containsEnglishWord(), englishMatchPatterns(), englishWordForms(), MODALS (+22 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "cx"
Cohesion: 0.10
Nodes (60): pinyin-pro, CharReading, ChineseChars(), ChineseText(), HanVietLine(), loadPinyin(), PinyinFn, RadicalChips() (+52 more)

### Community 37 - "DataDecksPage.tsx"
Cohesion: 0.13
Nodes (31): DataDecksPage, inputClass, defaultDeckTitle(), setDeckEnabled(), defaultDeckId(), kindOf(), MoveBar(), move() (+23 more)

### Community 38 - "engine.ts"
Cohesion: 0.25
Nodes (7): SyncDB, Dirty, lastTouched(), SyncItem, ADAPTERS, KIND_ORDER, Personal

### Community 39 - "VocaMaster"
Cohesion: 0.14
Nodes (13): 10. Cấu trúc thư mục, 11. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Đồng bộ giữa các thiết bị (không bắt buộc), 6. Bắt câu (+5 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "SessionPage.tsx"
Cohesion: 0.06
Nodes (60): HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice(), LadderLevel, CharProgress, CharState (+52 more)

### Community 42 - "settings.ts"
Cohesion: 0.18
Nodes (21): ProgressCard(), Mascot(), MascotName, urls, DayStamp(), RankSeal(), StreakFlame(), XpBar() (+13 more)

### Community 43 - "ActiveClock"
Cohesion: 0.26
Nodes (4): ActiveClock, ACTIVITY, IDLE_GAP_MS, clockAt()

### Community 44 - "Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)"
Cohesion: 0.18
Nodes (10): EN A2 (20/1411), EN B1 (20/2445), EN B2 (20/2778), EN C1 (20/1064), Mẫu kiểm tra thủ công (20 mục/cấp, seed 42), ZH HSK1 (20/508), ZH HSK2 (20/752), ZH HSK3 (20/955) (+2 more)

### Community 45 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, data:enrich, data:fetch, data:normalize, data:validate, dev, preview (+3 more)

### Community 46 - "useSpeechCapture.ts"
Cohesion: 0.14
Nodes (14): createSilenceDetector(), SilenceEvent, SilenceOptions, run(), captureErrorMessage(), CaptureMode, CaptureStatus, RecognitionAlternative (+6 more)

### Community 47 - "OnboardingPage.tsx"
Cohesion: 0.11
Nodes (31): OnboardingPage, buildSituationCards(), situationDeckId(), deckTitle(), importSituations(), importWordDeck(), loadManifest(), Manifest (+23 more)

### Community 48 - "grade.ts"
Cohesion: 0.07
Nodes (55): attemptScore(), blankReading(), canonicalEnglish(), englishParts(), gradeChinese(), gradeEnglish(), gradeLine(), hanziWithReadings() (+47 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "TopicDetailPage.tsx"
Cohesion: 0.10
Nodes (40): LearnPage, TopicsPage, Button(), EmptyState(), isCompanionDeck(), Kbd(), topicDetailHref(), topicSessionHref() (+32 more)

### Community 51 - "legacyRoutes.ts"
Cohesion: 0.33
Nodes (5): HASHES, KEYS, legacyUrl(), PATHS, VALUES

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - "Layout.tsx"
Cohesion: 0.21
Nodes (11): exampleFor(), hanCount(), pickWritingRound(), ROUND_SIZE, now, writableWords(), WritingItem, meaningOf() (+3 more)

### Community 54 - "english.ts"
Cohesion: 0.19
Nodes (20): SyncPhase, EmailLoginForm(), PHASE_LABEL, SyncPanel(), Shell(), SyncNudge(), SyncWelcome(), useSyncNudge() (+12 more)

### Community 55 - "keywords.ts"
Cohesion: 0.15
Nodes (27): @anthropic-ai/sdk, AI_PROVIDERS, aiAccess(), AiError, AiProvider, AiSentenceInfo, aiSentenceInfo(), AiSpeakingFeedback (+19 more)

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 57 - "YouTubeTab.tsx"
Cohesion: 0.17
Nodes (23): RenameForm(), buildVideoLesson(), cleanTitle(), fetchVideoTitle(), formatClock(), guessDuration(), MAX_TITLE, normalizeLevel() (+15 more)

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 59 - "vitest"
Cohesion: 0.08
Nodes (35): fake-indexeddb, vitest, buildWordCard(), companionContent(), LinkableWord, NEW_STUDY_STATE, SENTENCE_PERSONAL_FIELDS, SituationFile (+27 more)

### Community 63 - "comprehensible.ts"
Cohesion: 0.20
Nodes (14): cloudStatus(), errText(), initSync(), listeners, logout(), onVisibility(), setStatus(), start() (+6 more)

### Community 64 - "Luyện viết chữ Hán Implementation Plan"
Cohesion: 0.33
Nodes (5): Global Constraints, Luyện viết chữ Hán Implementation Plan, Review Focus, Task 1: `pickWritingRound`, Task 2: `WritingPage` + route + link

### Community 66 - "scripts/enrich.ts"
Cohesion: 0.06
Nodes (40): AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, confirm(), EnBatch, EnItem (+32 more)

### Community 67 - "english.ts"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 68 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 69 - "Importers.tsx"
Cohesion: 0.18
Nodes (12): aiPatch(), prefillWord(), run, swimming, tatoeba, markSuggested(), BulkWords(), Candidate (+4 more)

### Community 70 - "FreeSpeakingPage.tsx"
Cohesion: 0.22
Nodes (10): dexie-react-hooks, FreeSpeakingPage, shortMeaning(), splitKnown(), defaultLanguage(), useDefaultLanguage(), readLastLanguage(), candidateWords() (+2 more)

### Community 71 - "DictationLessonPage.tsx"
Cohesion: 0.15
Nodes (25): LineGrade, cache, capVideos(), clearLessonProgress(), createdAt(), deleteVideoLesson(), EMPTY, findLesson() (+17 more)

### Community 72 - "chinese.ts"
Cohesion: 0.14
Nodes (22): applyTone(), containsChineseWord(), countHanzi(), MARK_TO_TONE, numericToMarks(), segmentChinese(), splitTone(), TONE_MARKS (+14 more)

### Community 73 - "status.ts"
Cohesion: 0.24
Nodes (9): FIRST_REVIEW_MAX_DAYS, isShortTerm(), LEARNING_STEPS, RELEARNING_STEPS, reviewCard(), scheduler(), schedulers, t0 (+1 more)

### Community 74 - "queue.ts"
Cohesion: 0.26
Nodes (12): CardType, CardCapabilities, buildQueue(), mixByRatio(), QueueItem, quickReview(), readyQueue(), reinsertOffset() (+4 more)

### Community 75 - "backup.ts"
Cohesion: 0.13
Nodes (19): BACKUP_FORMAT, BACKUP_VERSION, BackupFile, blobToDataUrl(), dataUrlToBlob(), DATE_KEYS, importBackup(), importWordsCsv() (+11 more)

### Community 77 - "queue.ts"
Cohesion: 0.19
Nodes (20): autoBlank(), buildManualLesson(), cleanCaption(), clockParts(), clockText(), Cue, cuesToSentences(), dedupe() (+12 more)

### Community 79 - "allowScripts"
Cohesion: 0.67
Nodes (3): allowScripts, esbuild@0.28.2, tesseract.js

### Community 81 - "dictation/types.ts"
Cohesion: 0.15
Nodes (7): ERRORS, LinePlayer, loadApi(), useVideoPlayer(), Window, YTNamespace, YTPlayer

### Community 82 - "themes.ts"
Cohesion: 0.20
Nodes (13): TopicScope, parseTopicScope(), THEME_OVERRIDES, ThemeStats, isThemeId(), LABEL_THEME, byId, data (+5 more)

### Community 83 - "add/store.ts"
Cohesion: 0.16
Nodes (23): db, relinkSentences(), Register, SentenceSource, enrichWordWithAi(), addInboxSentence(), approveSentence(), deleteSentence() (+15 more)

### Community 84 - "lesson.ts"
Cohesion: 0.12
Nodes (32): clozeParts(), dayNumber(), defaultLevel(), estimateSeconds(), formatDuration(), Gap, gapCandidates(), gapsReading() (+24 more)

### Community 85 - "Language"
Cohesion: 0.14
Nodes (27): clearComposerDraft(), ComposerDraft, loadComposerDraft(), saveComposerDraft(), ExampleOption, gatherExamples(), norm(), ImageChoice (+19 more)

### Community 86 - "check"
Cohesion: 0.42
Nodes (9): erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin(), syllablesInSentence(), buildCandidates(), check() (+1 more)

### Community 88 - "Thiết kế: "Mèo phiêu lưu ký""
Cohesion: 0.29
Nodes (6): Câu hỏi theo ngôn ngữ, Cấu trúc code, Luật chơi, Mục đích, Ranh giới, Thiết kế: "Mèo phiêu lưu ký"

### Community 90 - "dictation/types.ts"
Cohesion: 0.20
Nodes (9): ALL_LEVELS, DICTATION_LEVELS, DictationFile, DictationLessonSchema, DictationLine, DictationLineSchema, KIND_LABEL, LESSON_KINDS (+1 more)

### Community 92 - "Layout.tsx"
Cohesion: 0.23
Nodes (12): Brand(), Layout(), NAV, SideLink(), shouldNudgeBackup(), AutoBackupBanner(), AutoBackupState, BackupNudge() (+4 more)

### Community 93 - "practiceHref"
Cohesion: 0.11
Nodes (15): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Cách tiếp cận đã chọn, Mục đích, Thiết kế: game Hangman tiếng Anh ("Mèo leo thang"), Để người làm tự quyết, Chọn từ, Cấu trúc code (+7 more)

### Community 96 - "meaningOf"
Cohesion: 0.24
Nodes (11): makeAsk(), misspellings(), knownBands(), pickPlacementQuestions(), PlacementWord, words, wordsInBands(), PlacementQuiz() (+3 more)

### Community 98 - "package.json"
Cohesion: 0.18
Nodes (10): zod@^4.6.7, csv-parse@^7.0.3, tsx@^4.23.15, name, private, type, version, csv-parse (+2 more)

### Community 99 - "db/types.ts"
Cohesion: 0.15
Nodes (17): dexie, VocaDB, Deck, Dialogue, DialogueLine, ReviewLog, SentenceCard, Setting (+9 more)

## Knowledge Gaps
- **1 isolated node(s):** `./tsconfig.app.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 566 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Language` connect `Language` to `LibraryPage.tsx`, `settings.ts`, `Card`, `JourneyPage.tsx`, `study/store.ts`, `add/examples.ts`, `SettingsPage.tsx`, `validate.ts`, `prefill.ts`, `lib/examples.ts`, `topics/store.ts`, `spec.ts`, `engine.test.ts`, `Language`, `WordComposer.tsx`, `cx`, `DataDecksPage.tsx`, `SessionPage.tsx`, `useSpeechCapture.ts`, `OnboardingPage.tsx`, `grade.ts`, `TopicDetailPage.tsx`, `keywords.ts`, `YouTubeTab.tsx`, `vitest`, `scripts/enrich.ts`, `Importers.tsx`, `FreeSpeakingPage.tsx`, `DictationLessonPage.tsx`, `backup.ts`, `queue.ts`, `themes.ts`, `add/store.ts`, `lesson.ts`, `dictation/types.ts`, `db/types.ts`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `DictationLessonPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11363636363636363 - nodes in this community are weakly interconnected._
- **Why does `cx()` connect `cx` to `LibraryPage.tsx`, `DictationLessonPage.tsx`, `settings.ts`, `Card`, `ImagePicker.tsx`, `useSpeechCapture.ts`, `JourneyPage.tsx`, `manage/store.ts`, `HomePage.tsx`, `add/examples.ts`, `SettingsPage.tsx`, `lib/examples.ts`, `lessons-data.test.ts`, `WordCard`, `check`, `HangmanPage.tsx`, `HanziWriterViews.tsx`, `Language`, `DataDecksPage.tsx`, `SessionPage.tsx`, `settings.ts`, `OnboardingPage.tsx`, `TopicDetailPage.tsx`, `english.ts`, `YouTubeTab.tsx`, `Importers.tsx`, `FreeSpeakingPage.tsx`, `lesson.ts`, `Language`, `Layout.tsx`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._
- **Should `settings.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14619883040935672 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `LibraryPage.tsx`, `settings.ts`, `Card`, `ImagePicker.tsx`, `WritingPage.tsx`, `JourneyPage.tsx`, `study/store.ts`, `manage/store.ts`, `resilience.test.ts`, `HomePage.tsx`, `add/examples.ts`, `LibraryPage.tsx`, `SettingsPage.tsx`, `prefill.ts`, `package.json`, `lib/examples.ts`, `lessons-data.test.ts`, `topics/store.ts`, `spec.ts`, `WordCard`, `HangmanPage.tsx`, `engine.test.ts`, `WordComposer.tsx`, `DataDecksPage.tsx`, `SessionPage.tsx`, `ActiveClock`, `useSpeechCapture.ts`, `OnboardingPage.tsx`, `grade.ts`, `TopicDetailPage.tsx`, `legacyRoutes.ts`, `Layout.tsx`, `keywords.ts`, `YouTubeTab.tsx`, `Importers.tsx`, `FreeSpeakingPage.tsx`, `DictationLessonPage.tsx`, `chinese.ts`, `status.ts`, `queue.ts`, `backup.ts`, `queue.ts`, `themes.ts`, `add/store.ts`, `lesson.ts`, `Language`, `check`, `meaningOf`, `package.json`, `db/types.ts`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
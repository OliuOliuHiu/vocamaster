# Graph Report - vol_app  (2026-12-27)

## Corpus Check
- 747 files · ~4,918,578 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 15 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 2310 nodes · 7886 edges · 93 communities (88 shown, 5 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 82 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `870fb2d1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- add/store.ts
- Importers.tsx
- SessionPage.tsx
- dependencies
- useSettings
- SettingsPage.tsx
- WritingPage.tsx
- useSpeechCapture.ts
- JourneyPage.tsx
- data-schema.ts
- study/store.ts
- manage/store.ts
- resilience.test.ts
- HomePage.tsx
- cards.ts
- tools
- LibraryPage.tsx
- DictationPage.tsx
- OnboardingPage.tsx
- validate.ts
- normalize.ts
- prefill.ts
- package.json
- lib/examples.ts
- lessons-data.test.ts
- SpeechPractice.tsx
- compilerOptions
- spec.ts
- WordCard
- check
- HangmanPage.tsx
- vitest
- grade.ts
- LearnPage.tsx
- WordComposer.tsx
- compilerOptions
- ImagePicker.tsx
- InboxPanel.tsx
- resilience.test.ts
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- ladder.ts
- settings.ts
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- useSpeechCapture.ts
- importer.ts
- cx
- extras
- TopicDetailPage.tsx
- Thiết kế: game Hangman tiếng Anh ("Mèo leo thang")
- reminder-sw.js
- Layout.tsx
- english.ts
- keywords.ts
- Rà soát câu ví dụ (cập nhật 2026-11-15)
- YouTubeTab.tsx
- vercel.json
- engine.test.ts
- tsconfig.json
- CLAUDE.md
- dev-entrypoint.sh
- comprehensible.ts
- update.test.ts
- comeback.ts
- scripts/enrich.ts
- english.ts
- tsconfig.test.json
- Card
- comeback.ts
- DictationLessonPage.tsx
- chinese.ts
- status.ts
- queue.ts
- engine.test.ts
- queue.ts
- queue.ts
- 2026-12-06-hanzi-writing-design.md
- Exercises.tsx
- YTPlayer
- videoPlayer.ts
- themes.ts
- WordComposer.tsx
- DictationPage.tsx
- WordComposer.tsx
- pinyin.ts
- HanziWriterViews.tsx
- Thiết kế: "Mèo phiêu lưu ký"
- YTPlayer
- Thiết kế: game đấu boss ("Mèo đấu Quái Quên")
- SessionPage.tsx
- allowScripts

## God Nodes (most connected - your core abstractions)
1. `cx()` - 183 edges
2. `Button()` - 124 edges
3. `Card()` - 92 edges
4. `useSettings()` - 84 edges
5. `Language` - 78 edges
6. `vitest` - 71 edges
7. `react` - 67 edges
8. `SessionPage()` - 65 edges
9. `WordCard` - 64 edges
10. `lucide-react` - 56 edges

## Surprising Connections (you probably didn't know these)
- `Cách tiếp cận đã chọn` --references--> `practiceHref()`  [INFERRED]
  docs/superpowers/specs/2026-11-30-hangman-design.md → src/features/study/items.ts
- `Ranh giới` --references--> `practiceHref()`  [INFERRED]
  docs/superpowers/specs/2026-12-23-boss-game-design.md → src/features/study/items.ts
- `Task 1: Game logic` --references--> `WordCard`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/db/types.ts
- `Task 1: Game logic` --references--> `meaningOf()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/features/study/spec.ts
- `Task 2: Hangman page and route` --references--> `playCorrect()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/lib/sounds.ts

## Import Cycles
- 2-file cycle: `src/components/Mascot.tsx -> src/components/ui.tsx -> src/components/Mascot.tsx`

## Communities (93 total, 5 thin omitted)

### Community 0 - "add/store.ts"
Cohesion: 0.16
Nodes (22): SITUATION_TITLES, DeckFilter(), SelectMark(), SelectToggle(), CardStatus, LEECH_LAPSES, sentenceStatus(), STATUS_LABEL (+14 more)

### Community 1 - "Importers.tsx"
Cohesion: 0.14
Nodes (27): HanVietLine(), RadicalChips(), CopybookWord(), HanziGrid(), StoredImage(), shortMeaning(), splitKnown(), WordGloss() (+19 more)

### Community 2 - "SessionPage.tsx"
Cohesion: 0.22
Nodes (13): CharProgress, CharState, hanChars(), HandwritingMode, handwritingOn(), mark(), markTraced(), markWritten() (+5 more)

### Community 3 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, @anthropic-ai/sdk@^1.3.0, dexie@^4.4.7, dexie-cloud-addon@^4.4.16, dexie-react-hooks@^4.4.0, emojilib@^4.0.3, hanzi-writer@^3.7.3, lucide-react@^1.64.0 (+11 more)

### Community 4 - "useSettings"
Cohesion: 0.12
Nodes (28): lucide-react, react, react-router, CharReading, ChineseChars(), ChineseText(), loadPinyin(), PinyinFn (+20 more)

### Community 5 - "SettingsPage.tsx"
Cohesion: 0.17
Nodes (19): gameCandidates(), newGame(), pickBossWords(), ROUND_WORDS, loadGameWords(), pick(), loadSource(), Source (+11 more)

### Community 6 - "WritingPage.tsx"
Cohesion: 0.14
Nodes (18): vitest, LevelInfo, levelInfo(), RANKS, totalXp(), XP_WRONG, xpForLevel(), XpLog (+10 more)

### Community 7 - "useSpeechCapture.ts"
Cohesion: 0.13
Nodes (23): BOSS_X, GameState, LANES, blob(), BOSS_COLORS, BOSS_NAMES, burst(), Ctx (+15 more)

### Community 8 - "JourneyPage.tsx"
Cohesion: 0.09
Nodes (48): Ask, ask(), at(), buy(), COLS, DIRS, distances(), faint() (+40 more)

### Community 9 - "data-schema.ts"
Cohesion: 0.08
Nodes (26): SyncDB, diff(), Dirty, SyncItem, ADAPTERS, Card, cardPersonal(), deckAdapter (+18 more)

### Community 10 - "study/store.ts"
Cohesion: 0.11
Nodes (30): rampLimit(), RANK, starterRank(), ZH_STARTER, buildSessionQueue(), byRoute(), Candidate, comebackState() (+22 more)

### Community 11 - "manage/store.ts"
Cohesion: 0.06
Nodes (60): ChainGamePage, ToneGamePage, CatEvent, catLine(), KIND, SASSY, toneRoast(), catReply() (+52 more)

### Community 12 - "resilience.test.ts"
Cohesion: 0.21
Nodes (14): ACTIVE_SESSION_KEY, chain, clearActiveSession(), dayOf(), enqueue(), loadActiveSession(), newSessionId(), peekActiveSession() (+6 more)

### Community 13 - "HomePage.tsx"
Cohesion: 0.15
Nodes (27): ReviewLog, getCharProgress(), addDays(), dayKey(), DUE_RECALL_GAP_MS, dueRecall(), forecast(), HeatCell (+19 more)

### Community 14 - "cards.ts"
Cohesion: 0.13
Nodes (16): pinyin-pro, Highlighted(), companionContent(), LinkableWord, SENTENCE_PERSONAL_FIELDS, SituationFile, SituationFileSchema, SituationSentenceSchema (+8 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "LibraryPage.tsx"
Cohesion: 0.14
Nodes (22): cancelAuto(), onRate(), onWriteStepDone(), addExtraTime(), DailyCounts, counted(), countedMs(), DailyGoal (+14 more)

### Community 17 - "DictationPage.tsx"
Cohesion: 0.10
Nodes (35): buildIcs(), isReminderDue(), localDayKey(), pad(), parseTime(), ReminderSettings(), toggle(), checkNow() (+27 more)

### Community 18 - "OnboardingPage.tsx"
Cohesion: 0.14
Nodes (8): onLocalChange(), SyncKind, lastTouched(), SyncEngine, agree(), putRow(), device(), KindAdapter

### Community 19 - "validate.ts"
Cohesion: 0.10
Nodes (36): { ctx, zhRaw }, proposals, raws, batchStates(), cachedIds(), download(), main(), Source (+28 more)

### Community 20 - "normalize.ts"
Cohesion: 0.18
Nodes (27): log(), readLines(), buildCedict(), buildChinese(), buildCvdictCompact(), buildEnglish(), CsvRow, cvKey() (+19 more)

### Community 21 - "prefill.ts"
Cohesion: 0.13
Nodes (23): fake-indexeddb, aiPatch(), AiWordInfo, emptyDraft(), prefillWord(), resolveEnglishBase(), run, swimming (+15 more)

### Community 22 - "package.json"
Cohesion: 0.10
Nodes (25): devDependencies, csv-parse@^7.0.3, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, tsx@^4.23.15, @types/node@^26.6.6, @types/react@^19.3.0, @types/react-dom@^19.3.0 (+17 more)

### Community 23 - "lib/examples.ts"
Cohesion: 0.08
Nodes (41): makeAsk(), answer(), ask(), BOSS_HP, COLUMN_GAP, confusable(), GameEvent, HEAL_EVERY (+33 more)

### Community 24 - "lessons-data.test.ts"
Cohesion: 0.09
Nodes (40): useToast(), BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), chooseBackupDir(), DirHandle, filesToPrune() (+32 more)

### Community 25 - "SpeechPractice.tsx"
Cohesion: 0.10
Nodes (19): zod@^4.6.7, zod, CollocationSchema, EN_LEVELS, Example, ExampleSchema, LanguageSchema, LEVEL_RANK (+11 more)

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "spec.ts"
Cohesion: 0.12
Nodes (30): WordTarget, buildSentenceSpec(), buildSpec(), buildWordSpec(), cap(), capabilities(), choice(), ChoiceOption (+22 more)

### Community 28 - "WordCard"
Cohesion: 0.11
Nodes (35): Thiết kế, WordCard, GameOptions, Question, bossDamage(), comboMultiplier(), drawer(), firstMeaning() (+27 more)

### Community 29 - "check"
Cohesion: 0.07
Nodes (28): AddPage, AdventurePage, App(), BackupPage, BossGamePage, DataDecksPage, DictationLessonPage, DictationPage (+20 more)

### Community 30 - "HangmanPage.tsx"
Cohesion: 0.10
Nodes (40): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Review Focus, Task 1: Game logic, Task 2: Hangman page and route, Task 4: Final check, COLORS, Confetti() (+32 more)

### Community 31 - "vitest"
Cohesion: 0.11
Nodes (24): Adventure, AskMode, Item, ITEMS, PRICE, Save, toSave(), useItem() (+16 more)

### Community 32 - "grade.ts"
Cohesion: 0.23
Nodes (17): biome(), sealsNeeded(), blob(), BOSS_COLORS, creature(), Ctx, drawAdventure(), drawFight() (+9 more)

### Community 33 - "LearnPage.tsx"
Cohesion: 0.16
Nodes (16): LearnPage, DeckScope, deckScope(), isCompanionDeck(), Kbd(), TopicBanner(), enabledDeckIds(), leechCards() (+8 more)

### Community 34 - "WordComposer.tsx"
Cohesion: 0.14
Nodes (24): buildCandidates(), check(), gatherExamples(), norm(), now, countHanzi(), containsEnglishWord(), englishMatchPatterns() (+16 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "ImagePicker.tsx"
Cohesion: 0.13
Nodes (24): ImageRef, ImagePicker(), KEY_HELP, PendingImage, EmojiData, emojiKeywords(), loadEmojiData(), STOP (+16 more)

### Community 37 - "InboxPanel.tsx"
Cohesion: 0.16
Nodes (28): dexie-react-hooks, db, defaultDeckTitle(), userSentenceDeck(), saveLinesToLibrary(), defaultDeckId(), kindOf(), MoveBar() (+20 more)

### Community 38 - "resilience.test.ts"
Cohesion: 0.12
Nodes (20): learn(), food, put(), sessionScope(), stillSuitable(), promote(), loadStudyCard(), promoteCard() (+12 more)

### Community 39 - "VocaMaster"
Cohesion: 0.14
Nodes (13): 10. Cấu trúc thư mục, 11. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Đồng bộ giữa các thiết bị (không bắt buộc), 6. Bắt câu (+5 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "ladder.ts"
Cohesion: 0.11
Nodes (23): LadderLevel, SpeechOutcome, ExerciseResult, AnswerSignal, applyLadder(), availableExercises(), CardCapabilities, ExerciseKind (+15 more)

### Community 42 - "settings.ts"
Cohesion: 0.20
Nodes (20): ProgressCard(), Mascot(), DayStamp(), RankSeal(), StreakFlame(), XpBar(), Ring(), useProgress() (+12 more)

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
Cohesion: 0.12
Nodes (20): EmptyState(), PageHeader(), createSilenceDetector(), SilenceEvent, SilenceOptions, run(), captureErrorMessage(), CaptureMode (+12 more)

### Community 47 - "importer.ts"
Cohesion: 0.13
Nodes (35): LangMark(), buildSituationCards(), linkKeywords(), situationDeckId(), deckTitle(), importSituations(), importWordDeck(), loadManifest() (+27 more)

### Community 48 - "cx"
Cohesion: 0.12
Nodes (32): DiffView(), zhFont(), GridCell(), Button(), Card(), cx(), RecentWords(), InboxWord() (+24 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "TopicDetailPage.tsx"
Cohesion: 0.20
Nodes (18): ProgressBar(), topicSessionHref(), themeState(), ICON, ThemeIcon(), TONE, emit(), saveSettings() (+10 more)

### Community 51 - "Thiết kế: game Hangman tiếng Anh ("Mèo leo thang")"
Cohesion: 0.40
Nodes (4): Cách tiếp cận đã chọn, Mục đích, Thiết kế: game Hangman tiếng Anh ("Mèo leo thang"), Để người làm tự quyết

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - "Layout.tsx"
Cohesion: 0.14
Nodes (17): Global Constraints, Luyện viết chữ Hán Implementation Plan, Review Focus, Task 1: `pickWritingRound`, Task 2: `WritingPage` + route + link, exampleFor(), hanCount(), pickWritingRound() (+9 more)

### Community 54 - "english.ts"
Cohesion: 0.12
Nodes (31): Brand(), Layout(), NAV, SideLink(), shouldNudgeBackup(), AutoBackupBanner(), BackupNudge(), subscribe() (+23 more)

### Community 55 - "keywords.ts"
Cohesion: 0.09
Nodes (41): @anthropic-ai/sdk, ApiKeysPage, inputClass, selectClass, InlineImageKey(), submit(), TopicChoice, AI_PROVIDERS (+33 more)

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 57 - "YouTubeTab.tsx"
Cohesion: 0.16
Nodes (25): defaultLevel(), RenameForm(), levelsOf(), buildVideoLesson(), cleanTitle(), fetchVideoTitle(), formatClock(), guessDuration() (+17 more)

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 59 - "engine.test.ts"
Cohesion: 0.13
Nodes (22): dexie, VocaDB, Deck, Dialogue, DialogueLine, SentenceCard, Setting, StoredImage (+14 more)

### Community 63 - "comprehensible.ts"
Cohesion: 0.13
Nodes (19): cloudStatus(), errText(), initSync(), onUser(), listeners, logout(), onVisibility(), restore() (+11 more)

### Community 64 - "update.test.ts"
Cohesion: 0.14
Nodes (14): buildWordCard(), ManifestDeck, A, apple(), B, importWith(), meta, P (+6 more)

### Community 65 - "comeback.ts"
Cohesion: 0.38
Nodes (8): refreshCompanions(), coveredByKnown(), easiest(), isComprehensible(), known, unknownWords(), readable(), exampleForWord()

### Community 66 - "scripts/enrich.ts"
Cohesion: 0.11
Nodes (25): AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, collectBatches(), confirm(), EnBatch (+17 more)

### Community 67 - "english.ts"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 68 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 69 - "Card"
Cohesion: 0.14
Nodes (25): ShareReceiverPage, SentenceSource, addCaptured(), CaptureGuide(), BulkWords(), Candidate, CandidateList(), inboxCount() (+17 more)

### Community 70 - "comeback.ts"
Cohesion: 0.18
Nodes (14): ts-fsrs@^6.0.0, ts-fsrs, byRisk(), dailyReviewCapacity(), forgetRisk(), isComeback(), RAMP, rampFactor() (+6 more)

### Community 71 - "DictationLessonPage.tsx"
Cohesion: 0.09
Nodes (49): StickyActions(), useIsMobile(), LineGrade, lineSeed(), cache, capVideos(), clearLessonProgress(), createdAt() (+41 more)

### Community 72 - "chinese.ts"
Cohesion: 0.14
Nodes (21): applyTone(), containsChineseWord(), MARK_TO_TONE, numericToMarks(), segmentChinese(), splitTone(), TONE_MARKS, toneVariants() (+13 more)

### Community 73 - "status.ts"
Cohesion: 0.24
Nodes (9): FIRST_REVIEW_MAX_DAYS, isShortTerm(), LEARNING_STEPS, RELEARNING_STEPS, reviewCard(), scheduler(), schedulers, t0 (+1 more)

### Community 74 - "queue.ts"
Cohesion: 0.29
Nodes (11): CardType, buildQueue(), mixByRatio(), QueueItem, quickReview(), readyQueue(), reinsertOffset(), waiting() (+3 more)

### Community 75 - "engine.test.ts"
Cohesion: 0.24
Nodes (5): NEW_STUDY_STATE, Fetcher, opened, needsImport(), missingBuiltinDecks()

### Community 76 - "queue.ts"
Cohesion: 0.06
Nodes (61): attemptScore(), blankReading(), canonicalEnglish(), englishParts(), gradeChinese(), GradedToken, gradeEnglish(), gradeLine() (+53 more)

### Community 77 - "queue.ts"
Cohesion: 0.19
Nodes (20): autoBlank(), buildManualLesson(), cleanCaption(), clockParts(), clockText(), Cue, cuesToSentences(), dedupe() (+12 more)

### Community 79 - "Exercises.tsx"
Cohesion: 0.27
Nodes (11): adjForms(), ADJS, englishWordForms(), MODALS, nounForms(), PLURALS, sForm(), shouldDouble() (+3 more)

### Community 80 - "YTPlayer"
Cohesion: 0.14
Nodes (33): HandsFreePage, FlipCard(), altVoice(), canSpeak(), effectiveRate(), hasVoice(), isRoboticVoice(), listVoices() (+25 more)

### Community 81 - "videoPlayer.ts"
Cohesion: 0.33
Nodes (6): ERRORS, LinePlayer, loadApi(), useVideoPlayer(), Window, YTNamespace

### Community 82 - "themes.ts"
Cohesion: 0.18
Nodes (14): TopicScope, parseTopicScope(), THEME_OVERRIDES, ThemeStats, isThemeId(), LABEL_THEME, byId, data (+6 more)

### Community 83 - "WordComposer.tsx"
Cohesion: 0.16
Nodes (24): Badge(), Register, enrichWordWithAi(), addInboxSentence(), approveSentence(), deleteSentence(), ensureDeck(), findExistingWordOrLemma() (+16 more)

### Community 84 - "DictationPage.tsx"
Cohesion: 0.09
Nodes (38): clozeParts(), dayNumber(), estimateSeconds(), formatDuration(), Gap, gapCandidates(), gapsReading(), hintText() (+30 more)

### Community 85 - "WordComposer.tsx"
Cohesion: 0.12
Nodes (30): DeckSelect(), deckTitleOf(), ensureDefaultDeck(), readLast(), useDeckChoice(), clearComposerDraft(), ComposerDraft, loadComposerDraft() (+22 more)

### Community 86 - "pinyin.ts"
Cohesion: 0.47
Nodes (7): erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin(), syllablesInSentence(), normalizePinyin()

### Community 87 - "HanziWriterViews.tsx"
Cohesion: 0.31
Nodes (8): hanzi-writer, charDataLoader(), loadWriter(), strokeColors(), StrokeOrder(), WriterCtor, WritingQuiz(), WritingResult

### Community 88 - "Thiết kế: "Mèo phiêu lưu ký""
Cohesion: 0.29
Nodes (6): Câu hỏi theo ngôn ngữ, Cấu trúc code, Luật chơi, Mục đích, Ranh giới, Thiết kế: "Mèo phiêu lưu ký"

### Community 93 - "Thiết kế: game đấu boss ("Mèo đấu Quái Quên")"
Cohesion: 0.25
Nodes (7): Chọn từ, Cấu trúc code, Luật chơi, Mục đích, Ranh giới, Thiết kế: game đấu boss ("Mèo đấu Quái Quên"), Tách Hành trình chữ Hán thành game riêng

### Community 96 - "SessionPage.tsx"
Cohesion: 0.12
Nodes (22): Task 3: Entry points, HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice(), XP_CORRECT, decodeItems() (+14 more)

### Community 98 - "allowScripts"
Cohesion: 0.67
Nodes (3): allowScripts, esbuild@0.28.2, tesseract.js

## Knowledge Gaps
- **1 isolated node(s):** `./tsconfig.app.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 596 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Language` connect `engine.test.ts` to `add/store.ts`, `Importers.tsx`, `useSettings`, `cards.ts`, `validate.ts`, `prefill.ts`, `lessons-data.test.ts`, `SpeechPractice.tsx`, `spec.ts`, `WordComposer.tsx`, `InboxPanel.tsx`, `resilience.test.ts`, `useSpeechCapture.ts`, `importer.ts`, `cx`, `TopicDetailPage.tsx`, `keywords.ts`, `YouTubeTab.tsx`, `update.test.ts`, `comeback.ts`, `scripts/enrich.ts`, `Card`, `DictationLessonPage.tsx`, `engine.test.ts`, `queue.ts`, `queue.ts`, `YTPlayer`, `themes.ts`, `WordComposer.tsx`, `DictationPage.tsx`, `WordComposer.tsx`, `SessionPage.tsx`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Importers.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13725490196078433 - nodes in this community are weakly interconnected._
- **Why does `cx()` connect `cx` to `add/store.ts`, `Importers.tsx`, `useSettings`, `SettingsPage.tsx`, `useSpeechCapture.ts`, `manage/store.ts`, `HomePage.tsx`, `DictationPage.tsx`, `lessons-data.test.ts`, `WordCard`, `HangmanPage.tsx`, `vitest`, `LearnPage.tsx`, `ImagePicker.tsx`, `InboxPanel.tsx`, `ladder.ts`, `settings.ts`, `useSpeechCapture.ts`, `importer.ts`, `TopicDetailPage.tsx`, `Layout.tsx`, `english.ts`, `keywords.ts`, `YouTubeTab.tsx`, `Card`, `DictationLessonPage.tsx`, `queue.ts`, `YTPlayer`, `WordComposer.tsx`, `DictationPage.tsx`, `WordComposer.tsx`, `HanziWriterViews.tsx`, `SessionPage.tsx`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `WritingPage.tsx` to `add/store.ts`, `SessionPage.tsx`, `JourneyPage.tsx`, `study/store.ts`, `manage/store.ts`, `HomePage.tsx`, `cards.ts`, `LibraryPage.tsx`, `DictationPage.tsx`, `prefill.ts`, `package.json`, `lib/examples.ts`, `lessons-data.test.ts`, `spec.ts`, `WordCard`, `HangmanPage.tsx`, `LearnPage.tsx`, `WordComposer.tsx`, `ImagePicker.tsx`, `InboxPanel.tsx`, `resilience.test.ts`, `ladder.ts`, `ActiveClock`, `useSpeechCapture.ts`, `Layout.tsx`, `keywords.ts`, `YouTubeTab.tsx`, `engine.test.ts`, `update.test.ts`, `comeback.ts`, `Card`, `comeback.ts`, `DictationLessonPage.tsx`, `chinese.ts`, `status.ts`, `queue.ts`, `engine.test.ts`, `queue.ts`, `queue.ts`, `YTPlayer`, `themes.ts`, `WordComposer.tsx`, `DictationPage.tsx`, `WordComposer.tsx`, `pinyin.ts`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `useSettings` be split into smaller, more focused modules?**
  _Cohesion score 0.12195121951219512 - nodes in this community are weakly interconnected._
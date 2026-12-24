# Graph Report - vocamaster  (2026-12-24)

## Corpus Check
- 744 files · ~4,915,780 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 2276 nodes · 7749 edges · 85 communities (81 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 81 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `62bf0ac8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- LibraryPage.tsx
- cx
- SessionPage.tsx
- dependencies
- useSettings
- BossGamePage.tsx
- practiceHref
- bossScene.ts
- adventure.ts
- kinds.ts
- study/store.ts
- zhGames.ts
- ladder.ts
- StatsPage.tsx
- vitest
- tools
- TopicDetailPage.tsx
- SettingsPage.tsx
- SyncEngine
- validate.ts
- normalize.ts
- vitest
- devDependencies
- boss.ts
- Layout.tsx
- data-schema.ts
- compilerOptions
- spec.ts
- adventure.test.ts
- ui.tsx
- hangman.ts
- common.ts
- adventureScene.ts
- LearnPage.tsx
- chinese.ts
- compilerOptions
- DictationPage.tsx
- WordComposer
- PlacementQuiz.tsx
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- topics/store.ts
- StatsPage.tsx
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- allowScripts
- importer.ts
- WordComposer.tsx
- extras
- ui.tsx
- practiceHref
- reminder-sw.js
- WritingPage.tsx
- PageHeader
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
- scripts/enrich.ts
- vite.config.ts
- tsconfig.test.json
- Button
- HanziWriterViews.tsx
- dictation/store.ts
- fsrs.ts
- Button
- grade.ts
- transcript.ts
- 2026-12-06-hanzi-writing-design.md
- english.ts
- HandsFreePage.tsx
- dictation/types.ts
- TopicDetailPage.tsx
- add/store.ts
- DictationPage.tsx
- IntroExercise
- Thiết kế: "Mèo phiêu lưu ký"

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
- `Task 1: Game logic` --references--> `WordCard`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/db/types.ts
- `Task 1: Game logic` --references--> `meaningOf()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/features/study/spec.ts
- `Task 2: Hangman page and route` --references--> `guessWord()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/features/games/hangman.ts
- `Task 2: Hangman page and route` --references--> `pickRound()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/features/games/hangman.ts
- `Task 2: Hangman page and route` --references--> `practiceHref()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/features/study/items.ts

## Import Cycles
- 2-file cycle: `src/components/Mascot.tsx -> src/components/ui.tsx -> src/components/Mascot.tsx`

## Communities (85 total, 4 thin omitted)

### Community 0 - "LibraryPage.tsx"
Cohesion: 0.14
Nodes (25): db, DeckScope, deckScope(), DeckFilter(), SelectMark(), SelectToggle(), CardStatus, isLeech() (+17 more)

### Community 1 - "cx"
Cohesion: 0.09
Nodes (51): DiffView(), zhFont(), Button(), Card(), cx(), StickyActions(), useIsMobile(), CustomExample() (+43 more)

### Community 2 - "SessionPage.tsx"
Cohesion: 0.12
Nodes (27): HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice(), CharProgress, CharState, getCharProgress() (+19 more)

### Community 3 - "dependencies"
Cohesion: 0.11
Nodes (18): dependencies, @anthropic-ai/sdk@^1.3.0, dexie@^4.4.7, dexie-cloud-addon@^4.4.16, dexie-react-hooks@^4.4.0, emojilib@^4.0.3, hanzi-writer@^3.7.3, lucide-react@^1.64.0 (+10 more)

### Community 4 - "useSettings"
Cohesion: 0.16
Nodes (30): react, CharReading, ChineseChars(), ChineseText(), HanVietLine(), loadPinyin(), PinyinFn, RadicalChips() (+22 more)

### Community 5 - "BossGamePage.tsx"
Cohesion: 0.17
Nodes (19): COLORS, Confetti(), gameCandidates(), newGame(), pickBossWords(), ROUND_WORDS, loadGameWords(), pick() (+11 more)

### Community 6 - "practiceHref"
Cohesion: 0.38
Nodes (9): Task 2: Hangman page and route, Thiết kế, playBoom(), playCorrect(), playLevelUp(), playShoot(), playWrong(), tone() (+1 more)

### Community 7 - "bossScene.ts"
Cohesion: 0.14
Nodes (20): BOSS_X, LANES, blob(), BOSS_COLORS, BOSS_NAMES, burst(), Ctx, drawBoss() (+12 more)

### Community 8 - "adventure.ts"
Cohesion: 0.11
Nodes (30): Adventure, Ask, at(), COLS, DIRS, distances(), faint(), Fight (+22 more)

### Community 9 - "kinds.ts"
Cohesion: 0.08
Nodes (26): diff(), Dirty, lastTouched(), SyncItem, ADAPTERS, Card, cardPersonal(), deckAdapter (+18 more)

### Community 10 - "study/store.ts"
Cohesion: 0.07
Nodes (47): ts-fsrs@^6.0.0, ts-fsrs, learn(), byRisk(), dailyReviewCapacity(), forgetRisk(), isComeback(), RAMP (+39 more)

### Community 11 - "zhGames.ts"
Cohesion: 0.06
Nodes (62): ChainGamePage, ToneGamePage, MascotName, CatEvent, catLine(), KIND, SASSY, toneRoast() (+54 more)

### Community 12 - "ladder.ts"
Cohesion: 0.09
Nodes (26): ratingFromSpeech(), micExplained(), Props, SpeechOutcome, speechOutcome(), QueueItem, food, put() (+18 more)

### Community 13 - "StatsPage.tsx"
Cohesion: 0.07
Nodes (58): ProgressCard(), DayStamp(), RankSeal(), StreakFlame(), XpBar(), Ring(), ReviewLog, LevelInfo (+50 more)

### Community 14 - "vitest"
Cohesion: 0.13
Nodes (17): Highlighted(), companionContent(), LinkableWord, SENTENCE_PERSONAL_FIELDS, SITUATION_TITLES, SituationFile, SituationFileSchema, SituationSentenceSchema (+9 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "TopicDetailPage.tsx"
Cohesion: 0.16
Nodes (20): onWriteStepDone(), addExtraTime(), studyClock(), counted(), countedMs(), DailyGoal, estimateSessionMinutes(), EXTRA_ROUND_SEC (+12 more)

### Community 17 - "SettingsPage.tsx"
Cohesion: 0.07
Nodes (55): SettingsPage, buildIcs(), isReminderDue(), localDayKey(), pad(), parseTime(), ReminderSettings(), toggle() (+47 more)

### Community 18 - "SyncEngine"
Cohesion: 0.14
Nodes (9): onLocalChange(), SyncKind, restore(), start(), SyncEngine, agree(), putRow(), device() (+1 more)

### Community 19 - "validate.ts"
Cohesion: 0.09
Nodes (36): { ctx, zhRaw }, proposals, raws, cachedIds(), EnrichCacheFile, EnrichedItem, download(), main() (+28 more)

### Community 20 - "normalize.ts"
Cohesion: 0.17
Nodes (28): log(), readLines(), ROOT, buildCedict(), buildChinese(), buildCvdictCompact(), buildEnglish(), CsvRow (+20 more)

### Community 21 - "vitest"
Cohesion: 0.19
Nodes (14): findExistingWord(), lookupWord(), clean(), shortViMeaning(), SKIP, cache, DECK_FILES, findInBuiltinDecks() (+6 more)

### Community 22 - "devDependencies"
Cohesion: 0.09
Nodes (28): allowScripts, esbuild@0.28.2, tesseract.js, devDependencies, csv-parse@^7.0.3, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, tsx@^4.23.15 (+20 more)

### Community 23 - "boss.ts"
Cohesion: 0.08
Nodes (40): answer(), ask(), BOSS_HP, COLUMN_GAP, confusable(), GameEvent, GameOptions, GameState (+32 more)

### Community 24 - "Layout.tsx"
Cohesion: 0.08
Nodes (41): ToastMessage, useToast(), BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), chooseBackupDir(), DirHandle (+33 more)

### Community 25 - "data-schema.ts"
Cohesion: 0.10
Nodes (20): zod@^4.6.7, zod, appLevel(), CollocationSchema, EN_LEVELS, Example, ExampleSchema, LanguageSchema (+12 more)

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "spec.ts"
Cohesion: 0.10
Nodes (40): WordTarget, BaseProps, ExerciseResult, REGISTER, ExerciseKind, Rating, Current, buildSentenceSpec() (+32 more)

### Community 28 - "adventure.test.ts"
Cohesion: 0.19
Nodes (19): ask(), isWall(), moveMobs(), pick(), play(), resolve(), sealsNeeded(), step() (+11 more)

### Community 29 - "ui.tsx"
Cohesion: 0.06
Nodes (38): react-router, AddPage, App(), BackupPage, BossGamePage, DataDecksPage, DictationLessonPage, DictationPage (+30 more)

### Community 30 - "hangman.ts"
Cohesion: 0.13
Nodes (32): Task 1: Game logic, allRevealed(), comboMultiplier(), guessLetter(), guessWord(), Hint, HINT_COST, isHangmanWord() (+24 more)

### Community 31 - "common.ts"
Cohesion: 0.10
Nodes (24): AdventurePage, AskMode, buy(), Item, ITEMS, LANDS, PRICE, toSave() (+16 more)

### Community 32 - "adventureScene.ts"
Cohesion: 0.25
Nodes (16): biome(), blob(), BOSS_COLORS, creature(), Ctx, drawAdventure(), drawFight(), drawMap() (+8 more)

### Community 33 - "LearnPage.tsx"
Cohesion: 0.20
Nodes (14): isCompanionDeck(), Kbd(), TopicBanner(), DailyCounts, enabledDeckIds(), leechCards(), starredCards(), ThemeIcon() (+6 more)

### Community 34 - "chinese.ts"
Cohesion: 0.14
Nodes (22): gatherExamples(), norm(), now, countHanzi(), containsEnglishWord(), englishMatchPatterns(), tokenizeEnglish(), buildSentenceIndex() (+14 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "DictationPage.tsx"
Cohesion: 0.14
Nodes (25): LineGrade, lineSeed(), LessonProgress, nextLineIndex(), saveLessonResult(), saveLinesToLibrary(), useDictationState(), stopSpeaking() (+17 more)

### Community 37 - "WordComposer"
Cohesion: 0.28
Nodes (14): NEW_STUDY_STATE, defaultDeckTitle(), defaultDeckId(), kindOf(), MoveBar(), move(), Table, useDecks() (+6 more)

### Community 38 - "PlacementQuiz.tsx"
Cohesion: 0.17
Nodes (16): makeAsk(), misspellings(), makeQuestion(), label(), shortMeaning(), knownBands(), pickPlacementQuestions(), PlacementWord (+8 more)

### Community 39 - "VocaMaster"
Cohesion: 0.14
Nodes (13): 10. Cấu trúc thư mục, 11. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Đồng bộ giữa các thiết bị (không bắt buộc), 6. Bắt câu (+5 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "topics/store.ts"
Cohesion: 0.10
Nodes (21): CardType, LadderLevel, AnswerSignal, applyLadder(), availableExercises(), CardCapabilities, EXERCISE_LABEL, FAST_MS (+13 more)

### Community 42 - "StatsPage.tsx"
Cohesion: 0.19
Nodes (19): Mascot(), urls, ProgressBar(), estimateSeconds(), formatDuration(), isSnoozed(), loadLessons(), setDictationLevel() (+11 more)

### Community 43 - "ActiveClock"
Cohesion: 0.26
Nodes (4): ActiveClock, ACTIVITY, IDLE_GAP_MS, clockAt()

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
Cohesion: 0.11
Nodes (40): LangMark(), buildSituationCards(), buildWordCard(), linkKeywords(), situationDeckId(), deckTitle(), importSituations(), importWordDeck() (+32 more)

### Community 48 - "WordComposer.tsx"
Cohesion: 0.12
Nodes (42): Badge(), DeckSelect(), deckTitleOf(), ensureDefaultDeck(), readLast(), useDeckChoice(), clearComposerDraft(), ComposerDraft (+34 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "ui.tsx"
Cohesion: 0.20
Nodes (11): dexie-react-hooks, lucide-react, selectClass, Variant, VARIANTS, shortMeaning(), splitKnown(), WordGloss() (+3 more)

### Community 51 - "practiceHref"
Cohesion: 0.09
Nodes (20): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Review Focus, Task 3: Entry points, Task 4: Final check, Cách tiếp cận đã chọn, Mục đích, Thiết kế: game Hangman tiếng Anh ("Mèo leo thang") (+12 more)

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - "WritingPage.tsx"
Cohesion: 0.14
Nodes (19): Global Constraints, Luyện viết chữ Hán Implementation Plan, Review Focus, Task 1: `pickWritingRound`, Task 2: `WritingPage` + route + link, exampleFor(), hanCount(), pickWritingRound() (+11 more)

### Community 54 - "PageHeader"
Cohesion: 0.12
Nodes (31): Brand(), Layout(), NAV, SideLink(), inputClass, AutoBackupBanner(), BackupNudge(), subscribe() (+23 more)

### Community 55 - "ai.ts"
Cohesion: 0.05
Nodes (67): @anthropic-ai/sdk, ApiKeysPage, StoredImage(), ImageRef, ImageChoice, ImagePicker(), InlineImageKey(), submit() (+59 more)

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 57 - "YouTubeTab.tsx"
Cohesion: 0.15
Nodes (26): RenameForm(), setVideoPinned(), useVideoLessons(), buildVideoLesson(), cleanTitle(), fetchVideoTitle(), formatClock(), guessDuration() (+18 more)

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 59 - "db/types.ts"
Cohesion: 0.12
Nodes (21): dexie, VocaDB, Deck, Dialogue, DialogueLine, SentenceCard, Setting, StoredImage (+13 more)

### Community 63 - "LearnPage.tsx"
Cohesion: 0.13
Nodes (18): cloudStatus(), errText(), initSync(), onUser(), listeners, logout(), onVisibility(), setStatus() (+10 more)

### Community 64 - "update.test.ts"
Cohesion: 0.22
Nodes (9): A, apple(), B, importWith(), meta, P, pear(), zhMeta (+1 more)

### Community 65 - "study/store.ts"
Cohesion: 0.44
Nodes (7): refreshCompanions(), coveredByKnown(), easiest(), isComprehensible(), known, unknownWords(), exampleForWord()

### Community 66 - "scripts/enrich.ts"
Cohesion: 0.13
Nodes (24): AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, batchStates(), collectBatches(), confirm() (+16 more)

### Community 67 - "vite.config.ts"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 68 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 69 - "Button"
Cohesion: 0.15
Nodes (22): addCaptured(), CaptureGuide(), Candidate, CandidateList(), inboxCount(), OCR_LANGS, OcrImport(), SubtitleImport() (+14 more)

### Community 70 - "HanziWriterViews.tsx"
Cohesion: 0.33
Nodes (7): hanzi-writer, charDataLoader(), loadWriter(), strokeColors(), StrokeOrder(), WriterCtor, WritingResult

### Community 71 - "dictation/store.ts"
Cohesion: 0.16
Nodes (22): LessonResult, ProgressMap, cache, capVideos(), clearLessonProgress(), createdAt(), deleteVideoLesson(), DictationState (+14 more)

### Community 73 - "fsrs.ts"
Cohesion: 0.21
Nodes (11): FIRST_REVIEW_MAX_DAYS, isShortTerm(), LEARNING_STEPS, RELEARNING_STEPS, reviewCard(), scheduler(), schedulers, t0 (+3 more)

### Community 74 - "Button"
Cohesion: 0.47
Nodes (7): buildQueue(), mixByRatio(), quickReview(), readyQueue(), reinsertOffset(), waiting(), onQuickReview()

### Community 76 - "grade.ts"
Cohesion: 0.07
Nodes (57): attemptScore(), blankReading(), canonicalEnglish(), englishParts(), gradeChinese(), GradedToken, gradeEnglish(), gradeLine() (+49 more)

### Community 77 - "transcript.ts"
Cohesion: 0.19
Nodes (20): autoBlank(), buildManualLesson(), cleanCaption(), clockParts(), clockText(), Cue, cuesToSentences(), dedupe() (+12 more)

### Community 79 - "english.ts"
Cohesion: 0.31
Nodes (10): adjForms(), ADJS, englishWordForms(), MODALS, nounForms(), PLURALS, sForm(), shouldDouble() (+2 more)

### Community 80 - "HandsFreePage.tsx"
Cohesion: 0.17
Nodes (16): HandsFreePage, FlipCard(), defaultLanguage(), useDefaultLanguage(), readLastLanguage(), hasVoice(), sleep(), HandsFreePage() (+8 more)

### Community 81 - "dictation/types.ts"
Cohesion: 0.08
Nodes (18): ALL_LEVELS, DICTATION_LEVELS, DictationFile, DictationFileSchema, DictationLessonSchema, DictationLine, DictationLineSchema, KIND_LABEL (+10 more)

### Community 82 - "TopicDetailPage.tsx"
Cohesion: 0.09
Nodes (41): TopicsPage, isNewWord(), TopicScope, parseTopicScope(), topicDetailHref(), topicSessionHref(), THEME_OVERRIDES, enabledWords() (+33 more)

### Community 83 - "add/store.ts"
Cohesion: 0.14
Nodes (23): fake-indexeddb, vitest, Register, SentenceSource, run, swimming, tatoeba, addInboxSentence() (+15 more)

### Community 84 - "DictationPage.tsx"
Cohesion: 0.16
Nodes (20): isPerfect(), clozeParts(), dayNumber(), defaultLevel(), Gap, gapCandidates(), gapsReading(), hintText() (+12 more)

### Community 86 - "IntroExercise"
Cohesion: 0.19
Nodes (19): pinyin-pro@^3.29.5, pinyin-pro, erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin(), syllablesInSentence() (+11 more)

### Community 88 - "Thiết kế: "Mèo phiêu lưu ký""
Cohesion: 0.29
Nodes (6): Câu hỏi theo ngôn ngữ, Cấu trúc code, Luật chơi, Mục đích, Ranh giới, Thiết kế: "Mèo phiêu lưu ký"

## Knowledge Gaps
- **1 isolated node(s):** `./tsconfig.app.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 586 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `add/store.ts` to `LibraryPage.tsx`, `SessionPage.tsx`, `study/store.ts`, `zhGames.ts`, `ladder.ts`, `StatsPage.tsx`, `vitest`, `TopicDetailPage.tsx`, `SettingsPage.tsx`, `vitest`, `devDependencies`, `boss.ts`, `Layout.tsx`, `data-schema.ts`, `spec.ts`, `adventure.test.ts`, `ui.tsx`, `hangman.ts`, `chinese.ts`, `PlacementQuiz.tsx`, `topics/store.ts`, `ActiveClock`, `allowScripts`, `importer.ts`, `WordComposer.tsx`, `WritingPage.tsx`, `ai.ts`, `YouTubeTab.tsx`, `db/types.ts`, `update.test.ts`, `study/store.ts`, `Button`, `dictation/store.ts`, `fsrs.ts`, `Button`, `grade.ts`, `transcript.ts`, `HandsFreePage.tsx`, `TopicDetailPage.tsx`, `DictationPage.tsx`, `IntroExercise`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `LibraryPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13763440860215054 - nodes in this community are weakly interconnected._
- **Why does `cx()` connect `cx` to `LibraryPage.tsx`, `SessionPage.tsx`, `useSettings`, `BossGamePage.tsx`, `practiceHref`, `zhGames.ts`, `ladder.ts`, `StatsPage.tsx`, `SettingsPage.tsx`, `Layout.tsx`, `spec.ts`, `hangman.ts`, `common.ts`, `LearnPage.tsx`, `DictationPage.tsx`, `WordComposer`, `topics/store.ts`, `StatsPage.tsx`, `importer.ts`, `WordComposer.tsx`, `ui.tsx`, `WritingPage.tsx`, `PageHeader`, `ai.ts`, `YouTubeTab.tsx`, `Button`, `HanziWriterViews.tsx`, `HandsFreePage.tsx`, `TopicDetailPage.tsx`, `DictationPage.tsx`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **Should `cx` be split into smaller, more focused modules?**
  _Cohesion score 0.08983050847457627 - nodes in this community are weakly interconnected._
- **Why does `Language` connect `useSettings` to `LibraryPage.tsx`, `cx`, `SessionPage.tsx`, `ladder.ts`, `vitest`, `SettingsPage.tsx`, `validate.ts`, `vitest`, `Layout.tsx`, `data-schema.ts`, `spec.ts`, `chinese.ts`, `WordComposer`, `StatsPage.tsx`, `allowScripts`, `importer.ts`, `WordComposer.tsx`, `ai.ts`, `YouTubeTab.tsx`, `db/types.ts`, `study/store.ts`, `scripts/enrich.ts`, `Button`, `dictation/store.ts`, `grade.ts`, `transcript.ts`, `HandsFreePage.tsx`, `dictation/types.ts`, `TopicDetailPage.tsx`, `add/store.ts`, `DictationPage.tsx`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Should `SessionPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11827956989247312 - nodes in this community are weakly interconnected._
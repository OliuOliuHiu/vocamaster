# Graph Report - vocamaster  (2026-12-23)

## Corpus Check
- 743 files · ~4,913,241 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 2235 nodes · 7645 edges · 94 communities (90 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 79 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ea46aec3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- draft.ts
- Card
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
- resume.ts
- HomePage.tsx
- cards.ts
- tools
- TopicDetailPage.tsx
- Button
- SyncEngine
- scripts/enrich.ts
- normalize.ts
- vitest
- devDependencies
- boss.ts
- backup.ts
- ShareReceiverPage.tsx
- compilerOptions
- spec.ts
- ZhGamesPage.tsx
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
- resilience.test.ts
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
- writing.ts
- score.ts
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
- Luyện viết chữ Hán Implementation Plan
- vite.config.ts
- tsconfig.test.json
- ShareReceiverPage.tsx
- lessons-data.test.ts
- dictation/store.ts
- plan.ts
- fsrs.ts
- WritingPage.tsx
- SpeechPractice.tsx
- grade.ts
- transcript.ts
- 2026-12-06-hanzi-writing-design.md
- vitest
- main.tsx
- DictationLesson
- TopicDetailPage.tsx
- add/store.ts
- DictationPage.tsx
- allowScripts
- validate.ts
- dictation/types.ts
- Thiết kế: "Mèo phiêu lưu ký"
- SpeechNotice.tsx
- useDefaultLanguage.ts
- findKeywordSpan
- english.ts
- starter.ts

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
- `Task 1: `pickWritingRound`` --references--> `pickWritingRound()`  [INFERRED]
  docs/superpowers/plans/2026-12-06-hanzi-writing.md → src/features/games/writing.ts
- `Task 2: `WritingPage` + route + link` --references--> `WritingPage()`  [INFERRED]
  docs/superpowers/plans/2026-12-06-hanzi-writing.md → src/pages/WritingPage.tsx
- `Task 3: Entry points` --references--> `ModeGroup()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/pages/LearnPage.tsx
- `Ranh giới` --references--> `practiceHref()`  [INFERRED]
  docs/superpowers/specs/2026-12-23-boss-game-design.md → src/features/study/items.ts
- `Task 1: Game logic` --references--> `WordCard`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/db/types.ts

## Import Cycles
- 2-file cycle: `src/components/Mascot.tsx -> src/components/ui.tsx -> src/components/Mascot.tsx`

## Communities (94 total, 4 thin omitted)

### Community 0 - "draft.ts"
Cohesion: 0.36
Nodes (8): ImageRef, ComposerDraft, ExampleOption, ImageChoice, PendingImage, WordDraft, Prompt, ChineseLookup

### Community 1 - "Card"
Cohesion: 0.12
Nodes (31): lucide-react, react, react-router, HandsFreePage, FlipCard(), ToastMessage, Card(), PageHeader() (+23 more)

### Community 2 - "SessionPage.tsx"
Cohesion: 0.09
Nodes (43): CharProgress, CharState, getCharProgress(), hanChars(), HandwritingMode, handwritingOn(), mark(), markTraced() (+35 more)

### Community 3 - "dependencies"
Cohesion: 0.12
Nodes (17): dependencies, dexie@^4.4.7, dexie-cloud-addon@^4.4.16, dexie-react-hooks@^4.4.0, emojilib@^4.0.3, hanzi-writer@^3.7.3, lucide-react@^1.64.0, pinyin-pro@^3.29.5 (+9 more)

### Community 4 - "useSettings"
Cohesion: 0.12
Nodes (45): CharReading, ChineseChars(), ChineseText(), HanVietLine(), loadPinyin(), PinyinFn, RadicalChips(), TONE_CLASS (+37 more)

### Community 5 - "speech.ts"
Cohesion: 0.17
Nodes (27): altVoice(), canSpeak(), effectiveRate(), hasVoice(), isRoboticVoice(), listVoices(), loadVoices(), matchesLanguage() (+19 more)

### Community 6 - "practiceHref"
Cohesion: 0.11
Nodes (15): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Cách tiếp cận đã chọn, Mục đích, Thiết kế: game Hangman tiếng Anh ("Mèo leo thang"), Để người làm tự quyết, Chọn từ, Cấu trúc code (+7 more)

### Community 7 - "BossGamePage.tsx"
Cohesion: 0.08
Nodes (44): Thiết kế, COLORS, Confetti(), BOSS_X, LANES, newGame(), blob(), BOSS_COLORS (+36 more)

### Community 8 - "adventure.ts"
Cohesion: 0.09
Nodes (51): ask(), at(), buy(), COLS, DIRS, distances(), faint(), Fight (+43 more)

### Community 9 - "kinds.ts"
Cohesion: 0.08
Nodes (23): diff(), ADAPTERS, Card, cardPersonal(), deckAdapter, DEVICE_ONLY_APP, DICTATION_FIELDS, DICTATION_MAPS (+15 more)

### Community 10 - "study/store.ts"
Cohesion: 0.12
Nodes (37): ts-fsrs, byRisk(), dailyReviewCapacity(), forgetRisk(), isComeback(), RAMP, rampFactor(), rampLimit() (+29 more)

### Community 11 - "zhGames.ts"
Cohesion: 0.15
Nodes (25): catReply(), chainPool(), chainQuestion(), chainStart(), continuations(), CONTRAST, first(), han() (+17 more)

### Community 12 - "resume.ts"
Cohesion: 0.13
Nodes (23): CardType, buildQueue(), mixByRatio(), QueueItem, quickReview(), readyQueue(), reinsertOffset(), waiting() (+15 more)

### Community 13 - "HomePage.tsx"
Cohesion: 0.05
Nodes (83): Brand(), Layout(), NAV, ProgressCard(), SideLink(), DayStamp(), RankSeal(), StreakFlame() (+75 more)

### Community 14 - "cards.ts"
Cohesion: 0.10
Nodes (21): buildWordCard(), LinkableWord, SENTENCE_PERSONAL_FIELDS, SITUATION_TITLES, SituationFile, SituationFileSchema, SituationSentenceSchema, USER_FIELDS (+13 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "TopicDetailPage.tsx"
Cohesion: 0.17
Nodes (18): DailyCounts, cardCosts(), counted(), DailyGoal, estimateSessionMinutes(), EXTRA_ROUND_SEC, forgetRate(), Log (+10 more)

### Community 17 - "Button"
Cohesion: 0.08
Nodes (38): ApiKeysPage, Button(), inputClass, InlineImageKey(), submit(), checkApiKey(), parseBoundedInt(), emit() (+30 more)

### Community 18 - "SyncEngine"
Cohesion: 0.15
Nodes (6): onLocalChange(), SyncKind, lastTouched(), SyncEngine, device(), KindAdapter

### Community 19 - "scripts/enrich.ts"
Cohesion: 0.08
Nodes (44): AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, batchStates(), cachedIds(), collectBatches() (+36 more)

### Community 20 - "normalize.ts"
Cohesion: 0.18
Nodes (27): log(), readLines(), buildCedict(), buildChinese(), buildCvdictCompact(), buildEnglish(), CsvRow, cvKey() (+19 more)

### Community 21 - "vitest"
Cohesion: 0.17
Nodes (19): AiWordInfo, emptyDraft(), prefillWord(), resolveEnglishBase(), loadTatoebaIndex(), lookupWord(), clean(), shortViMeaning() (+11 more)

### Community 22 - "devDependencies"
Cohesion: 0.10
Nodes (25): devDependencies, csv-parse@^7.0.3, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, tsx@^4.23.15, @types/node@^26.6.6, @types/react@^19.3.0, @types/react-dom@^19.3.0 (+17 more)

### Community 23 - "boss.ts"
Cohesion: 0.08
Nodes (41): answer(), ask(), BOSS_HP, confusable(), GameEvent, GameOptions, GameState, HEAL_EVERY (+33 more)

### Community 24 - "backup.ts"
Cohesion: 0.08
Nodes (42): useToast(), BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), chooseBackupDir(), DirHandle, filesToPrune() (+34 more)

### Community 25 - "ShareReceiverPage.tsx"
Cohesion: 0.13
Nodes (15): LadderLevel, AnswerSignal, applyLadder(), CardCapabilities, EXERCISE_LABEL, FAST_MS, LADDER_LABEL, LadderResult (+7 more)

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "spec.ts"
Cohesion: 0.12
Nodes (30): WordTarget, ExerciseKind, buildSentenceSpec(), buildSpec(), buildWordSpec(), cap(), capabilities(), choice() (+22 more)

### Community 28 - "ZhGamesPage.tsx"
Cohesion: 0.11
Nodes (22): ChainGamePage, ToneGamePage, MascotName, CatEvent, catLine(), KIND, SASSY, toneRoast() (+14 more)

### Community 29 - "ui.tsx"
Cohesion: 0.08
Nodes (25): AddPage, App(), BackupPage, BossGamePage, DataDecksPage, DictationLessonPage, DictationPage, FreeSpeakingPage (+17 more)

### Community 30 - "hangman.ts"
Cohesion: 0.12
Nodes (37): Review Focus, Task 1: Game logic, Task 2: Hangman page and route, Task 3: Entry points, Task 4: Final check, allRevealed(), comboMultiplier(), guessLetter() (+29 more)

### Community 31 - "AdventurePage.tsx"
Cohesion: 0.11
Nodes (20): AdventurePage, Adventure, AskMode, Item, ITEMS, LANDS, PRICE, Save (+12 more)

### Community 32 - "data-schema.ts"
Cohesion: 0.11
Nodes (18): zod@^4.6.7, zod, CollocationSchema, EN_LEVELS, ExampleSchema, LanguageSchema, LEVEL_RANK, LevelSchema (+10 more)

### Community 33 - "WordComposer.tsx"
Cohesion: 0.08
Nodes (59): dexie-react-hooks, Badge(), EmptyState(), DeckSelect(), deckTitleOf(), ensureDefaultDeck(), readLast(), useDeckChoice() (+51 more)

### Community 34 - "chinese.ts"
Cohesion: 0.16
Nodes (18): gatherExamples(), norm(), now, tokenizeEnglish(), buildSentenceIndex(), ExampleCandidate, findSentencesWithWord(), IDEAL_LENGTH (+10 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "DictationPage.tsx"
Cohesion: 0.13
Nodes (30): ProgressBar(), StickyActions(), useIsMobile(), isPerfect(), clozeParts(), gapsReading(), lineSeed(), RenameForm() (+22 more)

### Community 37 - "manage/store.ts"
Cohesion: 0.25
Nodes (16): fake-indexeddb, defaultDeckTitle(), userWordDeck(), defaultDeckId(), kindOf(), MoveBar(), move(), Table (+8 more)

### Community 38 - "shuffle"
Cohesion: 0.25
Nodes (10): knownBands(), pickPlacementQuestions(), PlacementWord, words, wordsInBands(), PLACEMENT_BANDS, PlacementQuiz(), chooseDistractors() (+2 more)

### Community 39 - "VocaMaster"
Cohesion: 0.14
Nodes (13): 10. Cấu trúc thư mục, 11. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Đồng bộ giữa các thiết bị (không bắt buộc), 6. Bắt câu (+5 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "resilience.test.ts"
Cohesion: 0.15
Nodes (17): learn(), food, isNewWord(), isStudyable(), loadStudyCard(), FOUNDATION_IDS, foundationFits(), interleaveFoundation() (+9 more)

### Community 42 - "useStudyReminder.ts"
Cohesion: 0.28
Nodes (14): buildIcs(), isReminderDue(), localDayKey(), pad(), parseTime(), ReminderSettings(), toggle(), checkNow() (+6 more)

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
Nodes (32): LangMark(), buildSituationCards(), linkKeywords(), situationDeckId(), deckTitle(), importSituations(), importWordDeck(), loadManifest() (+24 more)

### Community 48 - "Exercises.tsx"
Cohesion: 0.22
Nodes (19): DiffView(), zhFont(), shortMeaning(), splitKnown(), WordGloss(), HandwritingPractice(), AudioButton(), BaseProps (+11 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "chinese.ts"
Cohesion: 0.14
Nodes (21): applyTone(), containsChineseWord(), countHanzi(), MARK_TO_TONE, numericToMarks(), segmentChinese(), splitTone(), TONE_MARKS (+13 more)

### Community 51 - "adventureScene.ts"
Cohesion: 0.20
Nodes (18): biome(), Spot, blob(), BOSS_COLORS, creature(), Ctx, drawAdventure(), drawFight() (+10 more)

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - "writing.ts"
Cohesion: 0.13
Nodes (17): WordCard, Ask, PlayOptions, exampleFor(), hanCount(), pickWritingRound(), ROUND_SIZE, now (+9 more)

### Community 54 - "score.ts"
Cohesion: 0.21
Nodes (20): chineseNumber(), EN_ONES, EN_TENS, NO_APOSTROPHE, normalizeSpokenChinese(), normalizeSpokenEnglish(), scoreSpeech(), SpeechScore (+12 more)

### Community 55 - "cx"
Cohesion: 0.14
Nodes (23): StoredImage(), db, ImagePicker(), KEY_HELP, EmojiData, loadEmojiData(), STOP, suggestEmojis() (+15 more)

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 57 - "YouTubeTab.tsx"
Cohesion: 0.15
Nodes (28): clearLessonProgress(), deleteVideoLesson(), setVideoPinned(), useVideoLessons(), levelLabel(), buildVideoLesson(), cleanTitle(), fetchVideoTitle() (+20 more)

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 59 - "db/types.ts"
Cohesion: 0.12
Nodes (23): dexie, NEW_STUDY_STATE, VocaDB, Deck, Dialogue, DialogueLine, ReviewLog, SentenceCard (+15 more)

### Community 63 - "cloud.ts"
Cohesion: 0.15
Nodes (17): errText(), initSync(), listeners, logout(), restore(), setStatus(), start(), status (+9 more)

### Community 64 - "ai.ts"
Cohesion: 0.11
Nodes (28): @anthropic-ai/sdk@^1.3.0, @anthropic-ai/sdk, AI_PROVIDERS, AiError, AiProvider, AiSentenceInfo, aiSentenceInfo(), AiSpeakingFeedback (+20 more)

### Community 65 - "comprehensible.ts"
Cohesion: 0.36
Nodes (9): companionContent(), refreshCompanions(), coveredByKnown(), easiest(), isComprehensible(), known, unknownWords(), ensureCompanionSentence() (+1 more)

### Community 66 - "Luyện viết chữ Hán Implementation Plan"
Cohesion: 0.33
Nodes (5): Global Constraints, Luyện viết chữ Hán Implementation Plan, Review Focus, Task 1: `pickWritingRound`, Task 2: `WritingPage` + route + link

### Community 67 - "vite.config.ts"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 68 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 69 - "ShareReceiverPage.tsx"
Cohesion: 0.46
Nodes (8): addCaptured(), QuickAdd(), bookmarkletCode(), captureLanguage(), cleanCaptured(), isSingleWord(), splitSentences(), ShareReceiverPage()

### Community 70 - "lessons-data.test.ts"
Cohesion: 0.14
Nodes (15): all, DATA, EN_ORDER, enCoverage(), enLowest, enWords, files, knownZh() (+7 more)

### Community 71 - "dictation/store.ts"
Cohesion: 0.16
Nodes (21): LineGrade, cache, capVideos(), createdAt(), EMPTY, findLesson(), freshProgress(), getDictationState() (+13 more)

### Community 72 - "plan.ts"
Cohesion: 0.39
Nodes (5): ManifestDeck, levelLadder(), ORDER, starterPlan(), decks

### Community 73 - "fsrs.ts"
Cohesion: 0.18
Nodes (13): FIRST_REVIEW_MAX_DAYS, isShortTerm(), LEARNING_STEPS, RELEARNING_STEPS, reviewCard(), scheduler(), schedulers, t0 (+5 more)

### Community 74 - "WritingPage.tsx"
Cohesion: 0.36
Nodes (8): hanzi-writer, charDataLoader(), loadWriter(), strokeColors(), StrokeOrder(), WriterCtor, WritingQuiz(), WritingResult

### Community 75 - "SpeechPractice.tsx"
Cohesion: 0.18
Nodes (16): pinyin-pro, applyHintCap(), bestOfAlternatives(), CharPinyin, englishNumberWords(), ratingFromSpeech(), speechHint(), loadCharPinyin() (+8 more)

### Community 76 - "grade.ts"
Cohesion: 0.21
Nodes (17): attemptScore(), blankReading(), canonicalEnglish(), englishParts(), gradeChinese(), GradedToken, gradeEnglish(), gradeLine() (+9 more)

### Community 77 - "transcript.ts"
Cohesion: 0.20
Nodes (19): autoBlank(), buildManualLesson(), cleanCaption(), clockParts(), clockText(), Cue, cuesToSentences(), dedupe() (+11 more)

### Community 79 - "vitest"
Cohesion: 0.14
Nodes (7): vitest, appLevel(), HASHES, KEYS, legacyUrl(), PATHS, VALUES

### Community 80 - "main.tsx"
Cohesion: 0.27
Nodes (7): react-dom@^19.3.1, react-dom, applyTheme(), getTheme(), media(), Theme, watchSystemTheme()

### Community 81 - "DictationLesson"
Cohesion: 0.14
Nodes (8): DictationLesson, ERRORS, LinePlayer, loadApi(), useVideoPlayer(), Window, YTNamespace, YTPlayer

### Community 82 - "TopicDetailPage.tsx"
Cohesion: 0.10
Nodes (33): LearnPage, TopicsPage, Kbd(), topicDetailHref(), topicSessionHref(), themeState(), ICON, ThemeIcon() (+25 more)

### Community 83 - "add/store.ts"
Cohesion: 0.14
Nodes (21): Register, SentenceSource, enrichWordWithAi(), run, swimming, tatoeba, addInboxSentence(), approveSentence() (+13 more)

### Community 84 - "DictationPage.tsx"
Cohesion: 0.11
Nodes (33): Mascot(), urls, dayNumber(), defaultLevel(), estimateSeconds(), formatDuration(), Gap, gapCandidates() (+25 more)

### Community 85 - "allowScripts"
Cohesion: 0.67
Nodes (3): allowScripts, esbuild@0.28.2, tesseract.js

### Community 86 - "validate.ts"
Cohesion: 0.12
Nodes (27): { ctx, zhRaw }, proposals, raws, NORMALIZED_DIR, erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence() (+19 more)

### Community 87 - "dictation/types.ts"
Cohesion: 0.10
Nodes (22): ALL_LEVELS, DICTATION_LEVELS, DictationFile, DictationLessonSchema, DictationLine, DictationLineSchema, KIND_LABEL, KIND_SHORT (+14 more)

### Community 88 - "Thiết kế: "Mèo phiêu lưu ký""
Cohesion: 0.29
Nodes (6): Câu hỏi theo ngôn ngữ, Cấu trúc code, Luật chơi, Mục đích, Ranh giới, Thiết kế: "Mèo phiêu lưu ký"

### Community 89 - "SpeechNotice.tsx"
Cohesion: 0.60
Nodes (5): HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice()

### Community 90 - "useDefaultLanguage.ts"
Cohesion: 0.70
Nodes (3): defaultLanguage(), useDefaultLanguage(), readLastLanguage()

### Community 91 - "findKeywordSpan"
Cohesion: 0.31
Nodes (7): Highlighted(), SentenceKeyword, knownWordsIn(), escapeRegExp(), findKeywordSpan(), Span, splitBySpans()

### Community 94 - "english.ts"
Cohesion: 0.24
Nodes (13): adjForms(), ADJS, containsEnglishWord(), englishMatchPatterns(), englishWordForms(), MODALS, nounForms(), PLURALS (+5 more)

### Community 95 - "starter.ts"
Cohesion: 0.50
Nodes (3): RANK, starterRank(), ZH_STARTER

## Knowledge Gaps
- **1 isolated node(s):** `./tsconfig.app.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 573 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `SessionPage.tsx`, `speech.ts`, `adventure.ts`, `study/store.ts`, `zhGames.ts`, `resume.ts`, `HomePage.tsx`, `cards.ts`, `TopicDetailPage.tsx`, `Button`, `vitest`, `devDependencies`, `boss.ts`, `backup.ts`, `ShareReceiverPage.tsx`, `spec.ts`, `hangman.ts`, `WordComposer.tsx`, `chinese.ts`, `manage/store.ts`, `shuffle`, `resilience.test.ts`, `useStudyReminder.ts`, `ActiveClock`, `allowScripts`, `chinese.ts`, `writing.ts`, `score.ts`, `cx`, `YouTubeTab.tsx`, `db/types.ts`, `ai.ts`, `comprehensible.ts`, `ShareReceiverPage.tsx`, `lessons-data.test.ts`, `dictation/store.ts`, `plan.ts`, `fsrs.ts`, `SpeechPractice.tsx`, `grade.ts`, `transcript.ts`, `TopicDetailPage.tsx`, `add/store.ts`, `DictationPage.tsx`, `validate.ts`, `dictation/types.ts`, `useDefaultLanguage.ts`, `findKeywordSpan`, `english.ts`, `starter.ts`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Card` be split into smaller, more focused modules?**
  _Cohesion score 0.11517165005537099 - nodes in this community are weakly interconnected._
- **Why does `cx()` connect `useSettings` to `Card`, `SessionPage.tsx`, `speech.ts`, `BossGamePage.tsx`, `adventure.ts`, `HomePage.tsx`, `Button`, `backup.ts`, `ShareReceiverPage.tsx`, `ZhGamesPage.tsx`, `hangman.ts`, `AdventurePage.tsx`, `WordComposer.tsx`, `DictationPage.tsx`, `manage/store.ts`, `useStudyReminder.ts`, `importer.ts`, `Exercises.tsx`, `cx`, `YouTubeTab.tsx`, `ShareReceiverPage.tsx`, `WritingPage.tsx`, `SpeechPractice.tsx`, `TopicDetailPage.tsx`, `DictationPage.tsx`, `SpeechNotice.tsx`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Should `SessionPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08953900709219859 - nodes in this community are weakly interconnected._
- **Why does `Language` connect `db/types.ts` to `draft.ts`, `Card`, `SessionPage.tsx`, `useSettings`, `speech.ts`, `study/store.ts`, `resume.ts`, `cards.ts`, `scripts/enrich.ts`, `vitest`, `backup.ts`, `spec.ts`, `data-schema.ts`, `WordComposer.tsx`, `chinese.ts`, `manage/store.ts`, `resilience.test.ts`, `allowScripts`, `importer.ts`, `Exercises.tsx`, `writing.ts`, `score.ts`, `YouTubeTab.tsx`, `ai.ts`, `comprehensible.ts`, `ShareReceiverPage.tsx`, `dictation/store.ts`, `plan.ts`, `SpeechPractice.tsx`, `grade.ts`, `transcript.ts`, `TopicDetailPage.tsx`, `add/store.ts`, `DictationPage.tsx`, `validate.ts`, `dictation/types.ts`, `SpeechNotice.tsx`, `useDefaultLanguage.ts`, `findKeywordSpan`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._
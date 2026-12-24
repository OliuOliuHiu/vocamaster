# Graph Report - vocamaster  (2026-12-24)

## Corpus Check
- 744 files · ~4,915,082 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 2268 nodes · 7719 edges · 89 communities (85 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 80 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3ed2a972`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- useSettings
- cx
- SessionPage.tsx
- dependencies
- useSettings
- HandsFreePage.tsx
- playCorrect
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
- settings.ts
- answers.ts
- compilerOptions
- spec.ts
- HomePage.tsx
- ui.tsx
- hangman.ts
- AdventurePage.tsx
- adventureScene.ts
- WordComposer
- chinese.ts
- compilerOptions
- DictationPage.tsx
- manage/store.ts
- ProgressBar
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- ladder.ts
- DictationPage.tsx
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- allowScripts
- importer.ts
- WordComposer.tsx
- extras
- chinese.ts
- Thiết kế: game đấu boss ("Mèo đấu Quái Quên")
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
- data-schema.ts
- vite.config.ts
- tsconfig.test.json
- Button
- lessons-data.test.ts
- dictation/store.ts
- comeback.ts
- fsrs.ts
- queue.ts
- SpeechPractice.tsx
- grade.ts
- transcript.ts
- 2026-12-06-hanzi-writing-design.md
- english.ts
- ui.tsx
- dictation/types.ts
- TopicDetailPage.tsx
- add/store.ts
- DictationPage.tsx
- package.json
- pinyin.ts
- themes.ts
- Thiết kế: "Mèo phiêu lưu ký"

## God Nodes (most connected - your core abstractions)
1. `cx()` - 175 edges
2. `Button()` - 120 edges
3. `Card()` - 88 edges
4. `useSettings()` - 84 edges
5. `Language` - 78 edges
6. `vitest` - 70 edges
7. `react` - 66 edges
8. `SessionPage()` - 65 edges
9. `WordCard` - 58 edges
10. `lucide-react` - 55 edges

## Surprising Connections (you probably didn't know these)
- `Cách tiếp cận đã chọn` --references--> `practiceHref()`  [INFERRED]
  docs/superpowers/specs/2026-11-30-hangman-design.md → src/features/study/items.ts
- `Ranh giới` --references--> `practiceHref()`  [INFERRED]
  docs/superpowers/specs/2026-12-23-boss-game-design.md → src/features/study/items.ts
- `Task 1: Game logic` --references--> `WordCard`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/db/types.ts
- `Task 2: Hangman page and route` --references--> `posLabel()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/lib/pos.ts
- `Task 2: Hangman page and route` --references--> `isLeech()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/lib/status.ts

## Import Cycles
- 2-file cycle: `src/components/Mascot.tsx -> src/components/ui.tsx -> src/components/Mascot.tsx`

## Communities (89 total, 4 thin omitted)

### Community 0 - "useSettings"
Cohesion: 0.13
Nodes (18): ApiKeysPage, InlineImageKey(), submit(), AI_PROVIDERS, aiAccess(), AiProvider, AiSentenceInfo, DEFAULT_MODEL (+10 more)

### Community 1 - "cx"
Cohesion: 0.17
Nodes (27): Confetti(), DiffView(), zhFont(), Button(), Card(), cx(), CustomExample(), RecentWords() (+19 more)

### Community 2 - "SessionPage.tsx"
Cohesion: 0.07
Nodes (43): Task 3: Entry points, COLORS, HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice(), CharProgress (+35 more)

### Community 3 - "dependencies"
Cohesion: 0.12
Nodes (16): dependencies, @anthropic-ai/sdk@^1.3.0, dexie@^4.4.7, dexie-cloud-addon@^4.4.16, dexie-react-hooks@^4.4.0, emojilib@^4.0.3, hanzi-writer@^3.7.3, lucide-react@^1.64.0 (+8 more)

### Community 4 - "useSettings"
Cohesion: 0.06
Nodes (72): hanzi-writer, CharReading, ChineseChars(), ChineseText(), HanVietLine(), loadPinyin(), PinyinFn, RadicalChips() (+64 more)

### Community 5 - "HandsFreePage.tsx"
Cohesion: 0.16
Nodes (27): altVoice(), canSpeak(), effectiveRate(), hasVoice(), isRoboticVoice(), listVoices(), loadVoices(), matchesLanguage() (+19 more)

### Community 6 - "playCorrect"
Cohesion: 0.22
Nodes (12): Cách tiếp cận đã chọn, Mục đích, Thiết kế, Thiết kế: game Hangman tiếng Anh ("Mèo leo thang"), Để người làm tự quyết, playBoom(), playCorrect(), playLevelUp() (+4 more)

### Community 7 - "BossGamePage.tsx"
Cohesion: 0.09
Nodes (39): BOSS_X, LANES, move(), newGame(), ROUND_WORDS, shoot(), expert(), blob() (+31 more)

### Community 8 - "adventure.ts"
Cohesion: 0.10
Nodes (45): ask(), AskMode, at(), COLS, DIRS, distances(), faint(), Fight (+37 more)

### Community 9 - "kinds.ts"
Cohesion: 0.08
Nodes (26): SyncDB, diff(), Dirty, SyncItem, ADAPTERS, Card, cardPersonal(), deckAdapter (+18 more)

### Community 10 - "study/store.ts"
Cohesion: 0.08
Nodes (38): LadderLevel, learn(), rampLimit(), LadderResult, promote(), StudyCard, RANK, starterRank() (+30 more)

### Community 11 - "zhGames.ts"
Cohesion: 0.08
Nodes (47): ChainGamePage, ToneGamePage, CatEvent, catLine(), KIND, SASSY, toneRoast(), loadSource() (+39 more)

### Community 12 - "resilience.test.ts"
Cohesion: 0.12
Nodes (19): food, put(), ACTIVE_SESSION_KEY, chain, clearActiveSession(), dayOf(), enqueue(), loadActiveSession() (+11 more)

### Community 13 - "StatsPage.tsx"
Cohesion: 0.09
Nodes (40): getCharProgress(), LevelInfo, levelInfo(), RANKS, totalXp(), XP_CORRECT, XP_WRONG, xpForLevel() (+32 more)

### Community 14 - "cards.ts"
Cohesion: 0.07
Nodes (29): fake-indexeddb, Highlighted(), buildSituationCards(), companionContent(), LinkableWord, NEW_STUDY_STATE, SENTENCE_PERSONAL_FIELDS, SituationFile (+21 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "TopicDetailPage.tsx"
Cohesion: 0.16
Nodes (21): onWriteStepDone(), addExtraTime(), counted(), countedMs(), DailyGoal, dailyGoal(), estimateSessionMinutes(), EXTRA_ROUND_SEC (+13 more)

### Community 17 - "SettingsPage.tsx"
Cohesion: 0.12
Nodes (22): react-dom@^19.3.1, react-dom, SettingsPage, parseBoundedInt(), applyTheme(), getTheme(), media(), Theme (+14 more)

### Community 18 - "SyncEngine"
Cohesion: 0.14
Nodes (8): onLocalChange(), SyncKind, lastTouched(), SyncEngine, agree(), putRow(), device(), KindAdapter

### Community 19 - "validate.ts"
Cohesion: 0.10
Nodes (38): { ctx, zhRaw }, proposals, raws, batchStates(), cachedIds(), collectBatches(), main(), pendingIds() (+30 more)

### Community 20 - "normalize.ts"
Cohesion: 0.19
Nodes (26): log(), readLines(), ROOT, buildCedict(), buildChinese(), buildCvdictCompact(), buildEnglish(), CsvRow (+18 more)

### Community 21 - "vitest"
Cohesion: 0.11
Nodes (28): vitest, aiPatch(), AiWordInfo, prefillWord(), resolveEnglishBase(), run, swimming, tatoeba (+20 more)

### Community 22 - "devDependencies"
Cohesion: 0.13
Nodes (15): devDependencies, csv-parse@^7.0.3, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, tsx@^4.23.15, @types/node@^26.6.6, @types/react@^19.3.0, typescript@^7.0.2 (+7 more)

### Community 23 - "boss.ts"
Cohesion: 0.11
Nodes (32): makeAsk(), misspellings(), answer(), ask(), BOSS_HP, COLUMN_GAP, confusable(), GameEvent (+24 more)

### Community 24 - "settings.ts"
Cohesion: 0.06
Nodes (64): useToast(), BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), chooseBackupDir(), DirHandle, filesToPrune() (+56 more)

### Community 25 - "answers.ts"
Cohesion: 0.33
Nodes (11): alignmentScore(), alignTokens(), checkSentence(), checkWord(), CONTRACTIONS, isNearMiss(), levenshtein(), SentenceCheck (+3 more)

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "spec.ts"
Cohesion: 0.10
Nodes (35): WordTarget, ExerciseResult, ExerciseKind, Current, buildSentenceSpec(), buildSpec(), buildWordSpec(), cap() (+27 more)

### Community 28 - "HomePage.tsx"
Cohesion: 0.19
Nodes (20): ProgressCard(), Mascot(), MascotName, urls, DayStamp(), RankSeal(), StreakFlame(), XpBar() (+12 more)

### Community 29 - "ui.tsx"
Cohesion: 0.07
Nodes (30): AdventurePage, App(), BackupPage, BossGamePage, DataDecksPage, DictationLessonPage, DictationPage, FreeSpeakingPage (+22 more)

### Community 30 - "hangman.ts"
Cohesion: 0.11
Nodes (37): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Review Focus, Task 1: Game logic, Task 2: Hangman page and route, Task 4: Final check, allRevealed(), comboMultiplier() (+29 more)

### Community 31 - "AdventurePage.tsx"
Cohesion: 0.09
Nodes (29): Adventure, buy(), gainXp(), Item, ITEMS, LANDS, PRICE, Save (+21 more)

### Community 32 - "adventureScene.ts"
Cohesion: 0.25
Nodes (16): biome(), blob(), BOSS_COLORS, creature(), Ctx, drawAdventure(), drawFight(), drawMap() (+8 more)

### Community 33 - "WordComposer"
Cohesion: 0.38
Nodes (10): DeckSelect(), deckTitleOf(), ensureDefaultDeck(), readLast(), useDeckChoice(), userWordDeck(), WordComposer(), LookupContext (+2 more)

### Community 34 - "chinese.ts"
Cohesion: 0.11
Nodes (32): buildCandidates(), check(), gatherExamples(), norm(), now, applyTone(), containsChineseWord(), countHanzi() (+24 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "DictationPage.tsx"
Cohesion: 0.15
Nodes (25): StickyActions(), useIsMobile(), lineSeed(), RenameForm(), saveLinesToLibrary(), useDictationState(), stopSpeaking(), DictationLessonPage() (+17 more)

### Community 37 - "manage/store.ts"
Cohesion: 0.22
Nodes (18): buildWordCard(), defaultDeckTitle(), defaultDeckId(), kindOf(), MoveBar(), move(), useDecks(), SentenceEditor() (+10 more)

### Community 38 - "ProgressBar"
Cohesion: 0.21
Nodes (11): knownBands(), pickPlacementQuestions(), PlacementWord, words, wordsInBands(), PLACEMENT_BANDS, PlacementQuiz(), Question (+3 more)

### Community 39 - "VocaMaster"
Cohesion: 0.14
Nodes (13): 10. Cấu trúc thư mục, 11. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Đồng bộ giữa các thiết bị (không bắt buộc), 6. Bắt câu (+5 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "ladder.ts"
Cohesion: 0.14
Nodes (14): CardType, AnswerSignal, applyLadder(), CardCapabilities, EXERCISE_LABEL, FAST_MS, RATING_LABEL, SENTENCE_KINDS (+6 more)

### Community 42 - "DictationPage.tsx"
Cohesion: 0.23
Nodes (16): estimateSeconds(), formatDuration(), isSnoozed(), loadLessons(), setDictationLevel(), snoozeSuggestion(), usableProgress(), levelLabel() (+8 more)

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
Nodes (39): LangMark(), linkKeywords(), situationDeckId(), deckTitle(), importSituations(), importWordDeck(), loadManifest(), Manifest (+31 more)

### Community 48 - "WordComposer.tsx"
Cohesion: 0.27
Nodes (10): clearComposerDraft(), ComposerDraft, loadComposerDraft(), saveComposerDraft(), ExampleOption, ImageChoice, WordDraft, SOURCE_LABEL (+2 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "chinese.ts"
Cohesion: 0.20
Nodes (12): FINAL_VI, FINALS, INITIAL_VI, INITIALS, MARK, PALATAL, placeTone(), RETROFLEX (+4 more)

### Community 51 - "Thiết kế: game đấu boss ("Mèo đấu Quái Quên")"
Cohesion: 0.25
Nodes (7): Chọn từ, Cấu trúc code, Luật chơi, Mục đích, Ranh giới, Thiết kế: game đấu boss ("Mèo đấu Quái Quên"), Tách Hành trình chữ Hán thành game riêng

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - "WritingPage.tsx"
Cohesion: 0.11
Nodes (24): Global Constraints, Luyện viết chữ Hán Implementation Plan, Review Focus, Task 1: `pickWritingRound`, Task 2: `WritingPage` + route + link, WritingPage, WordCard, Ask (+16 more)

### Community 54 - "SyncWelcome.tsx"
Cohesion: 0.13
Nodes (29): Brand(), Layout(), NAV, SideLink(), AutoBackupBanner(), subscribe(), useOnline(), alertText() (+21 more)

### Community 55 - "cx"
Cohesion: 0.12
Nodes (29): ImageRef, ImagePicker(), KEY_HELP, PendingImage, updateWord(), Field(), Offer(), WordEditor() (+21 more)

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 57 - "YouTubeTab.tsx"
Cohesion: 0.18
Nodes (22): buildVideoLesson(), cleanTitle(), fetchVideoTitle(), formatClock(), guessDuration(), MAX_TITLE, normalizeLevel(), parseClock() (+14 more)

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 59 - "db/types.ts"
Cohesion: 0.13
Nodes (22): dexie, VocaDB, Deck, Dialogue, DialogueLine, ReviewLog, SentenceCard, Setting (+14 more)

### Community 63 - "cloud.ts"
Cohesion: 0.14
Nodes (21): cloudStatus(), errText(), initSync(), onUser(), listeners, logout(), onVisibility(), restore() (+13 more)

### Community 64 - "ai.ts"
Cohesion: 0.18
Nodes (22): @anthropic-ai/sdk, enrichWordWithAi(), AiError, AiSpeakingFeedback, aiSpeakingFeedback(), aiTranscribeYouTube(), AiWordInfo, aiWordInfo() (+14 more)

### Community 65 - "comprehensible.ts"
Cohesion: 0.30
Nodes (10): refreshCompanions(), coveredByKnown(), easiest(), isComprehensible(), known, unknownWords(), ensureCompanionSentence(), readable() (+2 more)

### Community 66 - "data-schema.ts"
Cohesion: 0.05
Nodes (44): zod@^4.6.7, zod, AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, confirm() (+36 more)

### Community 67 - "vite.config.ts"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 68 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 69 - "Button"
Cohesion: 0.13
Nodes (26): AddPage, ProgressBar(), SentenceSource, addCaptured(), CaptureGuide(), BulkWords(), Candidate, CandidateList() (+18 more)

### Community 70 - "lessons-data.test.ts"
Cohesion: 0.14
Nodes (16): all, DATA, EN_ORDER, enCoverage(), enLowest, enWords, files, knownZh() (+8 more)

### Community 71 - "dictation/store.ts"
Cohesion: 0.16
Nodes (24): LineGrade, cache, capVideos(), clearLessonProgress(), createdAt(), deleteVideoLesson(), EMPTY, findLesson() (+16 more)

### Community 72 - "comeback.ts"
Cohesion: 0.24
Nodes (11): byRisk(), dailyReviewCapacity(), forgetRisk(), isComeback(), RAMP, rampFactor(), now, pace (+3 more)

### Community 73 - "fsrs.ts"
Cohesion: 0.21
Nodes (11): FIRST_REVIEW_MAX_DAYS, isShortTerm(), LEARNING_STEPS, RELEARNING_STEPS, reviewCard(), scheduler(), schedulers, t0 (+3 more)

### Community 74 - "queue.ts"
Cohesion: 0.36
Nodes (9): buildQueue(), mixByRatio(), QueueItem, quickReview(), readyQueue(), reinsertOffset(), waiting(), SavedSession (+1 more)

### Community 75 - "SpeechPractice.tsx"
Cohesion: 0.17
Nodes (20): applyHintCap(), bestOfAlternatives(), CharPinyin, chineseNumber(), EN_ONES, EN_TENS, englishNumberWords(), NO_APOSTROPHE (+12 more)

### Community 76 - "grade.ts"
Cohesion: 0.21
Nodes (17): attemptScore(), blankReading(), canonicalEnglish(), englishParts(), gradeChinese(), GradedToken, gradeEnglish(), gradeLine() (+9 more)

### Community 77 - "transcript.ts"
Cohesion: 0.20
Nodes (19): autoBlank(), buildManualLesson(), cleanCaption(), clockParts(), clockText(), Cue, cuesToSentences(), dedupe() (+11 more)

### Community 79 - "english.ts"
Cohesion: 0.31
Nodes (10): adjForms(), ADJS, englishWordForms(), MODALS, nounForms(), PLURALS, sForm(), shouldDouble() (+2 more)

### Community 80 - "ui.tsx"
Cohesion: 0.10
Nodes (36): dexie-react-hooks, lucide-react, react, react-router, HandsFreePage, SourcesPage, FlipCard(), ToastMessage (+28 more)

### Community 81 - "dictation/types.ts"
Cohesion: 0.08
Nodes (18): ALL_LEVELS, DICTATION_LEVELS, DictationFile, DictationLesson, DictationLessonSchema, DictationLine, DictationLineSchema, KIND_LABEL (+10 more)

### Community 82 - "TopicDetailPage.tsx"
Cohesion: 0.14
Nodes (26): ts-fsrs@^6.0.0, ts-fsrs, DailyCounts, foundationFits(), enabledWords(), foundationWords(), statsFor(), themeState() (+18 more)

### Community 83 - "add/store.ts"
Cohesion: 0.14
Nodes (26): Register, emptyDraft(), addInboxSentence(), approveSentence(), deleteSentence(), ensureDeck(), findExistingWordOrLemma(), knownWordsIn() (+18 more)

### Community 84 - "DictationPage.tsx"
Cohesion: 0.13
Nodes (24): isPerfect(), clozeParts(), dayNumber(), defaultLevel(), Gap, gapCandidates(), gapsReading(), hintText() (+16 more)

### Community 85 - "package.json"
Cohesion: 0.14
Nodes (13): allowScripts, esbuild@0.28.2, tesseract.js, @types/react-dom@^19.3.0, @types/unbzip2-stream@^1.4.3, unbzip2-stream@^1.4.3, name, private (+5 more)

### Community 86 - "pinyin.ts"
Cohesion: 0.30
Nodes (10): pinyin-pro@^3.29.5, pinyin-pro, erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin(), syllablesInSentence() (+2 more)

### Community 87 - "themes.ts"
Cohesion: 0.18
Nodes (14): TopicScope, parseTopicScope(), topicSessionHref(), THEME_OVERRIDES, ThemeStats, isThemeId(), LABEL_THEME, byId (+6 more)

### Community 88 - "Thiết kế: "Mèo phiêu lưu ký""
Cohesion: 0.29
Nodes (6): Câu hỏi theo ngôn ngữ, Cấu trúc code, Luật chơi, Mục đích, Ranh giới, Thiết kế: "Mèo phiêu lưu ký"

## Knowledge Gaps
- **1 isolated node(s):** `./tsconfig.app.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 585 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cx()` connect `cx` to `useSettings`, `SessionPage.tsx`, `useSettings`, `HandsFreePage.tsx`, `BossGamePage.tsx`, `zhGames.ts`, `StatsPage.tsx`, `SettingsPage.tsx`, `settings.ts`, `HomePage.tsx`, `hangman.ts`, `AdventurePage.tsx`, `WordComposer`, `DictationPage.tsx`, `manage/store.ts`, `ladder.ts`, `DictationPage.tsx`, `importer.ts`, `WordComposer.tsx`, `WritingPage.tsx`, `SyncWelcome.tsx`, `cx`, `YouTubeTab.tsx`, `Button`, `SpeechPractice.tsx`, `ui.tsx`, `TopicDetailPage.tsx`, `add/store.ts`, `DictationPage.tsx`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `useSettings` be split into smaller, more focused modules?**
  _Cohesion score 0.13043478260869565 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `useSettings`, `SessionPage.tsx`, `useSettings`, `HandsFreePage.tsx`, `adventure.ts`, `study/store.ts`, `zhGames.ts`, `resilience.test.ts`, `StatsPage.tsx`, `cards.ts`, `TopicDetailPage.tsx`, `SettingsPage.tsx`, `devDependencies`, `boss.ts`, `settings.ts`, `answers.ts`, `spec.ts`, `ui.tsx`, `hangman.ts`, `chinese.ts`, `manage/store.ts`, `ProgressBar`, `ActiveClock`, `allowScripts`, `importer.ts`, `WordComposer.tsx`, `chinese.ts`, `WritingPage.tsx`, `cx`, `YouTubeTab.tsx`, `db/types.ts`, `comprehensible.ts`, `Button`, `lessons-data.test.ts`, `dictation/store.ts`, `comeback.ts`, `fsrs.ts`, `queue.ts`, `SpeechPractice.tsx`, `grade.ts`, `transcript.ts`, `TopicDetailPage.tsx`, `add/store.ts`, `DictationPage.tsx`, `package.json`, `pinyin.ts`, `themes.ts`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **Should `SessionPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07477288609364081 - nodes in this community are weakly interconnected._
- **Why does `Language` connect `db/types.ts` to `cx`, `SessionPage.tsx`, `useSettings`, `HandsFreePage.tsx`, `cards.ts`, `validate.ts`, `vitest`, `settings.ts`, `answers.ts`, `spec.ts`, `WordComposer`, `chinese.ts`, `manage/store.ts`, `DictationPage.tsx`, `allowScripts`, `importer.ts`, `WordComposer.tsx`, `cx`, `YouTubeTab.tsx`, `ai.ts`, `comprehensible.ts`, `data-schema.ts`, `Button`, `dictation/store.ts`, `SpeechPractice.tsx`, `grade.ts`, `transcript.ts`, `ui.tsx`, `dictation/types.ts`, `TopicDetailPage.tsx`, `add/store.ts`, `DictationPage.tsx`, `themes.ts`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._
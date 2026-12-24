# Graph Report - vocamaster  (2026-12-24)

## Corpus Check
- 743 files · ~4,914,270 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 2258 nodes · 7689 edges · 92 communities (87 shown, 5 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 79 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e195ccd6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- useSettings
- backup.ts
- SessionPage.tsx
- dependencies
- useSettings
- HandsFreePage.tsx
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
- answers.ts
- compilerOptions
- spec.ts
- HomePage.tsx
- ui.tsx
- hangman.ts
- AdventurePage.tsx
- data-schema.ts
- WordComposer.tsx
- chinese.ts
- compilerOptions
- DictationPage.tsx
- manage/store.ts
- ProgressBar
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- foundation.ts
- useStudyReminder.ts
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- allowScripts
- importer.ts
- Language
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
- scripts/enrich.ts
- vite.config.ts
- tsconfig.test.json
- Button
- lessons-data.test.ts
- dictation/store.ts
- SpeechNotice.tsx
- fsrs.ts
- WritingPage.tsx
- SpeechPractice.tsx
- grade.ts
- transcript.ts
- 2026-12-06-hanzi-writing-design.md
- legacyRoutes.ts
- react
- dictation/types.ts
- TopicDetailPage.tsx
- add/store.ts
- DictationPage.tsx
- package.json
- pinyin.ts
- LearnPage.tsx
- Thiết kế: "Mèo phiêu lưu ký"
- useOnline.ts
- LibraryPage.tsx
- update.test.ts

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
- `Ranh giới` --references--> `practiceHref()`  [INFERRED]
  docs/superpowers/specs/2026-12-23-boss-game-design.md → src/features/study/items.ts
- `Task 1: Game logic` --references--> `WordCard`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/db/types.ts
- `Thiết kế` --references--> `useSpeak()`  [INFERRED]
  docs/superpowers/specs/2026-11-30-hangman-design.md → src/hooks/useSpeak.ts
- `Task 1: Game logic` --references--> `meaningOf()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/features/study/spec.ts
- `Review Focus` --references--> `useKeys()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/hooks/useKeys.ts

## Import Cycles
- 2-file cycle: `src/components/Mascot.tsx -> src/components/ui.tsx -> src/components/Mascot.tsx`

## Communities (92 total, 5 thin omitted)

### Community 0 - "useSettings"
Cohesion: 0.12
Nodes (22): ApiKeysPage, InlineImageKey(), submit(), TopicChoice, AI_PROVIDERS, AiProvider, DEFAULT_MODEL, checkApiKey() (+14 more)

### Community 1 - "backup.ts"
Cohesion: 0.16
Nodes (16): BACKUP_FORMAT, BACKUP_VERSION, BackupFile, blobToDataUrl(), dataUrlToBlob(), DATE_KEYS, importBackup(), LOCAL_ONLY_SETTINGS (+8 more)

### Community 2 - "SessionPage.tsx"
Cohesion: 0.07
Nodes (52): StickyActions(), CharProgress, CharState, hanChars(), HandwritingMode, handwritingOn(), mark(), markTraced() (+44 more)

### Community 3 - "dependencies"
Cohesion: 0.11
Nodes (18): dependencies, @anthropic-ai/sdk@^1.3.0, dexie@^4.4.7, dexie-cloud-addon@^4.4.16, dexie-react-hooks@^4.4.0, emojilib@^4.0.3, hanzi-writer@^3.7.3, lucide-react@^1.64.0 (+10 more)

### Community 4 - "useSettings"
Cohesion: 0.12
Nodes (49): CharReading, ChineseChars(), ChineseText(), HanVietLine(), PinyinFn, RadicalChips(), TONE_CLASS, useCharReadings() (+41 more)

### Community 5 - "HandsFreePage.tsx"
Cohesion: 0.12
Nodes (34): HandsFreePage, FlipCard(), defaultLanguage(), useDefaultLanguage(), readLastLanguage(), altVoice(), canSpeak(), effectiveRate() (+26 more)

### Community 6 - "practiceHref"
Cohesion: 0.20
Nodes (8): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Cách tiếp cận đã chọn, Mục đích, Thiết kế: game Hangman tiếng Anh ("Mèo leo thang"), Để người làm tự quyết, encodeItems(), practiceHref()

### Community 7 - "BossGamePage.tsx"
Cohesion: 0.08
Nodes (45): Thiết kế, COLORS, Confetti(), BOSS_X, LANES, newGame(), blob(), BOSS_COLORS (+37 more)

### Community 8 - "adventure.ts"
Cohesion: 0.08
Nodes (56): ask(), AskMode, at(), COLS, DIRS, distances(), faint(), Fight (+48 more)

### Community 9 - "kinds.ts"
Cohesion: 0.08
Nodes (25): diff(), Dirty, SyncItem, ADAPTERS, Card, cardPersonal(), deckAdapter, DEVICE_ONLY_APP (+17 more)

### Community 10 - "study/store.ts"
Cohesion: 0.08
Nodes (41): NEW_STUDY_STATE, LadderLevel, byRisk(), dailyReviewCapacity(), forgetRisk(), isComeback(), RAMP, rampFactor() (+33 more)

### Community 11 - "zhGames.ts"
Cohesion: 0.08
Nodes (49): ChainGamePage, ToneGamePage, CatEvent, catLine(), KIND, SASSY, toneRoast(), catReply() (+41 more)

### Community 12 - "resilience.test.ts"
Cohesion: 0.11
Nodes (28): CardType, CardCapabilities, buildQueue(), mixByRatio(), QueueItem, quickReview(), readyQueue(), reinsertOffset() (+20 more)

### Community 13 - "StatsPage.tsx"
Cohesion: 0.09
Nodes (43): ReviewLog, getCharProgress(), LevelInfo, levelInfo(), RANKS, totalXp(), XP_CORRECT, XP_WRONG (+35 more)

### Community 14 - "cards.ts"
Cohesion: 0.14
Nodes (20): buildSituationCards(), buildWordCard(), companionContent(), LinkableWord, linkKeywords(), SENTENCE_PERSONAL_FIELDS, situationDeckId(), SituationFile (+12 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "TopicDetailPage.tsx"
Cohesion: 0.16
Nodes (20): onWriteStepDone(), addExtraTime(), studyClock(), counted(), countedMs(), dailyGoal(), estimateSessionMinutes(), EXTRA_ROUND_SEC (+12 more)

### Community 17 - "SettingsPage.tsx"
Cohesion: 0.15
Nodes (22): newCardsForMinutes(), parseBoundedInt(), applyTheme(), getTheme(), media(), Theme, watchSystemTheme(), Fold() (+14 more)

### Community 18 - "SyncEngine"
Cohesion: 0.15
Nodes (6): onLocalChange(), SyncKind, lastTouched(), SyncEngine, device(), KindAdapter

### Community 19 - "validate.ts"
Cohesion: 0.11
Nodes (30): { ctx, zhRaw }, proposals, raws, batchStates(), cachedIds(), EnrichCacheFile, pendingIds(), fileExists() (+22 more)

### Community 20 - "normalize.ts"
Cohesion: 0.16
Nodes (27): readLines(), ROOT, buildCedict(), buildChinese(), buildCvdictCompact(), buildEnglish(), CsvRow, cvKey() (+19 more)

### Community 21 - "vitest"
Cohesion: 0.13
Nodes (23): AiWordInfo, prefillWord(), resolveEnglishBase(), run, swimming, tatoeba, findExistingWord(), loadTatoebaIndex() (+15 more)

### Community 22 - "devDependencies"
Cohesion: 0.12
Nodes (17): devDependencies, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, tsx@^4.23.15, @types/node@^26.6.6, @types/react@^19.3.0, @types/react-dom@^19.3.0, typescript@^7.0.2 (+9 more)

### Community 23 - "boss.ts"
Cohesion: 0.07
Nodes (41): WordCard, Ask, PlayOptions, answer(), ask(), BOSS_HP, COLUMN_GAP, confusable() (+33 more)

### Community 24 - "backup.ts"
Cohesion: 0.14
Nodes (26): useToast(), BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), chooseBackupDir(), DirHandle, filesToPrune() (+18 more)

### Community 25 - "answers.ts"
Cohesion: 0.29
Nodes (14): normalizeSpokenEnglish(), scoreSpeech(), alignmentScore(), alignTokens(), checkSentence(), checkWord(), CONTRACTIONS, isNearMiss() (+6 more)

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "spec.ts"
Cohesion: 0.09
Nodes (37): WordTarget, chooseDistractors(), DistractorCandidate, ExerciseKind, Current, buildSentenceSpec(), buildSpec(), buildWordSpec() (+29 more)

### Community 28 - "HomePage.tsx"
Cohesion: 0.20
Nodes (18): ProgressCard(), Mascot(), MascotName, urls, DayStamp(), RankSeal(), StreakFlame(), XpBar() (+10 more)

### Community 29 - "ui.tsx"
Cohesion: 0.07
Nodes (33): dexie-react-hooks, react-router, AddPage, AdventurePage, App(), BackupPage, BossGamePage, DataDecksPage (+25 more)

### Community 30 - "hangman.ts"
Cohesion: 0.11
Nodes (38): Review Focus, Task 1: Game logic, Task 2: Hangman page and route, Task 4: Final check, allRevealed(), comboMultiplier(), guessLetter(), guessWord() (+30 more)

### Community 31 - "AdventurePage.tsx"
Cohesion: 0.10
Nodes (38): Adventure, biome(), buy(), Save, sealsNeeded(), toSave(), useItem(), AdventureView (+30 more)

### Community 32 - "data-schema.ts"
Cohesion: 0.11
Nodes (18): zod@^4.6.7, zod, CollocationSchema, EN_LEVELS, Example, ExampleSchema, LanguageSchema, LEVEL_RANK (+10 more)

### Community 33 - "WordComposer.tsx"
Cohesion: 0.13
Nodes (35): Badge(), DeckSelect(), deckTitleOf(), ensureDefaultDeck(), readLast(), useDeckChoice(), clearComposerDraft(), loadComposerDraft() (+27 more)

### Community 34 - "chinese.ts"
Cohesion: 0.11
Nodes (30): check(), now, containsChineseWord(), countHanzi(), segmentChinese(), adjForms(), ADJS, containsEnglishWord() (+22 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "DictationPage.tsx"
Cohesion: 0.17
Nodes (21): lineSeed(), nextLineIndex(), saveLessonResult(), levelLabel(), DictationLessonPage(), Done(), Intro(), isTimed() (+13 more)

### Community 37 - "manage/store.ts"
Cohesion: 0.21
Nodes (20): db, defaultDeckTitle(), userSentenceDeck(), saveLinesToLibrary(), defaultDeckId(), kindOf(), MoveBar(), move() (+12 more)

### Community 38 - "ProgressBar"
Cohesion: 0.32
Nodes (9): ProgressBar(), knownBands(), pickPlacementQuestions(), PlacementWord, words, wordsInBands(), PLACEMENT_BANDS, PlacementQuiz() (+1 more)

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

### Community 46 - "allowScripts"
Cohesion: 0.14
Nodes (14): createSilenceDetector(), SilenceEvent, SilenceOptions, run(), captureErrorMessage(), CaptureMode, CaptureStatus, RecognitionAlternative (+6 more)

### Community 47 - "importer.ts"
Cohesion: 0.14
Nodes (30): LangMark(), deckTitle(), importSituations(), importWordDeck(), loadManifest(), Manifest, setDeckEnabled(), wordDeckId() (+22 more)

### Community 48 - "Language"
Cohesion: 0.22
Nodes (13): ComposerDraft, ExampleOption, gatherExamples(), norm(), ImageChoice, WordDraft, LookupResult, BaseProps (+5 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "chinese.ts"
Cohesion: 0.15
Nodes (19): applyTone(), MARK_TO_TONE, numericToMarks(), splitTone(), TONE_MARKS, toneVariants(), v(), FINAL_VI (+11 more)

### Community 51 - "Thiết kế: game đấu boss ("Mèo đấu Quái Quên")"
Cohesion: 0.25
Nodes (7): Chọn từ, Cấu trúc code, Luật chơi, Mục đích, Ranh giới, Thiết kế: game đấu boss ("Mèo đấu Quái Quên"), Tách Hành trình chữ Hán thành game riêng

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - "WritingPage.tsx"
Cohesion: 0.15
Nodes (17): Global Constraints, Luyện viết chữ Hán Implementation Plan, Review Focus, Task 1: `pickWritingRound`, Task 2: `WritingPage` + route + link, WritingPage, exampleFor(), hanCount() (+9 more)

### Community 54 - "SyncWelcome.tsx"
Cohesion: 0.19
Nodes (23): Brand(), Layout(), NAV, SideLink(), shouldNudgeBackup(), AutoBackupBanner(), BackupNudge(), Shell() (+15 more)

### Community 55 - "cx"
Cohesion: 0.12
Nodes (30): StoredImage(), ImageRef, ImagePicker(), KEY_HELP, PendingImage, updateWord(), Field(), Offer() (+22 more)

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 57 - "YouTubeTab.tsx"
Cohesion: 0.15
Nodes (27): RenameForm(), clearLessonProgress(), deleteVideoLesson(), setVideoPinned(), useVideoLessons(), buildVideoLesson(), cleanTitle(), fetchVideoTitle() (+19 more)

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 59 - "db/types.ts"
Cohesion: 0.12
Nodes (20): dexie, fake-indexeddb, VocaDB, Deck, Dialogue, DialogueLine, SentenceCard, Setting (+12 more)

### Community 63 - "cloud.ts"
Cohesion: 0.15
Nodes (16): errText(), initSync(), listeners, logout(), restore(), setStatus(), start(), status (+8 more)

### Community 64 - "ai.ts"
Cohesion: 0.19
Nodes (22): @anthropic-ai/sdk, AiError, AiSentenceInfo, aiSentenceInfo(), AiSpeakingFeedback, aiSpeakingFeedback(), aiTranscribeYouTube(), call() (+14 more)

### Community 65 - "comprehensible.ts"
Cohesion: 0.33
Nodes (9): coveredByKnown(), easiest(), isComprehensible(), known, unknownWords(), ensureCompanionSentence(), readable(), exampleForWord() (+1 more)

### Community 66 - "scripts/enrich.ts"
Cohesion: 0.09
Nodes (32): AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, collectBatches(), confirm(), EnBatch (+24 more)

### Community 67 - "vite.config.ts"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 68 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 69 - "Button"
Cohesion: 0.11
Nodes (35): lucide-react, ToastMessage, Button(), Card(), inputClass, useIsMobile(), Variant, VARIANTS (+27 more)

### Community 70 - "lessons-data.test.ts"
Cohesion: 0.14
Nodes (15): all, DATA, EN_ORDER, enCoverage(), enLowest, enWords, files, knownZh() (+7 more)

### Community 71 - "dictation/store.ts"
Cohesion: 0.13
Nodes (25): LineGrade, ProgressMap, cache, capVideos(), createdAt(), DictationState, EMPTY, findLesson() (+17 more)

### Community 72 - "SpeechNotice.tsx"
Cohesion: 0.60
Nodes (5): HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice()

### Community 73 - "fsrs.ts"
Cohesion: 0.18
Nodes (13): learn(), FIRST_REVIEW_MAX_DAYS, isShortTerm(), LEARNING_STEPS, RELEARNING_STEPS, reviewCard(), scheduler(), schedulers (+5 more)

### Community 74 - "WritingPage.tsx"
Cohesion: 0.36
Nodes (8): hanzi-writer, charDataLoader(), loadWriter(), strokeColors(), StrokeOrder(), WriterCtor, WritingQuiz(), WritingResult

### Community 75 - "SpeechPractice.tsx"
Cohesion: 0.17
Nodes (20): applyHintCap(), bestOfAlternatives(), CharPinyin, chineseNumber(), EN_ONES, EN_TENS, englishNumberWords(), NO_APOSTROPHE (+12 more)

### Community 76 - "grade.ts"
Cohesion: 0.21
Nodes (17): attemptScore(), blankReading(), canonicalEnglish(), englishParts(), gradeChinese(), GradedToken, gradeEnglish(), gradeLine() (+9 more)

### Community 77 - "transcript.ts"
Cohesion: 0.20
Nodes (19): autoBlank(), buildManualLesson(), cleanCaption(), clockParts(), clockText(), Cue, cuesToSentences(), dedupe() (+11 more)

### Community 79 - "legacyRoutes.ts"
Cohesion: 0.33
Nodes (5): HASHES, KEYS, legacyUrl(), PATHS, VALUES

### Community 80 - "react"
Cohesion: 0.21
Nodes (7): react, alertText(), EmailLoginForm(), SyncInteractionDialog(), TITLES, PHASE_LABEL, SyncPanel()

### Community 81 - "dictation/types.ts"
Cohesion: 0.08
Nodes (18): ALL_LEVELS, DICTATION_LEVELS, DictationFile, DictationLesson, DictationLessonSchema, DictationLine, DictationLineSchema, KIND_LABEL (+10 more)

### Community 82 - "TopicDetailPage.tsx"
Cohesion: 0.12
Nodes (32): ts-fsrs@^6.0.0, ts-fsrs, vitest, promote(), isNewWord(), isStudyable(), promoteCard(), foundationFits() (+24 more)

### Community 83 - "add/store.ts"
Cohesion: 0.14
Nodes (22): Highlighted(), Register, SentenceKeyword, enrichWordWithAi(), addInboxSentence(), approveSentence(), ensureDeck(), findExistingWordOrLemma() (+14 more)

### Community 84 - "DictationPage.tsx"
Cohesion: 0.12
Nodes (32): isPerfect(), clozeParts(), dayNumber(), defaultLevel(), estimateSeconds(), formatDuration(), Gap, gapCandidates() (+24 more)

### Community 85 - "package.json"
Cohesion: 0.17
Nodes (11): allowScripts, esbuild@0.28.2, tesseract.js, csv-parse@^7.0.3, @types/unbzip2-stream@^1.4.3, name, private, type (+3 more)

### Community 86 - "pinyin.ts"
Cohesion: 0.28
Nodes (11): pinyin-pro@^3.29.5, pinyin-pro, erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin(), syllablesInSentence() (+3 more)

### Community 87 - "LearnPage.tsx"
Cohesion: 0.09
Nodes (32): Task 3: Entry points, LearnPage, TopicsPage, EmptyState(), isCompanionDeck(), Kbd(), Outcome, leechCards() (+24 more)

### Community 88 - "Thiết kế: "Mèo phiêu lưu ký""
Cohesion: 0.29
Nodes (6): Câu hỏi theo ngôn ngữ, Cấu trúc code, Luật chơi, Mục đích, Ranh giới, Thiết kế: "Mèo phiêu lưu ký"

### Community 90 - "LibraryPage.tsx"
Cohesion: 0.19
Nodes (18): SITUATION_TITLES, DeckScope, deckScope(), DeckFilter(), SelectMark(), SelectToggle(), CardLink(), LibraryPage() (+10 more)

### Community 93 - "update.test.ts"
Cohesion: 0.15
Nodes (13): ManifestDeck, A, apple(), B, importWith(), meta, P, pear() (+5 more)

## Knowledge Gaps
- **1 isolated node(s):** `./tsconfig.app.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 585 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Language` connect `Language` to `useSettings`, `backup.ts`, `SessionPage.tsx`, `useSettings`, `HandsFreePage.tsx`, `cards.ts`, `validate.ts`, `vitest`, `answers.ts`, `spec.ts`, `hangman.ts`, `data-schema.ts`, `WordComposer.tsx`, `chinese.ts`, `manage/store.ts`, `allowScripts`, `importer.ts`, `YouTubeTab.tsx`, `db/types.ts`, `ai.ts`, `comprehensible.ts`, `scripts/enrich.ts`, `Button`, `dictation/store.ts`, `SpeechNotice.tsx`, `SpeechPractice.tsx`, `grade.ts`, `transcript.ts`, `dictation/types.ts`, `TopicDetailPage.tsx`, `add/store.ts`, `DictationPage.tsx`, `LearnPage.tsx`, `LibraryPage.tsx`, `update.test.ts`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `useSettings` be split into smaller, more focused modules?**
  _Cohesion score 0.1225071225071225 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `TopicDetailPage.tsx` to `useSettings`, `backup.ts`, `SessionPage.tsx`, `HandsFreePage.tsx`, `adventure.ts`, `study/store.ts`, `zhGames.ts`, `resilience.test.ts`, `StatsPage.tsx`, `cards.ts`, `TopicDetailPage.tsx`, `SettingsPage.tsx`, `vitest`, `devDependencies`, `boss.ts`, `backup.ts`, `answers.ts`, `spec.ts`, `hangman.ts`, `WordComposer.tsx`, `chinese.ts`, `manage/store.ts`, `ProgressBar`, `useStudyReminder.ts`, `ActiveClock`, `allowScripts`, `chinese.ts`, `WritingPage.tsx`, `cx`, `YouTubeTab.tsx`, `db/types.ts`, `ai.ts`, `comprehensible.ts`, `Button`, `lessons-data.test.ts`, `dictation/store.ts`, `fsrs.ts`, `SpeechPractice.tsx`, `grade.ts`, `transcript.ts`, `legacyRoutes.ts`, `add/store.ts`, `DictationPage.tsx`, `package.json`, `pinyin.ts`, `LearnPage.tsx`, `LibraryPage.tsx`, `update.test.ts`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Should `SessionPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06656426011264721 - nodes in this community are weakly interconnected._
- **Why does `cx()` connect `useSettings` to `useSettings`, `SessionPage.tsx`, `HandsFreePage.tsx`, `BossGamePage.tsx`, `zhGames.ts`, `StatsPage.tsx`, `SettingsPage.tsx`, `backup.ts`, `HomePage.tsx`, `ui.tsx`, `hangman.ts`, `AdventurePage.tsx`, `WordComposer.tsx`, `DictationPage.tsx`, `manage/store.ts`, `ProgressBar`, `useStudyReminder.ts`, `importer.ts`, `WritingPage.tsx`, `SyncWelcome.tsx`, `cx`, `YouTubeTab.tsx`, `Button`, `SpeechNotice.tsx`, `WritingPage.tsx`, `SpeechPractice.tsx`, `react`, `TopicDetailPage.tsx`, `DictationPage.tsx`, `LearnPage.tsx`, `LibraryPage.tsx`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
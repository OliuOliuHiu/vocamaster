# Graph Report - vocamaster  (2026-12-16)

## Corpus Check
- 730 files · ~4,895,638 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 2102 nodes · 7173 edges · 86 communities (80 shown, 6 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 74 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `79faf636`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- WordComposer.tsx
- react-router
- check
- dependencies
- update.test.ts
- SettingsPage.tsx
- SyncEngine
- cx
- journey.ts
- JourneyPage.tsx
- getDailyCounts
- backup.ts
- useSpeechCapture.ts
- StatsPage.tsx
- data-schema.ts
- tools
- vitest
- useProgress.ts
- kinds.ts
- validate.ts
- normalize.ts
- dictionary.ts
- devDependencies
- cloud.ts
- ai.ts
- ladder.ts
- compilerOptions
- spec.ts
- cx
- Button
- hangman.ts
- LibraryPage.tsx
- useStudyReminder.ts
- ImagePicker.tsx
- english.ts
- compilerOptions
- themes.ts
- InboxPanel.tsx
- DataDecksPage.tsx
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- Review Focus
- add/store.ts
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- LookupProvider.tsx
- comprehensible.ts
- DictationPage.tsx
- extras
- chinese.ts
- SpeechPractice.tsx
- reminder-sw.js
- BackupPage.tsx
- DictationLessonPage.tsx
- ui.tsx
- Rà soát câu ví dụ (cập nhật 2026-11-15)
- YouTubeTab.tsx
- vercel.json
- db/types.ts
- tsconfig.json
- CLAUDE.md
- dev-entrypoint.sh
- SessionPage.tsx
- resilience.test.ts
- journey.test.ts
- fsrs.ts
- vite.config.ts
- tsconfig.test.json
- Importers.tsx
- english.ts
- dictation/store.ts
- legacyRoutes.ts
- LearnPage.tsx
- allowScripts
- HandsFreePage.tsx
- useSelection
- transcript.ts
- 2026-12-06-hanzi-writing-design.md
- SpeechNotice.tsx
- queue.ts
- dictation/types.ts
- stopSpeaking
- Thiết kế: game Hangman tiếng Anh ("Mèo leo thang")
- videoPlayer.ts
- SyncStep

## God Nodes (most connected - your core abstractions)
1. `cx()` - 174 edges
2. `Button()` - 113 edges
3. `Card()` - 86 edges
4. `useSettings()` - 80 edges
5. `Language` - 76 edges
6. `vitest` - 66 edges
7. `react` - 65 edges
8. `SessionPage()` - 58 edges
9. `lucide-react` - 54 edges
10. `db` - 54 edges

## Surprising Connections (you probably didn't know these)
- `Task 2: `WritingPage` + route + link` --references--> `WritingPage()`  [INFERRED]
  docs/superpowers/plans/2026-12-06-hanzi-writing.md → src/pages/WritingPage.tsx
- `Cách tiếp cận đã chọn` --references--> `practiceHref()`  [INFERRED]
  docs/superpowers/specs/2026-11-30-hangman-design.md → src/features/study/items.ts
- `Task 1: Game logic` --references--> `WordCard`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/db/types.ts
- `Review Focus` --references--> `useKeys()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/hooks/useKeys.ts
- `Thiết kế` --references--> `useKeys()`  [INFERRED]
  docs/superpowers/specs/2026-11-30-hangman-design.md → src/hooks/useKeys.ts

## Import Cycles
- 2-file cycle: `src/components/Mascot.tsx -> src/components/ui.tsx -> src/components/Mascot.tsx`

## Communities (86 total, 6 thin omitted)

### Community 0 - "WordComposer.tsx"
Cohesion: 0.18
Nodes (17): clearComposerDraft(), ComposerDraft, loadComposerDraft(), saveComposerDraft(), ExampleOption, ImageChoice, SuggestableField, SuggestSource (+9 more)

### Community 1 - "react-router"
Cohesion: 0.13
Nodes (30): Brand(), Layout(), NAV, SideLink(), AutoBackupBanner(), BackupNudge(), subscribe(), useOnline() (+22 more)

### Community 2 - "check"
Cohesion: 0.42
Nodes (8): erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin(), syllablesInSentence(), buildCandidates(), normalizePinyin()

### Community 3 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, @anthropic-ai/sdk@^1.3.0, dexie@^4.4.7, dexie-cloud-addon@^4.4.16, dexie-react-hooks@^4.4.0, emojilib@^4.0.3, hanzi-writer@^3.7.3, lucide-react@^1.64.0 (+11 more)

### Community 4 - "update.test.ts"
Cohesion: 0.12
Nodes (14): buildWordCard(), SituationFileSchema, Fetcher, fakeFetcher(), publicData(), A, apple(), B (+6 more)

### Community 5 - "SettingsPage.tsx"
Cohesion: 0.10
Nodes (40): SettingsPage, newCardsForMinutes(), altVoice(), canSpeak(), effectiveRate(), isRoboticVoice(), listVoices(), loadVoices() (+32 more)

### Community 6 - "SyncEngine"
Cohesion: 0.15
Nodes (6): onLocalChange(), SyncKind, lastTouched(), SyncEngine, device(), KindAdapter

### Community 7 - "cx"
Cohesion: 0.18
Nodes (18): ProgressCard(), DayStamp(), RankSeal(), StreakFlame(), XpBar(), Ring(), DeckScope, deckScope() (+10 more)

### Community 8 - "journey.ts"
Cohesion: 0.15
Nodes (26): catReply(), chainQuestion(), chainStart(), continuations(), CONTRAST, first(), FIRST_REGION, firstChar (+18 more)

### Community 9 - "JourneyPage.tsx"
Cohesion: 0.12
Nodes (24): COLORS, Confetti(), bossHp(), choiceCount(), isScored(), lastChar, PLAYER_HP, previewWords() (+16 more)

### Community 10 - "getDailyCounts"
Cohesion: 0.09
Nodes (40): LadderLevel, byRisk(), dailyReviewCapacity(), forgetRisk(), isComeback(), RAMP, rampFactor(), rampLimit() (+32 more)

### Community 11 - "backup.ts"
Cohesion: 0.15
Nodes (17): BACKUP_FORMAT, BACKUP_VERSION, BackupFile, dataUrlToBlob(), DATE_KEYS, importBackup(), LOCAL_ONLY_SETTINGS, reviveDates() (+9 more)

### Community 12 - "useSpeechCapture.ts"
Cohesion: 0.14
Nodes (14): createSilenceDetector(), SilenceEvent, SilenceOptions, run(), captureErrorMessage(), CaptureMode, CaptureStatus, RecognitionAlternative (+6 more)

### Community 13 - "StatsPage.tsx"
Cohesion: 0.18
Nodes (25): ReviewLog, getCharProgress(), addDays(), dayKey(), forecast(), HeatCell, heatmap(), isKnownWord() (+17 more)

### Community 14 - "data-schema.ts"
Cohesion: 0.06
Nodes (42): zod, AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, confirm(), EnBatch (+34 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "vitest"
Cohesion: 0.18
Nodes (17): DailyCounts, counted(), DailyGoal, estimateSessionMinutes(), EXTRA_ROUND_SEC, forgetRate(), Log, median() (+9 more)

### Community 17 - "useProgress.ts"
Cohesion: 0.22
Nodes (13): LevelInfo, levelInfo(), RANKS, totalXp(), XP_CORRECT, XP_WRONG, xpForLevel(), XpLog (+5 more)

### Community 18 - "kinds.ts"
Cohesion: 0.09
Nodes (26): diff(), Dirty, ADAPTERS, Card, cardAdapter(), table(), cardPersonal(), deckAdapter (+18 more)

### Community 19 - "validate.ts"
Cohesion: 0.09
Nodes (40): { ctx, zhRaw }, proposals, raws, batchStates(), cachedIds(), collectBatches(), main(), pendingIds() (+32 more)

### Community 20 - "normalize.ts"
Cohesion: 0.20
Nodes (25): log(), readLines(), buildCedict(), buildChinese(), buildCvdictCompact(), buildEnglish(), CsvRow, cvKey() (+17 more)

### Community 21 - "dictionary.ts"
Cohesion: 0.12
Nodes (29): vitest, aiPatch(), AiWordInfo, emptyDraft(), prefillWord(), resolveEnglishBase(), run, swimming (+21 more)

### Community 22 - "devDependencies"
Cohesion: 0.10
Nodes (25): devDependencies, csv-parse@^7.0.3, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, tsx@^4.23.15, @types/node@^26.6.6, @types/react@^19.3.0, @types/react-dom@^19.3.0 (+17 more)

### Community 23 - "cloud.ts"
Cohesion: 0.11
Nodes (22): loadManifest(), errText(), initSync(), listeners, logout(), restore(), setStatus(), start() (+14 more)

### Community 24 - "ai.ts"
Cohesion: 0.16
Nodes (25): @anthropic-ai/sdk, AI_PROVIDERS, AiError, AiProvider, AiSentenceInfo, aiSentenceInfo(), AiSpeakingFeedback, aiSpeakingFeedback() (+17 more)

### Community 25 - "ladder.ts"
Cohesion: 0.10
Nodes (24): CardType, ExerciseResult, AnswerSignal, applyLadder(), CardCapabilities, EXERCISE_LABEL, ExerciseKind, FAST_MS (+16 more)

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "spec.ts"
Cohesion: 0.05
Nodes (51): Global Constraints, Luyện viết chữ Hán Implementation Plan, Review Focus, Task 1: `pickWritingRound`, Task 2: `WritingPage` + route + link, exampleFor(), hanCount(), pickWritingRound() (+43 more)

### Community 28 - "cx"
Cohesion: 0.09
Nodes (59): hanzi-writer, CharReading, ChineseChars(), ChineseText(), HanVietLine(), loadPinyin(), PinyinFn, RadicalChips() (+51 more)

### Community 29 - "Button"
Cohesion: 0.06
Nodes (66): react-router, ApiKeysPage, App(), DataDecksPage, DictationLessonPage, DictationPage, FreeSpeakingPage, GuidePage (+58 more)

### Community 30 - "hangman.ts"
Cohesion: 0.09
Nodes (51): Task 1: Game logic, Task 2: Hangman page and route, Thiết kế, MatchGamePage, WritingPage, allRevealed(), comboMultiplier(), guessLetter() (+43 more)

### Community 31 - "LibraryPage.tsx"
Cohesion: 0.12
Nodes (28): dexie-react-hooks, db, DeckFilter(), kindOf(), MoveBar(), SelectMark(), SelectToggle(), Table (+20 more)

### Community 32 - "useStudyReminder.ts"
Cohesion: 0.28
Nodes (14): buildIcs(), isReminderDue(), localDayKey(), pad(), parseTime(), ReminderSettings(), toggle(), checkNow() (+6 more)

### Community 33 - "ImagePicker.tsx"
Cohesion: 0.13
Nodes (24): StoredImage(), ImageRef, ImagePicker(), KEY_HELP, PendingImage, EmojiData, loadEmojiData(), STOP (+16 more)

### Community 34 - "english.ts"
Cohesion: 0.11
Nodes (31): check(), gatherExamples(), norm(), now, applyTone(), containsChineseWord(), countHanzi(), MARK_TO_TONE (+23 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "themes.ts"
Cohesion: 0.24
Nodes (10): THEME_OVERRIDES, ThemeStats, LABEL_THEME, byId, data, FILES, Theme, THEME_IDS (+2 more)

### Community 37 - "InboxPanel.tsx"
Cohesion: 0.29
Nodes (11): zhFont(), deleteSentence(), SuggestBadge(), InboxPanel(), InboxSentence(), InboxWord(), KeywordPreview, KeywordPreviews() (+3 more)

### Community 38 - "DataDecksPage.tsx"
Cohesion: 0.10
Nodes (45): LangMark(), ProgressBar(), buildSituationCards(), linkKeywords(), situationDeckId(), deckTitle(), importSituations(), importWordDeck() (+37 more)

### Community 39 - "VocaMaster"
Cohesion: 0.14
Nodes (13): 10. Cấu trúc thư mục, 11. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Đồng bộ giữa các thiết bị (không bắt buộc), 6. Bắt câu (+5 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "Review Focus"
Cohesion: 0.25
Nodes (7): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Review Focus, Task 3: Entry points, Task 4: Final check, Outcome, ModeGroup()

### Community 42 - "add/store.ts"
Cohesion: 0.18
Nodes (18): Highlighted(), Register, addInboxSentence(), approveSentence(), ensureDeck(), knownWordsIn(), refreshCount(), saveUserWord() (+10 more)

### Community 43 - "ActiveClock"
Cohesion: 0.26
Nodes (4): ActiveClock, ACTIVITY, IDLE_GAP_MS, clockAt()

### Community 44 - "Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)"
Cohesion: 0.18
Nodes (10): EN A2 (20/1411), EN B1 (20/2445), EN B2 (20/2778), EN C1 (20/1064), Mẫu kiểm tra thủ công (20 mục/cấp, seed 42), ZH HSK1 (20/508), ZH HSK2 (20/752), ZH HSK3 (20/955) (+2 more)

### Community 45 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, data:enrich, data:fetch, data:normalize, data:validate, dev, preview (+3 more)

### Community 46 - "LookupProvider.tsx"
Cohesion: 0.13
Nodes (24): fake-indexeddb, defaultDeckTitle(), DeckSelect(), deckTitleOf(), ensureDefaultDeck(), readLast(), useDeckChoice(), userWordDeck() (+16 more)

### Community 47 - "comprehensible.ts"
Cohesion: 0.25
Nodes (11): companionContent(), refreshCompanions(), coveredByKnown(), easiest(), isComprehensible(), known, unknownWords(), ensureCompanionSentence() (+3 more)

### Community 48 - "DictationPage.tsx"
Cohesion: 0.11
Nodes (31): clozeParts(), dayNumber(), defaultLevel(), estimateSeconds(), formatDuration(), Gap, gapCandidates(), hintText() (+23 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "chinese.ts"
Cohesion: 0.20
Nodes (12): FINAL_VI, FINALS, INITIAL_VI, INITIALS, MARK, PALATAL, placeTone(), RETROFLEX (+4 more)

### Community 51 - "SpeechPractice.tsx"
Cohesion: 0.06
Nodes (67): pinyin-pro@^3.29.5, pinyin-pro, attemptScore(), blankReading(), canonicalEnglish(), englishParts(), gradeChinese(), gradeEnglish() (+59 more)

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - "BackupPage.tsx"
Cohesion: 0.12
Nodes (29): BackupPage, ToastMessage, useToast(), BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), chooseBackupDir() (+21 more)

### Community 54 - "DictationLessonPage.tsx"
Cohesion: 0.08
Nodes (37): GradedToken, MODE_NOTE, TypedToken, gapsReading(), lineSeed(), RenameForm(), save(), findLesson() (+29 more)

### Community 55 - "ui.tsx"
Cohesion: 0.15
Nodes (16): lucide-react, react, inputClass, selectClass, useIsMobile(), Variant, VARIANTS, SentenceEditor() (+8 more)

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 57 - "YouTubeTab.tsx"
Cohesion: 0.14
Nodes (29): buildVideoLesson(), cleanTitle(), fetchVideoTitle(), formatClock(), guessDuration(), MAX_TITLE, normalizeLevel(), parseClock() (+21 more)

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 59 - "db/types.ts"
Cohesion: 0.09
Nodes (29): dexie, LinkableWord, NEW_STUDY_STATE, SENTENCE_PERSONAL_FIELDS, SITUATION_TITLES, SituationFile, SituationSentenceSchema, USER_FIELDS (+21 more)

### Community 63 - "SessionPage.tsx"
Cohesion: 0.08
Nodes (48): CharProgress, CharState, hanChars(), HandwritingMode, handwritingOn(), mark(), markTraced(), markWritten() (+40 more)

### Community 64 - "resilience.test.ts"
Cohesion: 0.15
Nodes (18): learn(), food, isNewWord(), loadStudyCard(), recordAnswer(), FOUNDATION_IDS, foundationFits(), interleaveFoundation() (+10 more)

### Community 65 - "journey.test.ts"
Cohesion: 0.29
Nodes (10): bossStars(), frontier(), isUnlocked(), levelPool(), Question, stageKey(), stagesOf(), stageStars() (+2 more)

### Community 66 - "fsrs.ts"
Cohesion: 0.20
Nodes (10): ts-fsrs@^6.0.0, ts-fsrs, isShortTerm(), reviewCard(), scheduler(), schedulers, cancelAuto(), onRate() (+2 more)

### Community 67 - "vite.config.ts"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 68 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 69 - "Importers.tsx"
Cohesion: 0.13
Nodes (26): AddPage, ShareReceiverPage, SentenceSource, findExistingWordOrLemma(), addCaptured(), CaptureGuide(), BulkWords(), Candidate (+18 more)

### Community 70 - "english.ts"
Cohesion: 0.31
Nodes (10): adjForms(), ADJS, englishWordForms(), MODALS, nounForms(), PLURALS, sForm(), shouldDouble() (+2 more)

### Community 71 - "dictation/store.ts"
Cohesion: 0.15
Nodes (23): LineGrade, LessonResult, cache, capVideos(), clearLessonProgress(), createdAt(), deleteVideoLesson(), EMPTY (+15 more)

### Community 72 - "legacyRoutes.ts"
Cohesion: 0.33
Nodes (5): HASHES, KEYS, legacyUrl(), PATHS, VALUES

### Community 73 - "LearnPage.tsx"
Cohesion: 0.13
Nodes (22): Mascot(), MascotName, urls, loadLevel(), loadProgress(), readJson(), Kbd(), SessionDone() (+14 more)

### Community 74 - "allowScripts"
Cohesion: 0.67
Nodes (3): allowScripts, esbuild@0.28.2, tesseract.js

### Community 75 - "HandsFreePage.tsx"
Cohesion: 0.20
Nodes (14): HandsFreePage, FlipCard(), hasVoice(), sleep(), HandsFreePage(), run(), stop(), Item (+6 more)

### Community 77 - "transcript.ts"
Cohesion: 0.15
Nodes (23): autoBlank(), buildManualLesson(), cleanCaption(), clockParts(), clockText(), Cue, cuesToSentences(), join() (+15 more)

### Community 79 - "SpeechNotice.tsx"
Cohesion: 0.60
Nodes (5): HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice()

### Community 80 - "queue.ts"
Cohesion: 0.57
Nodes (4): buildQueue(), mixByRatio(), reinsertOffset(), spread()

### Community 81 - "dictation/types.ts"
Cohesion: 0.18
Nodes (10): ALL_LEVELS, DICTATION_LEVELS, DictationFile, DictationLessonSchema, DictationLine, DictationLineSchema, KIND_LABEL, KIND_SHORT (+2 more)

### Community 82 - "stopSpeaking"
Cohesion: 0.67
Nodes (6): useLinePlayer(), play(), playAll(), rate(), sayLine(), stop()

### Community 83 - "Thiết kế: game Hangman tiếng Anh ("Mèo leo thang")"
Cohesion: 0.40
Nodes (4): Cách tiếp cận đã chọn, Mục đích, Thiết kế: game Hangman tiếng Anh ("Mèo leo thang"), Để người làm tự quyết

### Community 84 - "videoPlayer.ts"
Cohesion: 0.15
Nodes (7): ERRORS, LinePlayer, loadApi(), useVideoPlayer(), Window, YTNamespace, YTPlayer

## Knowledge Gaps
- **1 isolated node(s):** `./tsconfig.app.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 554 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cx()` connect `cx` to `WordComposer.tsx`, `react-router`, `SettingsPage.tsx`, `cx`, `JourneyPage.tsx`, `StatsPage.tsx`, `ladder.ts`, `Button`, `hangman.ts`, `LibraryPage.tsx`, `useStudyReminder.ts`, `ImagePicker.tsx`, `InboxPanel.tsx`, `DataDecksPage.tsx`, `LookupProvider.tsx`, `DictationPage.tsx`, `SpeechPractice.tsx`, `BackupPage.tsx`, `DictationLessonPage.tsx`, `ui.tsx`, `YouTubeTab.tsx`, `SessionPage.tsx`, `journey.test.ts`, `Importers.tsx`, `LearnPage.tsx`, `HandsFreePage.tsx`, `SpeechNotice.tsx`, `SyncStep`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `react-router` be split into smaller, more focused modules?**
  _Cohesion score 0.12802275960170698 - nodes in this community are weakly interconnected._
- **Why does `Language` connect `DataDecksPage.tsx` to `WordComposer.tsx`, `SettingsPage.tsx`, `getDailyCounts`, `backup.ts`, `useSpeechCapture.ts`, `data-schema.ts`, `validate.ts`, `dictionary.ts`, `cloud.ts`, `ai.ts`, `spec.ts`, `cx`, `Button`, `hangman.ts`, `LibraryPage.tsx`, `english.ts`, `themes.ts`, `InboxPanel.tsx`, `add/store.ts`, `LookupProvider.tsx`, `comprehensible.ts`, `DictationPage.tsx`, `SpeechPractice.tsx`, `YouTubeTab.tsx`, `db/types.ts`, `SessionPage.tsx`, `resilience.test.ts`, `Importers.tsx`, `dictation/store.ts`, `HandsFreePage.tsx`, `transcript.ts`, `SpeechNotice.tsx`, `dictation/types.ts`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Why does `react` connect `ui.tsx` to `WordComposer.tsx`, `react-router`, `dependencies`, `SettingsPage.tsx`, `JourneyPage.tsx`, `useSpeechCapture.ts`, `StatsPage.tsx`, `useProgress.ts`, `devDependencies`, `cloud.ts`, `spec.ts`, `cx`, `Button`, `hangman.ts`, `LibraryPage.tsx`, `useStudyReminder.ts`, `ImagePicker.tsx`, `InboxPanel.tsx`, `DataDecksPage.tsx`, `ActiveClock`, `LookupProvider.tsx`, `DictationPage.tsx`, `SpeechPractice.tsx`, `BackupPage.tsx`, `DictationLessonPage.tsx`, `YouTubeTab.tsx`, `SessionPage.tsx`, `Importers.tsx`, `LearnPage.tsx`, `HandsFreePage.tsx`, `SpeechNotice.tsx`, `videoPlayer.ts`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._
- **Should `update.test.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12418300653594772 - nodes in this community are weakly interconnected._
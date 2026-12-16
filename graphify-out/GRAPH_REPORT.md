# Graph Report - vocamaster  (2026-12-16)

## Corpus Check
- 730 files · ~4,895,593 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 2101 nodes · 7170 edges · 86 communities (80 shown, 6 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 74 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `968bc42d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- WordComposer.tsx
- react-router
- check
- dependencies
- importer.ts
- speech.ts
- SyncEngine
- cx
- JourneyPage.tsx
- PageHeader
- getDailyCounts
- DictationPage.tsx
- useSpeechCapture.ts
- StatsPage.tsx
- scripts/enrich.ts
- tools
- vitest
- SpeechPractice.tsx
- kinds.ts
- validate.ts
- normalize.ts
- dictionary.ts
- devDependencies
- main.tsx
- cx
- ladder.ts
- compilerOptions
- spec.ts
- cx
- App.tsx
- hangman.ts
- LibraryPage.tsx
- data-schema.ts
- ai.ts
- english.ts
- compilerOptions
- prefill.ts
- InboxPanel.tsx
- DataDecksPage.tsx
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- practiceHref
- add/store.ts
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- LookupProvider.tsx
- study/store.ts
- lesson.ts
- extras
- chinese.ts
- grade.ts
- reminder-sw.js
- react
- DictationLessonPage.tsx
- WordEditor.tsx
- Rà soát câu ví dụ (cập nhật 2026-11-15)
- YouTubeTab.tsx
- vercel.json
- db/types.ts
- tsconfig.json
- CLAUDE.md
- dev-entrypoint.sh
- SessionPage.tsx
- TopicDetailPage.tsx
- SettingsPage.tsx
- charProgress.ts
- vite.config.ts
- tsconfig.test.json
- Importers.tsx
- lessons-data.test.ts
- dictation/store.ts
- HanziWriterViews.tsx
- LearnPage.tsx
- package.json
- HandsFreePage.tsx
- keywords.ts
- transcript.ts
- 2026-12-06-hanzi-writing-design.md
- plan.ts
- queue.ts
- dictation/types.ts
- stopSpeaking
- Luyện viết chữ Hán Implementation Plan
- YTPlayer
- foundation.ts

## God Nodes (most connected - your core abstractions)
1. `cx()` - 174 edges
2. `Button()` - 113 edges
3. `Card()` - 86 edges
4. `useSettings()` - 80 edges
5. `Language` - 76 edges
6. `vitest` - 66 edges
7. `react` - 65 edges
8. `SessionPage()` - 58 edges
9. `db` - 54 edges
10. `lucide-react` - 54 edges

## Surprising Connections (you probably didn't know these)
- `Task 1: `pickWritingRound`` --references--> `pickWritingRound()`  [INFERRED]
  docs/superpowers/plans/2026-12-06-hanzi-writing.md → src/features/games/writing.ts
- `Task 2: `WritingPage` + route + link` --references--> `WritingPage()`  [INFERRED]
  docs/superpowers/plans/2026-12-06-hanzi-writing.md → src/pages/WritingPage.tsx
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
Cohesion: 0.27
Nodes (10): clearComposerDraft(), ComposerDraft, loadComposerDraft(), saveComposerDraft(), ExampleOption, ImageChoice, WordDraft, SOURCE_LABEL (+2 more)

### Community 1 - "react-router"
Cohesion: 0.13
Nodes (32): Brand(), Layout(), NAV, SideLink(), Button(), AutoBackupBanner(), useStudyReminder(), useProgress() (+24 more)

### Community 2 - "check"
Cohesion: 0.42
Nodes (8): erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin(), syllablesInSentence(), buildCandidates(), normalizePinyin()

### Community 3 - "dependencies"
Cohesion: 0.12
Nodes (16): dependencies, dexie@^4.4.7, dexie-cloud-addon@^4.4.16, dexie-react-hooks@^4.4.0, hanzi-writer@^3.7.3, lucide-react@^1.64.0, pinyin-pro@^3.29.5, react@^19.3.1 (+8 more)

### Community 4 - "importer.ts"
Cohesion: 0.09
Nodes (33): fake-indexeddb, pinyin-pro, buildSituationCards(), buildWordCard(), companionContent(), LinkableWord, linkKeywords(), SENTENCE_PERSONAL_FIELDS (+25 more)

### Community 5 - "speech.ts"
Cohesion: 0.27
Nodes (17): altVoice(), canSpeak(), effectiveRate(), isRoboticVoice(), listVoices(), loadVoices(), matchesLanguage(), norm() (+9 more)

### Community 6 - "SyncEngine"
Cohesion: 0.08
Nodes (22): SyncKind, errText(), initSync(), listeners, logout(), restore(), setStatus(), start() (+14 more)

### Community 7 - "cx"
Cohesion: 0.16
Nodes (23): ProgressCard(), Mascot(), MascotName, urls, DayStamp(), RankSeal(), StreakFlame(), XpBar() (+15 more)

### Community 8 - "JourneyPage.tsx"
Cohesion: 0.08
Nodes (65): bossHp(), bossStars(), catReply(), chainQuestion(), chainStart(), choiceCount(), continuations(), CONTRAST (+57 more)

### Community 9 - "PageHeader"
Cohesion: 0.14
Nodes (24): Task 2: Hangman page and route, Thiết kế, EmptyState(), PageHeader(), exampleFor(), hanCount(), pickWritingRound(), ROUND_SIZE (+16 more)

### Community 10 - "getDailyCounts"
Cohesion: 0.12
Nodes (23): byRisk(), dailyReviewCapacity(), forgetRisk(), isComeback(), RAMP, rampFactor(), rampLimit(), now (+15 more)

### Community 11 - "DictationPage.tsx"
Cohesion: 0.14
Nodes (22): estimateSeconds(), formatDuration(), levelSuggestion(), isSnoozed(), loadLessons(), snoozeSuggestion(), usableProgress(), useDictationState() (+14 more)

### Community 12 - "useSpeechCapture.ts"
Cohesion: 0.14
Nodes (14): createSilenceDetector(), SilenceEvent, SilenceOptions, run(), captureErrorMessage(), CaptureMode, CaptureStatus, RecognitionAlternative (+6 more)

### Community 13 - "StatsPage.tsx"
Cohesion: 0.11
Nodes (38): vitest, getCharProgress(), LevelInfo, levelInfo(), RANKS, totalXp(), XP_CORRECT, XP_WRONG (+30 more)

### Community 14 - "scripts/enrich.ts"
Cohesion: 0.11
Nodes (25): AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, collectBatches(), confirm(), EnBatch (+17 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "vitest"
Cohesion: 0.13
Nodes (22): isShortTerm(), cancelAuto(), onRate(), DailyCounts, counted(), countedMs(), DailyGoal, estimateSessionMinutes() (+14 more)

### Community 17 - "SpeechPractice.tsx"
Cohesion: 0.17
Nodes (22): applyHintCap(), bestOfAlternatives(), CharPinyin, chineseNumber(), EN_ONES, EN_TENS, englishNumberWords(), NO_APOSTROPHE (+14 more)

### Community 18 - "kinds.ts"
Cohesion: 0.07
Nodes (33): captureMiddleware, ChangeListener, listeners, onLocalChange(), TABLE_KIND, diff(), Dirty, SyncItem (+25 more)

### Community 19 - "validate.ts"
Cohesion: 0.10
Nodes (36): { ctx, zhRaw }, proposals, raws, batchStates(), cachedIds(), download(), main(), Source (+28 more)

### Community 20 - "normalize.ts"
Cohesion: 0.17
Nodes (28): log(), readLines(), buildCedict(), buildChinese(), buildCvdictCompact(), buildEnglish(), CsvRow, cvKey() (+20 more)

### Community 21 - "dictionary.ts"
Cohesion: 0.19
Nodes (14): findExistingWord(), lookupWord(), clean(), shortViMeaning(), SKIP, cache, DECK_FILES, findInBuiltinDecks() (+6 more)

### Community 22 - "devDependencies"
Cohesion: 0.13
Nodes (15): devDependencies, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, tsx@^4.23.15, @types/node@^26.6.6, @types/react@^19.3.0, @types/react-dom@^19.3.0, typescript@^7.0.2 (+7 more)

### Community 23 - "main.tsx"
Cohesion: 0.36
Nodes (5): applyTheme(), getTheme(), media(), Theme, watchSystemTheme()

### Community 24 - "cx"
Cohesion: 0.17
Nodes (20): lucide-react, SourcesPage, DiffView(), zhFont(), Card(), cx(), RecentWords(), CaptureGuide() (+12 more)

### Community 25 - "ladder.ts"
Cohesion: 0.11
Nodes (19): CardType, ExerciseResult, reviewCard(), scheduler(), schedulers, AnswerSignal, CardCapabilities, EXERCISE_LABEL (+11 more)

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "spec.ts"
Cohesion: 0.11
Nodes (31): WordTarget, chooseDistractors(), DistractorCandidate, shuffle(), buildSentenceSpec(), buildSpec(), buildWordSpec(), cap() (+23 more)

### Community 28 - "cx"
Cohesion: 0.11
Nodes (45): CharReading, ChineseChars(), ChineseText(), HanVietLine(), loadPinyin(), PinyinFn, RadicalChips(), TONE_CLASS (+37 more)

### Community 29 - "App.tsx"
Cohesion: 0.08
Nodes (25): AddPage, ApiKeysPage, App(), BackupPage, DataDecksPage, DictationLessonPage, DictationPage, FreeSpeakingPage (+17 more)

### Community 30 - "hangman.ts"
Cohesion: 0.13
Nodes (34): Task 1: Game logic, COLORS, Confetti(), allRevealed(), comboMultiplier(), guessLetter(), guessWord(), Hint (+26 more)

### Community 31 - "LibraryPage.tsx"
Cohesion: 0.09
Nodes (29): inputClass, db, DeckScope, deckScope(), DeckFilter(), defaultDeckId(), kindOf(), MoveBar() (+21 more)

### Community 32 - "data-schema.ts"
Cohesion: 0.10
Nodes (20): zod@^4.6.7, zod, appLevel(), CollocationSchema, EN_LEVELS, ExampleSchema, LanguageSchema, LEVEL_RANK (+12 more)

### Community 33 - "ai.ts"
Cohesion: 0.05
Nodes (63): @anthropic-ai/sdk@^1.3.0, emojilib@^4.0.3, @anthropic-ai/sdk, emojilib, StoredImage(), ImageRef, ImagePicker(), InlineImageKey() (+55 more)

### Community 34 - "english.ts"
Cohesion: 0.14
Nodes (26): check(), applyTone(), containsChineseWord(), countHanzi(), MARK_TO_TONE, numericToMarks(), segmentChinese(), TONE_MARKS (+18 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "prefill.ts"
Cohesion: 0.22
Nodes (14): enrichWordWithAi(), aiPatch(), AiWordInfo, prefillWord(), resolveEnglishBase(), run, swimming, tatoeba (+6 more)

### Community 37 - "InboxPanel.tsx"
Cohesion: 0.24
Nodes (18): Badge(), emptyDraft(), approveSentence(), deleteSentence(), findExistingWordOrLemma(), knownWordsIn(), CustomExample(), Field() (+10 more)

### Community 38 - "DataDecksPage.tsx"
Cohesion: 0.11
Nodes (38): react-router, LangMark(), ProgressBar(), deckTitle(), importWordDeck(), loadManifest(), setDeckEnabled(), wordDeckId() (+30 more)

### Community 39 - "VocaMaster"
Cohesion: 0.14
Nodes (13): 10. Cấu trúc thư mục, 11. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Đồng bộ giữa các thiết bị (không bắt buộc), 6. Bắt câu (+5 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "practiceHref"
Cohesion: 0.17
Nodes (10): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Review Focus, Task 4: Final check, Cách tiếp cận đã chọn, Mục đích, Thiết kế: game Hangman tiếng Anh ("Mèo leo thang"), Để người làm tự quyết (+2 more)

### Community 42 - "add/store.ts"
Cohesion: 0.20
Nodes (15): Register, SentenceSource, addInboxSentence(), ensureDeck(), refreshCount(), saveUserWord(), SentenceEdits, SuggestableField (+7 more)

### Community 43 - "ActiveClock"
Cohesion: 0.24
Nodes (5): ActiveClock, ACTIVITY, IDLE_GAP_MS, clockAt(), useActiveClock()

### Community 44 - "Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)"
Cohesion: 0.18
Nodes (10): EN A2 (20/1411), EN B1 (20/2445), EN B2 (20/2778), EN C1 (20/1064), Mẫu kiểm tra thủ công (20 mục/cấp, seed 42), ZH HSK1 (20/508), ZH HSK2 (20/752), ZH HSK3 (20/955) (+2 more)

### Community 45 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, data:enrich, data:fetch, data:normalize, data:validate, dev, preview (+3 more)

### Community 46 - "LookupProvider.tsx"
Cohesion: 0.29
Nodes (11): defaultDeckTitle(), DeckSelect(), deckTitleOf(), ensureDefaultDeck(), readLast(), useDeckChoice(), userWordDeck(), LookupContext (+3 more)

### Community 47 - "study/store.ts"
Cohesion: 0.11
Nodes (29): LadderLevel, learn(), coveredByKnown(), easiest(), isComprehensible(), known, unknownWords(), applyLadder() (+21 more)

### Community 48 - "lesson.ts"
Cohesion: 0.11
Nodes (20): clozeParts(), dayNumber(), Gap, gapCandidates(), gapsReading(), hintText(), LessonResult, LevelSuggestion (+12 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "chinese.ts"
Cohesion: 0.20
Nodes (13): splitTone(), FINAL_VI, FINALS, INITIAL_VI, INITIALS, MARK, PALATAL, placeTone() (+5 more)

### Community 51 - "grade.ts"
Cohesion: 0.13
Nodes (33): attemptScore(), blankReading(), canonicalEnglish(), englishParts(), gradeChinese(), GradedToken, gradeEnglish(), gradeLine() (+25 more)

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - "react"
Cohesion: 0.06
Nodes (65): react, ToastMessage, useToast(), BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), chooseBackupDir() (+57 more)

### Community 54 - "DictationLessonPage.tsx"
Cohesion: 0.09
Nodes (24): LineGrade, LessonProgress, saveLinesToLibrary(), DictationLesson, ERRORS, LinePlayer, loadApi(), useVideoPlayer() (+16 more)

### Community 55 - "WordEditor.tsx"
Cohesion: 0.18
Nodes (17): dexie-react-hooks, selectClass, SentenceEditor(), deleteDeck(), deleteSentenceCard(), deleteWord(), resetProgress(), draft (+9 more)

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 57 - "YouTubeTab.tsx"
Cohesion: 0.12
Nodes (33): defaultLevel(), RenameForm(), save(), levelsOf(), buildVideoLesson(), cleanTitle(), fetchVideoTitle(), formatClock() (+25 more)

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 59 - "db/types.ts"
Cohesion: 0.11
Nodes (27): dexie, NEW_STUDY_STATE, VocaDB, Deck, Dialogue, DialogueLine, ReviewLog, SentenceCard (+19 more)

### Community 63 - "SessionPage.tsx"
Cohesion: 0.07
Nodes (51): Task 3: Entry points, HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice(), decodeItems(), availableExercises() (+43 more)

### Community 64 - "TopicDetailPage.tsx"
Cohesion: 0.07
Nodes (49): ts-fsrs@^6.0.0, ts-fsrs, NotFoundPage, TopicsPage, isNewWord(), isStudyable(), foundationFits(), topicDetailHref() (+41 more)

### Community 65 - "SettingsPage.tsx"
Cohesion: 0.21
Nodes (15): Fold(), Group(), HANDWRITING_LABEL, Icon, LinkRow(), NumberField(), RoboticVoiceHint(), RowIcon() (+7 more)

### Community 66 - "charProgress.ts"
Cohesion: 0.22
Nodes (13): CharProgress, CharState, hanChars(), HandwritingMode, handwritingOn(), mark(), markTraced(), markWritten() (+5 more)

### Community 67 - "vite.config.ts"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 68 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 69 - "Importers.tsx"
Cohesion: 0.16
Nodes (20): importWordsCsv(), Candidate, CandidateList(), inboxCount(), OCR_LANGS, OcrImport(), SubtitleImport(), InboxPanel() (+12 more)

### Community 70 - "lessons-data.test.ts"
Cohesion: 0.10
Nodes (25): all, DATA, EN_ORDER, enCoverage(), enLowest, enWords, files, knownZh() (+17 more)

### Community 71 - "dictation/store.ts"
Cohesion: 0.15
Nodes (24): cache, capVideos(), clearLessonProgress(), createdAt(), deleteVideoLesson(), EMPTY, findLesson(), freshProgress() (+16 more)

### Community 72 - "HanziWriterViews.tsx"
Cohesion: 0.33
Nodes (9): hanzi-writer, charDataLoader(), HandwritingPractice(), loadWriter(), strokeColors(), StrokeOrder(), WriterCtor, WritingQuiz() (+1 more)

### Community 73 - "LearnPage.tsx"
Cohesion: 0.19
Nodes (13): LearnPage, isCompanionDeck(), Kbd(), leechCards(), ICON, ThemeIcon(), TONE, LEECH_LAPSES (+5 more)

### Community 74 - "package.json"
Cohesion: 0.14
Nodes (13): allowScripts, esbuild@0.28.2, tesseract.js, csv-parse@^7.0.3, @types/unbzip2-stream@^1.4.3, unbzip2-stream@^1.4.3, name, private (+5 more)

### Community 75 - "HandsFreePage.tsx"
Cohesion: 0.21
Nodes (13): HandsFreePage, FlipCard(), hasVoice(), sleep(), HandsFreePage(), run(), stop(), Item (+5 more)

### Community 76 - "keywords.ts"
Cohesion: 0.36
Nodes (5): Highlighted(), SentenceKeyword, escapeRegExp(), Span, splitBySpans()

### Community 77 - "transcript.ts"
Cohesion: 0.15
Nodes (23): autoBlank(), buildManualLesson(), cleanCaption(), clockParts(), clockText(), Cue, cuesToSentences(), join() (+15 more)

### Community 79 - "plan.ts"
Cohesion: 0.39
Nodes (5): ManifestDeck, levelLadder(), ORDER, starterPlan(), decks

### Community 80 - "queue.ts"
Cohesion: 0.60
Nodes (3): buildQueue(), mixByRatio(), reinsertOffset()

### Community 81 - "dictation/types.ts"
Cohesion: 0.17
Nodes (11): ALL_LEVELS, DICTATION_LEVELS, DictationFile, DictationFileSchema, DictationLessonSchema, DictationLine, DictationLineSchema, KIND_LABEL (+3 more)

### Community 82 - "stopSpeaking"
Cohesion: 0.46
Nodes (8): stopSpeaking(), sample(), useLinePlayer(), play(), playAll(), rate(), sayLine(), stop()

### Community 83 - "Luyện viết chữ Hán Implementation Plan"
Cohesion: 0.33
Nodes (5): Global Constraints, Luyện viết chữ Hán Implementation Plan, Review Focus, Task 1: `pickWritingRound`, Task 2: `WritingPage` + route + link

## Knowledge Gaps
- **1 isolated node(s):** `./tsconfig.app.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 554 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `StatsPage.tsx` to `WordComposer.tsx`, `check`, `importer.ts`, `speech.ts`, `JourneyPage.tsx`, `PageHeader`, `getDailyCounts`, `useSpeechCapture.ts`, `vitest`, `SpeechPractice.tsx`, `dictionary.ts`, `devDependencies`, `ladder.ts`, `spec.ts`, `hangman.ts`, `LibraryPage.tsx`, `data-schema.ts`, `ai.ts`, `english.ts`, `prefill.ts`, `DataDecksPage.tsx`, `add/store.ts`, `ActiveClock`, `study/store.ts`, `lesson.ts`, `chinese.ts`, `grade.ts`, `react`, `WordEditor.tsx`, `YouTubeTab.tsx`, `db/types.ts`, `SessionPage.tsx`, `TopicDetailPage.tsx`, `charProgress.ts`, `Importers.tsx`, `lessons-data.test.ts`, `dictation/store.ts`, `package.json`, `keywords.ts`, `transcript.ts`, `plan.ts`, `queue.ts`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `react-router` be split into smaller, more focused modules?**
  _Cohesion score 0.1282051282051282 - nodes in this community are weakly interconnected._
- **Why does `Language` connect `db/types.ts` to `WordComposer.tsx`, `importer.ts`, `speech.ts`, `PageHeader`, `DictationPage.tsx`, `useSpeechCapture.ts`, `scripts/enrich.ts`, `SpeechPractice.tsx`, `validate.ts`, `dictionary.ts`, `cx`, `spec.ts`, `cx`, `LibraryPage.tsx`, `data-schema.ts`, `ai.ts`, `english.ts`, `prefill.ts`, `DataDecksPage.tsx`, `add/store.ts`, `LookupProvider.tsx`, `study/store.ts`, `lesson.ts`, `grade.ts`, `react`, `WordEditor.tsx`, `YouTubeTab.tsx`, `SessionPage.tsx`, `TopicDetailPage.tsx`, `SettingsPage.tsx`, `Importers.tsx`, `dictation/store.ts`, `HandsFreePage.tsx`, `keywords.ts`, `transcript.ts`, `plan.ts`, `dictation/types.ts`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._
- **Why does `cx()` connect `cx` to `WordComposer.tsx`, `react-router`, `cx`, `JourneyPage.tsx`, `PageHeader`, `DictationPage.tsx`, `StatsPage.tsx`, `SpeechPractice.tsx`, `ladder.ts`, `cx`, `hangman.ts`, `LibraryPage.tsx`, `ai.ts`, `prefill.ts`, `InboxPanel.tsx`, `DataDecksPage.tsx`, `LookupProvider.tsx`, `lesson.ts`, `react`, `DictationLessonPage.tsx`, `WordEditor.tsx`, `YouTubeTab.tsx`, `SessionPage.tsx`, `TopicDetailPage.tsx`, `SettingsPage.tsx`, `Importers.tsx`, `HanziWriterViews.tsx`, `LearnPage.tsx`, `HandsFreePage.tsx`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **Should `importer.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09102564102564102 - nodes in this community are weakly interconnected._
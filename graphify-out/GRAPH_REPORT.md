# Graph Report - vocamaster  (2026-12-14)

## Corpus Check
- 710 files · ~4,850,104 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 1829 nodes · 6296 edges · 83 communities (79 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 66 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6ded1a78`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Layout.tsx
- ImagePicker.tsx
- study/store.ts
- dependencies
- speech.ts
- ImagePicker.tsx
- scripts/enrich.ts
- update.test.ts
- journey.ts
- MatchGamePage
- SyncWelcome.tsx
- types.ts
- score.ts
- OnboardingPage.tsx
- resume.ts
- tools
- vitest
- backup.ts
- kinds.ts
- prefill.ts
- normalize.ts
- TopicDetailPage.tsx
- devDependencies
- lib/examples.ts
- score.ts
- Exercises.tsx
- compilerOptions
- spec.ts
- WordComposer.tsx
- pinyin.ts
- Importers.tsx
- JourneyPage.tsx
- SessionPage.tsx
- resilience.test.ts
- data-schema.ts
- compilerOptions
- Importers.tsx
- comeback.ts
- Button
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- MatchGamePage.tsx
- importer.ts
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- themes.ts
- SyncEngine
- WritingPage.tsx
- extras
- HomePage.tsx
- WordGloss.tsx
- reminder-sw.js
- types.ts
- add/store.ts
- WordComposer.tsx
- Rà soát câu ví dụ (cập nhật 2026-11-15)
- getDailyCounts
- vercel.json
- journey.test.ts
- tsconfig.json
- CLAUDE.md
- dev-entrypoint.sh
- SpeechNotice.tsx
- LearnPage.tsx
- HanziWriterViews.tsx
- manage/store.ts
- sync/capture.ts
- tsconfig.test.json
- App.tsx
- recordAnswer
- InboxPanel.tsx
- dexie-react-hooks
- Review Focus
- allowScripts
- react
- vite.config.ts
- SpeechNotice.tsx
- 2026-12-06-hanzi-writing-design.md
- NotFoundPage.tsx
- queue.ts
- Thiết kế: game Hangman tiếng Anh ("Mèo leo thang")
- LibraryPage.tsx

## God Nodes (most connected - your core abstractions)
1. `cx()` - 156 edges
2. `Button()` - 104 edges
3. `Card()` - 79 edges
4. `useSettings()` - 73 edges
5. `Language` - 65 edges
6. `vitest` - 60 edges
7. `react` - 60 edges
8. `SessionPage()` - 57 edges
9. `db` - 51 edges
10. `lucide-react` - 49 edges

## Surprising Connections (you probably didn't know these)
- `Cách tiếp cận đã chọn` --references--> `practiceHref()`  [INFERRED]
  docs/superpowers/specs/2026-11-30-hangman-design.md → src/features/study/items.ts
- `Task 3: Entry points` --references--> `ModeGroup()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/pages/LearnPage.tsx
- `Task 1: Game logic` --references--> `WordCard`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/db/types.ts
- `Task 2: Hangman page and route` --references--> `posLabel()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/lib/pos.ts
- `Review Focus` --references--> `useKeys()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/hooks/useKeys.ts

## Import Cycles
- 2-file cycle: `src/components/Mascot.tsx -> src/components/ui.tsx -> src/components/Mascot.tsx`

## Communities (83 total, 4 thin omitted)

### Community 0 - "Layout.tsx"
Cohesion: 0.18
Nodes (15): errText(), initSync(), listeners, logout(), restore(), setStatus(), start(), status (+7 more)

### Community 1 - "ImagePicker.tsx"
Cohesion: 0.09
Nodes (34): ImageRef, ImagePicker(), InlineImageKey(), submit(), KEY_HELP, PendingImage, deleteWord(), updateWord() (+26 more)

### Community 2 - "study/store.ts"
Cohesion: 0.13
Nodes (24): coveredByKnown(), easiest(), isComprehensible(), known, unknownWords(), RANK, starterRank(), ZH_STARTER (+16 more)

### Community 3 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, @anthropic-ai/sdk@^1.3.0, dexie@^4.4.7, dexie-cloud-addon@^4.4.16, dexie-react-hooks@^4.4.0, emojilib@^4.0.3, hanzi-writer@^3.7.3, lucide-react@^1.64.0 (+11 more)

### Community 4 - "speech.ts"
Cohesion: 0.15
Nodes (29): HandsFreePage, canSpeak(), effectiveRate(), hasVoice(), isRoboticVoice(), listVoices(), loadVoices(), matchesLanguage() (+21 more)

### Community 5 - "ImagePicker.tsx"
Cohesion: 0.19
Nodes (22): @anthropic-ai/sdk, aiAccess(), AiError, AiSentenceInfo, aiSentenceInfo(), aiSpeakingFeedback(), aiWordInfo(), call() (+14 more)

### Community 6 - "scripts/enrich.ts"
Cohesion: 0.11
Nodes (26): AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, batchStates(), collectBatches(), confirm() (+18 more)

### Community 7 - "update.test.ts"
Cohesion: 0.14
Nodes (14): fake-indexeddb, ManifestDeck, A, apple(), B, importWith(), meta, P (+6 more)

### Community 8 - "journey.ts"
Cohesion: 0.13
Nodes (25): catReply(), chainQuestion(), chainStart(), continuations(), CONTRAST, first(), FIRST_REGION, firstChar (+17 more)

### Community 9 - "MatchGamePage"
Cohesion: 0.14
Nodes (32): Brand(), Layout(), NAV, ProgressCard(), SideLink(), Mascot(), MascotName, urls (+24 more)

### Community 10 - "SyncWelcome.tsx"
Cohesion: 0.11
Nodes (19): LadderLevel, ExerciseResult, AnswerSignal, availableExercises(), CardCapabilities, EXERCISE_LABEL, ExerciseKind, FAST_MS (+11 more)

### Community 11 - "types.ts"
Cohesion: 0.11
Nodes (28): buildSituationCards(), buildWordCard(), companionContent(), LinkableWord, linkKeywords(), NEW_STUDY_STATE, SENTENCE_PERSONAL_FIELDS, situationDeckId() (+20 more)

### Community 12 - "score.ts"
Cohesion: 0.12
Nodes (32): applyHintCap(), bestOfAlternatives(), CharPinyin, chineseNumber(), EN_ONES, EN_TENS, englishNumberWords(), NO_APOSTROPHE (+24 more)

### Community 13 - "OnboardingPage.tsx"
Cohesion: 0.11
Nodes (37): getCharProgress(), LevelInfo, levelInfo(), RANKS, totalXp(), XP_CORRECT, XP_WRONG, xpForLevel() (+29 more)

### Community 14 - "resume.ts"
Cohesion: 0.10
Nodes (34): { ctx, zhRaw }, proposals, raws, cachedIds(), download(), main(), Source, SOURCES (+26 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "vitest"
Cohesion: 0.16
Nodes (19): DailyCounts, studyClock(), counted(), countedMs(), DailyGoal, estimateSessionMinutes(), EXTRA_ROUND_SEC, forgetRate() (+11 more)

### Community 17 - "backup.ts"
Cohesion: 0.07
Nodes (50): BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), chooseBackupDir(), DirHandle, filesToPrune(), folderBackupSupported() (+42 more)

### Community 18 - "kinds.ts"
Cohesion: 0.09
Nodes (22): SyncDB, diff(), Dirty, lastTouched(), SyncItem, ADAPTERS, Card, cardPersonal() (+14 more)

### Community 19 - "prefill.ts"
Cohesion: 0.12
Nodes (26): aiPatch(), AiWordInfo, emptyDraft(), prefillWord(), resolveEnglishBase(), run, swimming, tatoeba (+18 more)

### Community 20 - "normalize.ts"
Cohesion: 0.17
Nodes (28): pinyin-pro, log(), readLines(), buildCedict(), buildChinese(), buildCvdictCompact(), buildEnglish(), CsvRow (+20 more)

### Community 21 - "TopicDetailPage.tsx"
Cohesion: 0.19
Nodes (13): TopicDetailPage, CardStatus, sentenceStatus(), STATUS_LABEL, base, wordStatus(), Filter, FoundationCard() (+5 more)

### Community 22 - "devDependencies"
Cohesion: 0.10
Nodes (25): devDependencies, csv-parse@^7.0.3, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, tsx@^4.23.15, @types/node@^26.6.6, @types/react@^19.3.0, @types/react-dom@^19.3.0 (+17 more)

### Community 23 - "lib/examples.ts"
Cohesion: 0.11
Nodes (32): check(), countHanzi(), isHan(), adjForms(), ADJS, containsEnglishWord(), englishMatchPatterns(), englishWordForms() (+24 more)

### Community 24 - "score.ts"
Cohesion: 0.19
Nodes (25): CharReading, ChineseChars(), ChineseText(), HanVietLine(), loadPinyin(), PinyinFn, RadicalChips(), TONE_CLASS (+17 more)

### Community 25 - "Exercises.tsx"
Cohesion: 0.21
Nodes (18): DiffView(), StickyActions(), useIsMobile(), HandwritingPractice(), AlignOp, AudioButton(), BaseProps, ChoiceExercise() (+10 more)

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "spec.ts"
Cohesion: 0.09
Nodes (39): knownBands(), pickPlacementQuestions(), PlacementWord, words, wordsInBands(), PLACEMENT_BANDS, PlacementQuiz(), Question (+31 more)

### Community 28 - "WordComposer.tsx"
Cohesion: 0.15
Nodes (21): db, DeckSelect(), deckTitleOf(), ensureDefaultDeck(), readLast(), useDeckChoice(), clearComposerDraft(), ComposerDraft (+13 more)

### Community 29 - "pinyin.ts"
Cohesion: 0.42
Nodes (8): erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin(), syllablesInSentence(), buildCandidates(), normalizePinyin()

### Community 30 - "Importers.tsx"
Cohesion: 0.12
Nodes (34): Task 1: Game logic, allRevealed(), comboMultiplier(), guessLetter(), guessWord(), Hint, HINT_COST, isHangmanWord() (+26 more)

### Community 31 - "JourneyPage.tsx"
Cohesion: 0.12
Nodes (24): COLORS, Confetti(), FlipCard(), bossHp(), bossStars(), choiceCount(), lastChar, previewWords() (+16 more)

### Community 32 - "SessionPage.tsx"
Cohesion: 0.13
Nodes (27): CharProgress, CharState, hanChars(), HandwritingMode, handwritingOn(), mark(), markTraced(), markWritten() (+19 more)

### Community 33 - "resilience.test.ts"
Cohesion: 0.16
Nodes (16): learn(), promote(), loadStudyCard(), promoteCard(), FOUNDATION_IDS, foundationFits(), interleaveFoundation(), SET (+8 more)

### Community 34 - "data-schema.ts"
Cohesion: 0.09
Nodes (20): zod@^4.6.7, zod, CollocationSchema, EN_LEVELS, ExampleSchema, LanguageSchema, LEVEL_RANK, LevelSchema (+12 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "Importers.tsx"
Cohesion: 0.13
Nodes (24): AddPage, ToastMessage, useToast(), addCaptured(), BulkWords(), Candidate, CandidateList(), inboxCount() (+16 more)

### Community 37 - "comeback.ts"
Cohesion: 0.18
Nodes (14): ts-fsrs@^6.0.0, ts-fsrs, byRisk(), dailyReviewCapacity(), forgetRisk(), isComeback(), RAMP, rampFactor() (+6 more)

### Community 38 - "Button"
Cohesion: 0.11
Nodes (35): lucide-react, react-router, ApiKeysPage, GuidePage, PlacementPage, SourcesPage, Button(), Card() (+27 more)

### Community 39 - "VocaMaster"
Cohesion: 0.14
Nodes (13): 10. Cấu trúc thư mục, 11. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Đồng bộ giữa các thiết bị (không bắt buộc), 6. Bắt câu (+5 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "MatchGamePage.tsx"
Cohesion: 0.22
Nodes (14): Task 2: Hangman page and route, Thiết kế, MatchGamePage, defaultLanguage(), useDefaultLanguage(), readLastLanguage(), playCorrect(), playLevelUp() (+6 more)

### Community 42 - "importer.ts"
Cohesion: 0.14
Nodes (14): createSilenceDetector(), SilenceEvent, SilenceOptions, run(), captureErrorMessage(), CaptureMode, CaptureStatus, RecognitionAlternative (+6 more)

### Community 43 - "ActiveClock"
Cohesion: 0.24
Nodes (5): ActiveClock, ACTIVITY, IDLE_GAP_MS, clockAt(), useActiveClock()

### Community 44 - "Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)"
Cohesion: 0.18
Nodes (10): EN A2 (20/1411), EN B1 (20/2445), EN B2 (20/2778), EN C1 (20/1064), Mẫu kiểm tra thủ công (20 mục/cấp, seed 42), ZH HSK1 (20/508), ZH HSK2 (20/752), ZH HSK3 (20/955) (+2 more)

### Community 45 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, data:enrich, data:fetch, data:normalize, data:validate, dev, preview (+3 more)

### Community 46 - "themes.ts"
Cohesion: 0.18
Nodes (14): TopicScope, parseTopicScope(), topicSessionHref(), THEME_OVERRIDES, ThemeStats, isThemeId(), LABEL_THEME, byId (+6 more)

### Community 47 - "SyncEngine"
Cohesion: 0.16
Nodes (5): onLocalChange(), SyncKind, SyncEngine, device(), KindAdapter

### Community 48 - "WritingPage.tsx"
Cohesion: 0.14
Nodes (17): Global Constraints, Luyện viết chữ Hán Implementation Plan, Review Focus, Task 1: `pickWritingRound`, Task 2: `WritingPage` + route + link, exampleFor(), hanCount(), pickWritingRound() (+9 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "HomePage.tsx"
Cohesion: 0.14
Nodes (22): applyTone(), containsChineseWord(), MARK_TO_TONE, numericToMarks(), pinyinToneless(), segmentChinese(), splitTone(), TONE_MARKS (+14 more)

### Community 51 - "WordGloss.tsx"
Cohesion: 0.14
Nodes (26): LangMark(), deckTitle(), loadManifest(), Manifest, setDeckEnabled(), renameDeck(), applyPlacement(), PlacementOutcome (+18 more)

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - "types.ts"
Cohesion: 0.19
Nodes (22): dexie, VocaDB, Deck, Dialogue, DialogueLine, ReviewLog, SentenceCard, SentenceKeyword (+14 more)

### Community 54 - "add/store.ts"
Cohesion: 0.17
Nodes (17): Register, SentenceSource, enrichWordWithAi(), addInboxSentence(), ensureDeck(), refreshCount(), saveUserWord(), SentenceEdits (+9 more)

### Community 55 - "WordComposer.tsx"
Cohesion: 0.23
Nodes (9): vitest, Highlighted(), gatherExamples(), norm(), now, escapeRegExp(), findKeywordSpan(), Span (+1 more)

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 57 - "getDailyCounts"
Cohesion: 0.20
Nodes (11): rampLimit(), buildSessionQueue(), comebackState(), dueCards(), enabledDeckIds(), getDailyCounts(), introducedToday(), isDailyPlan() (+3 more)

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 59 - "journey.test.ts"
Cohesion: 0.23
Nodes (13): frontier(), isScored(), isUnlocked(), levelPool(), Question, stageKey(), stagesOf(), stageStars() (+5 more)

### Community 63 - "SpeechNotice.tsx"
Cohesion: 0.12
Nodes (23): CardType, QueueItem, food, put(), ACTIVE_SESSION_KEY, chain, clearActiveSession(), dayOf() (+15 more)

### Community 64 - "LearnPage.tsx"
Cohesion: 0.14
Nodes (22): LearnPage, TopicsPage, isCompanionDeck(), loadLevel(), loadProgress(), readJson(), Kbd(), TopicBanner() (+14 more)

### Community 65 - "HanziWriterViews.tsx"
Cohesion: 0.36
Nodes (8): hanzi-writer, charDataLoader(), loadWriter(), strokeColors(), StrokeOrder(), WriterCtor, WritingQuiz(), WritingResult

### Community 66 - "manage/store.ts"
Cohesion: 0.42
Nodes (10): defaultDeckTitle(), DeckFilter(), defaultDeckId(), kindOf(), MoveBar(), move(), Table, useDecks() (+2 more)

### Community 67 - "sync/capture.ts"
Cohesion: 0.22
Nodes (5): captureMiddleware, ChangeListener, listeners, newUid(), TABLE_KIND

### Community 68 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 69 - "App.tsx"
Cohesion: 0.12
Nodes (17): App(), BackupPage, DataDecksPage, FreeSpeakingPage, HangmanPage, JourneyPage, LibraryPage, OnboardingPage (+9 more)

### Community 70 - "recordAnswer"
Cohesion: 0.28
Nodes (8): isShortTerm(), reviewCard(), scheduler(), schedulers, applyLadder(), cancelAuto(), onRate(), recordAnswer()

### Community 71 - "InboxPanel.tsx"
Cohesion: 0.25
Nodes (17): zhFont(), Badge(), approveSentence(), deleteSentence(), findExistingWordOrLemma(), knownWordsIn(), CustomExample(), Field() (+9 more)

### Community 72 - "dexie-react-hooks"
Cohesion: 0.36
Nodes (6): dexie-react-hooks, StoredImage(), shortMeaning(), splitKnown(), WordGloss(), attribution()

### Community 73 - "Review Focus"
Cohesion: 0.29
Nodes (6): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Review Focus, Task 3: Entry points, Task 4: Final check, Outcome

### Community 74 - "allowScripts"
Cohesion: 0.67
Nodes (3): allowScripts, esbuild@0.28.2, tesseract.js

### Community 75 - "react"
Cohesion: 0.07
Nodes (59): react, buildIcs(), isReminderDue(), localDayKey(), pad(), parseTime(), ReminderSettings(), toggle() (+51 more)

### Community 76 - "vite.config.ts"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 77 - "SpeechNotice.tsx"
Cohesion: 0.60
Nodes (5): HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice()

### Community 79 - "NotFoundPage.tsx"
Cohesion: 0.25
Nodes (8): NotFoundPage, EmptyState(), HASHES, KEYS, legacyUrl(), PATHS, VALUES, NotFoundPage()

### Community 80 - "queue.ts"
Cohesion: 0.73
Nodes (4): buildQueue(), mixByRatio(), reinsertOffset(), spread()

### Community 81 - "Thiết kế: game Hangman tiếng Anh ("Mèo leo thang")"
Cohesion: 0.40
Nodes (4): Cách tiếp cận đã chọn, Mục đích, Thiết kế: game Hangman tiếng Anh ("Mèo leo thang"), Để người làm tự quyết

### Community 82 - "LibraryPage.tsx"
Cohesion: 0.11
Nodes (17): inputClass, SITUATION_TITLES, DeckScope, deckScope(), SelectMark(), SelectToggle(), CardLink(), LibraryPage() (+9 more)

## Knowledge Gaps
- **1 isolated node(s):** `./tsconfig.app.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 479 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `WordComposer.tsx` to `ImagePicker.tsx`, `study/store.ts`, `speech.ts`, `ImagePicker.tsx`, `update.test.ts`, `SyncWelcome.tsx`, `types.ts`, `score.ts`, `OnboardingPage.tsx`, `vitest`, `backup.ts`, `prefill.ts`, `TopicDetailPage.tsx`, `devDependencies`, `lib/examples.ts`, `spec.ts`, `WordComposer.tsx`, `pinyin.ts`, `Importers.tsx`, `SessionPage.tsx`, `resilience.test.ts`, `data-schema.ts`, `Importers.tsx`, `comeback.ts`, `MatchGamePage.tsx`, `importer.ts`, `ActiveClock`, `themes.ts`, `WritingPage.tsx`, `HomePage.tsx`, `types.ts`, `add/store.ts`, `journey.test.ts`, `SpeechNotice.tsx`, `react`, `NotFoundPage.tsx`, `queue.ts`, `LibraryPage.tsx`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ImagePicker.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._
- **Why does `cx()` connect `MatchGamePage` to `ImagePicker.tsx`, `speech.ts`, `SyncWelcome.tsx`, `score.ts`, `OnboardingPage.tsx`, `backup.ts`, `TopicDetailPage.tsx`, `score.ts`, `Exercises.tsx`, `WordComposer.tsx`, `Importers.tsx`, `JourneyPage.tsx`, `SessionPage.tsx`, `Importers.tsx`, `Button`, `MatchGamePage.tsx`, `WritingPage.tsx`, `WordGloss.tsx`, `types.ts`, `journey.test.ts`, `LearnPage.tsx`, `HanziWriterViews.tsx`, `manage/store.ts`, `InboxPanel.tsx`, `dexie-react-hooks`, `react`, `SpeechNotice.tsx`, `LibraryPage.tsx`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `study/store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12807881773399016 - nodes in this community are weakly interconnected._
- **Why does `Language` connect `types.ts` to `ImagePicker.tsx`, `study/store.ts`, `speech.ts`, `ImagePicker.tsx`, `scripts/enrich.ts`, `update.test.ts`, `types.ts`, `score.ts`, `resume.ts`, `backup.ts`, `prefill.ts`, `TopicDetailPage.tsx`, `lib/examples.ts`, `score.ts`, `Exercises.tsx`, `spec.ts`, `WordComposer.tsx`, `SessionPage.tsx`, `resilience.test.ts`, `data-schema.ts`, `Importers.tsx`, `MatchGamePage.tsx`, `importer.ts`, `themes.ts`, `WritingPage.tsx`, `WordGloss.tsx`, `add/store.ts`, `WordComposer.tsx`, `LearnPage.tsx`, `SpeechNotice.tsx`, `LibraryPage.tsx`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
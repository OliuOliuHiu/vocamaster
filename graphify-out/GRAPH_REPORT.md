# Graph Report - vol_app  (2026-12-09)

## Corpus Check
- 705 files · ~4,845,877 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 15 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 1772 nodes · 6149 edges · 76 communities (72 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 66 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b1459df4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- TopicDetailPage.tsx
- types.ts
- study/store.ts
- dependencies
- SettingsPage.tsx
- ai.ts
- data-schema.ts
- speech.ts
- JourneyPage.tsx
- cx
- ladder.ts
- importer.ts
- fsrs.ts
- HomePage.tsx
- scripts/enrich.ts
- tools
- LibraryPage.tsx
- BackupPage.tsx
- OnboardingPage.tsx
- Layout.tsx
- normalize.ts
- LibraryPage.tsx
- package.json
- lib/examples.ts
- useSettings
- SpeechPractice.tsx
- compilerOptions
- spec.ts
- InboxPanel.tsx
- validate.ts
- HangmanPage.tsx
- TopicDetailPage.tsx
- SessionPage.tsx
- HandsFreePage.tsx
- WordComposer.tsx
- compilerOptions
- Importers.tsx
- useStudyReminder.ts
- ImagePicker.tsx
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- WritingPage.tsx
- useSpeechCapture.ts
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- chinese.ts
- SyncEngine
- WordCard
- extras
- vite.config.ts
- OnboardingPage.tsx
- reminder-sw.js
- types.ts
- add/store.ts
- keywords.ts
- Rà soát câu ví dụ (cập nhật 2026-11-15)
- Review Focus
- vercel.json
- common.ts
- tsconfig.json
- CLAUDE.md
- dev-entrypoint.sh
- resilience.test.ts
- legacyRoutes.ts
- sync/capture.ts
- topics/store.ts
- english.ts
- tsconfig.test.json
- App.tsx
- Luyện viết chữ Hán Implementation Plan
- Button
- allowScripts
- SyncWelcome.tsx
- queue.ts
- 2026-12-06-hanzi-writing-design.md

## God Nodes (most connected - your core abstractions)
1. `cx()` - 155 edges
2. `Button()` - 104 edges
3. `Card()` - 79 edges
4. `useSettings()` - 72 edges
5. `Language` - 63 edges
6. `SessionPage()` - 61 edges
7. `react` - 60 edges
8. `vitest` - 58 edges
9. `db` - 51 edges
10. `lucide-react` - 49 edges

## Surprising Connections (you probably didn't know these)
- `Task 1: `pickWritingRound`` --references--> `pickWritingRound()`  [INFERRED]
  docs/superpowers/plans/2026-12-06-hanzi-writing.md → src/features/games/writing.ts
- `Task 2: `WritingPage` + route + link` --references--> `WritingPage()`  [INFERRED]
  docs/superpowers/plans/2026-12-06-hanzi-writing.md → src/pages/WritingPage.tsx
- `Task 3: Entry points` --references--> `ModeGroup()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/pages/LearnPage.tsx
- `Task 1: Game logic` --references--> `WordCard`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/db/types.ts
- `Task 2: Hangman page and route` --references--> `guessWord()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/features/games/hangman.ts

## Import Cycles
- 2-file cycle: `src/components/Mascot.tsx -> src/components/ui.tsx -> src/components/Mascot.tsx`

## Communities (76 total, 4 thin omitted)

### Community 0 - "TopicDetailPage.tsx"
Cohesion: 0.17
Nodes (14): errText(), initSync(), listeners, logout(), restore(), setStatus(), start(), status (+6 more)

### Community 1 - "types.ts"
Cohesion: 0.12
Nodes (26): aiPatch(), AiWordInfo, emptyDraft(), prefillWord(), resolveEnglishBase(), run, swimming, tatoeba (+18 more)

### Community 2 - "study/store.ts"
Cohesion: 0.11
Nodes (35): LadderLevel, coveredByKnown(), easiest(), isComprehensible(), known, unknownWords(), LadderResult, RANK (+27 more)

### Community 3 - "dependencies"
Cohesion: 0.10
Nodes (20): dependencies, @anthropic-ai/sdk@^1.3.0, dexie@^4.4.7, dexie-cloud-addon@^4.4.16, dexie-react-hooks@^4.4.0, emojilib@^4.0.3, hanzi-writer@^3.7.3, lucide-react@^1.64.0 (+12 more)

### Community 4 - "SettingsPage.tsx"
Cohesion: 0.16
Nodes (20): newCardsForMinutes(), applyTheme(), getTheme(), media(), Theme, watchSystemTheme(), Fold(), Group() (+12 more)

### Community 5 - "ai.ts"
Cohesion: 0.16
Nodes (24): @anthropic-ai/sdk, enrichWordWithAi(), AiError, AiSentenceInfo, aiSentenceInfo(), AiSpeakingFeedback, aiSpeakingFeedback(), AiWordInfo (+16 more)

### Community 6 - "data-schema.ts"
Cohesion: 0.09
Nodes (21): zod@^4.6.7, zod, A, apple(), B, importWith(), meta, P (+13 more)

### Community 7 - "speech.ts"
Cohesion: 0.21
Nodes (21): canSpeak(), effectiveRate(), hasVoice(), isRoboticVoice(), listVoices(), loadVoices(), matchesLanguage(), norm() (+13 more)

### Community 8 - "JourneyPage.tsx"
Cohesion: 0.06
Nodes (76): bossHp(), bossStars(), catReply(), chainQuestion(), chainStart(), choiceCount(), continuations(), CONTRAST (+68 more)

### Community 9 - "cx"
Cohesion: 0.16
Nodes (27): ProgressCard(), Mascot(), MascotName, urls, LangMark(), DayStamp(), RankSeal(), StreakFlame() (+19 more)

### Community 10 - "ladder.ts"
Cohesion: 0.11
Nodes (21): ExerciseResult, AnswerSignal, applyLadder(), availableExercises(), CardCapabilities, EXERCISE_LABEL, ExerciseKind, FAST_MS (+13 more)

### Community 11 - "importer.ts"
Cohesion: 0.09
Nodes (37): buildSituationCards(), buildWordCard(), companionContent(), LinkableWord, linkKeywords(), SENTENCE_PERSONAL_FIELDS, SITUATION_TITLES, situationDeckId() (+29 more)

### Community 12 - "fsrs.ts"
Cohesion: 0.40
Nodes (5): ts-fsrs, isShortTerm(), reviewCard(), scheduler(), schedulers

### Community 13 - "HomePage.tsx"
Cohesion: 0.11
Nodes (37): ReviewLog, LevelInfo, levelInfo(), RANKS, totalXp(), XP_CORRECT, XP_WRONG, xpForLevel() (+29 more)

### Community 14 - "scripts/enrich.ts"
Cohesion: 0.10
Nodes (37): AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, batchStates(), cachedIds(), collectBatches() (+29 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "LibraryPage.tsx"
Cohesion: 0.14
Nodes (22): DailyCounts, planSession(), cardCosts(), counted(), countedMs(), DailyGoal, estimateSessionMinutes(), EXTRA_ROUND_SEC (+14 more)

### Community 17 - "BackupPage.tsx"
Cohesion: 0.08
Nodes (45): useToast(), BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), chooseBackupDir(), DirHandle, filesToPrune() (+37 more)

### Community 18 - "OnboardingPage.tsx"
Cohesion: 0.12
Nodes (12): Card, cardPersonal(), deckAdapter, DEVICE_ONLY_APP, imageAdapter, isEmpty(), isFullCard(), OPTIONAL_FIELDS (+4 more)

### Community 19 - "Layout.tsx"
Cohesion: 0.27
Nodes (10): Brand(), Layout(), NAV, SideLink(), shouldNudgeBackup(), AutoBackupBanner(), useStudyReminder(), subscribe() (+2 more)

### Community 20 - "normalize.ts"
Cohesion: 0.18
Nodes (27): log(), readLines(), buildCedict(), buildChinese(), buildCvdictCompact(), buildEnglish(), CsvRow, cvKey() (+19 more)

### Community 21 - "LibraryPage.tsx"
Cohesion: 0.11
Nodes (33): db, DeckScope, deckScope(), isCompanionDeck(), DeckFilter(), defaultDeckId(), kindOf(), MoveBar() (+25 more)

### Community 22 - "package.json"
Cohesion: 0.10
Nodes (25): devDependencies, csv-parse@^7.0.3, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, tsx@^4.23.15, @types/node@^26.6.6, @types/react@^19.3.0, @types/react-dom@^19.3.0 (+17 more)

### Community 23 - "lib/examples.ts"
Cohesion: 0.14
Nodes (24): check(), gatherExamples(), norm(), now, containsChineseWord(), countHanzi(), segmentChinese(), containsEnglishWord() (+16 more)

### Community 24 - "useSettings"
Cohesion: 0.14
Nodes (31): dexie-react-hooks, react, CharReading, ChineseChars(), ChineseText(), HanVietLine(), loadPinyin(), PinyinFn (+23 more)

### Community 25 - "SpeechPractice.tsx"
Cohesion: 0.07
Nodes (59): hanzi-writer, pinyin-pro, DiffView(), StickyActions(), useIsMobile(), charDataLoader(), HandwritingPractice(), loadWriter() (+51 more)

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "spec.ts"
Cohesion: 0.11
Nodes (31): WordTarget, chooseDistractors(), DistractorCandidate, shuffle(), buildSentenceSpec(), buildSpec(), buildWordSpec(), cap() (+23 more)

### Community 28 - "InboxPanel.tsx"
Cohesion: 0.29
Nodes (13): zhFont(), deleteSentence(), findExistingWordOrLemma(), SuggestBadge(), InboxPanel(), InboxSentence(), InboxWord(), KeywordPreview (+5 more)

### Community 29 - "validate.ts"
Cohesion: 0.13
Nodes (24): erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin(), syllablesInSentence(), buildCandidates(), Ctx (+16 more)

### Community 30 - "HangmanPage.tsx"
Cohesion: 0.13
Nodes (33): Task 1: Game logic, COLORS, Confetti(), allRevealed(), comboMultiplier(), guessLetter(), guessWord(), Hint (+25 more)

### Community 31 - "TopicDetailPage.tsx"
Cohesion: 0.13
Nodes (30): lucide-react, EmptyState(), PageHeader(), Kbd(), meaningOf(), topicDetailHref(), topicSessionHref(), themeState() (+22 more)

### Community 32 - "SessionPage.tsx"
Cohesion: 0.11
Nodes (37): HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice(), learn(), CharProgress, CharState (+29 more)

### Community 33 - "HandsFreePage.tsx"
Cohesion: 0.15
Nodes (16): HandsFreePage, MatchGamePage, FlipCard(), defaultLanguage(), useDefaultLanguage(), HandsFreePage(), Item, loadItems() (+8 more)

### Community 34 - "WordComposer.tsx"
Cohesion: 0.14
Nodes (26): defaultDeckTitle(), DeckSelect(), deckTitleOf(), ensureDefaultDeck(), readLast(), useDeckChoice(), clearComposerDraft(), ComposerDraft (+18 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "Importers.tsx"
Cohesion: 0.14
Nodes (24): vitest, SentenceSource, addCaptured(), CaptureGuide(), BulkWords(), Candidate, CandidateList(), inboxCount() (+16 more)

### Community 37 - "useStudyReminder.ts"
Cohesion: 0.31
Nodes (13): buildIcs(), isReminderDue(), localDayKey(), pad(), parseTime(), ReminderSettings(), toggle(), checkNow() (+5 more)

### Community 38 - "ImagePicker.tsx"
Cohesion: 0.09
Nodes (34): ImageRef, ImagePicker(), InlineImageKey(), submit(), KEY_HELP, PendingImage, resetProgress(), updateWord() (+26 more)

### Community 39 - "VocaMaster"
Cohesion: 0.14
Nodes (13): 10. Cấu trúc thư mục, 11. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Đồng bộ giữa các thiết bị (không bắt buộc), 6. Bắt câu (+5 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "WritingPage.tsx"
Cohesion: 0.21
Nodes (14): Task 2: Hangman page and route, Cách tiếp cận đã chọn, Mục đích, Thiết kế, Thiết kế: game Hangman tiếng Anh ("Mèo leo thang"), Để người làm tự quyết, practiceHref(), playCorrect() (+6 more)

### Community 42 - "useSpeechCapture.ts"
Cohesion: 0.14
Nodes (14): createSilenceDetector(), SilenceEvent, SilenceOptions, run(), captureErrorMessage(), CaptureMode, CaptureStatus, RecognitionAlternative (+6 more)

### Community 43 - "ActiveClock"
Cohesion: 0.26
Nodes (4): ActiveClock, ACTIVITY, IDLE_GAP_MS, clockAt()

### Community 44 - "Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)"
Cohesion: 0.18
Nodes (10): EN A2 (20/1411), EN B1 (20/2445), EN B2 (20/2778), EN C1 (20/1064), Mẫu kiểm tra thủ công (20 mục/cấp, seed 42), ZH HSK1 (20/508), ZH HSK2 (20/752), ZH HSK3 (20/955) (+2 more)

### Community 45 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, data:enrich, data:fetch, data:normalize, data:validate, dev, preview (+3 more)

### Community 46 - "chinese.ts"
Cohesion: 0.42
Nodes (7): applyTone(), MARK_TO_TONE, numericToMarks(), splitTone(), TONE_MARKS, toneVariants(), v()

### Community 47 - "SyncEngine"
Cohesion: 0.11
Nodes (14): onLocalChange(), SyncKind, diff(), Dirty, lastTouched(), SyncEngine, SyncItem, device() (+6 more)

### Community 48 - "WordCard"
Cohesion: 0.20
Nodes (11): WordCard, exampleFor(), hanCount(), pickWritingRound(), ROUND_SIZE, now, WritingItem, Question (+3 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "vite.config.ts"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 51 - "OnboardingPage.tsx"
Cohesion: 0.17
Nodes (19): OnboardingPage, PlacementPage, Manifest, knownBands(), pickPlacementQuestions(), PlacementWord, words, wordsInBands() (+11 more)

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - "types.ts"
Cohesion: 0.14
Nodes (21): dexie, fake-indexeddb, NEW_STUDY_STATE, VocaDB, Deck, Dialogue, DialogueLine, SentenceCard (+13 more)

### Community 54 - "add/store.ts"
Cohesion: 0.22
Nodes (16): Register, addInboxSentence(), approveSentence(), ensureDeck(), knownWordsIn(), refreshCount(), saveUserWord(), SentenceEdits (+8 more)

### Community 55 - "keywords.ts"
Cohesion: 0.36
Nodes (5): Highlighted(), SentenceKeyword, escapeRegExp(), Span, splitBySpans()

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 57 - "Review Focus"
Cohesion: 0.29
Nodes (6): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Review Focus, Task 3: Entry points, Task 4: Final check, Outcome

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 59 - "common.ts"
Cohesion: 0.12
Nodes (16): { ctx, zhRaw }, proposals, raws, download(), main(), Source, SOURCES, ENRICHED_DIR (+8 more)

### Community 63 - "resilience.test.ts"
Cohesion: 0.13
Nodes (23): CardType, QueueItem, food, put(), ACTIVE_SESSION_KEY, chain, clearActiveSession(), dayOf() (+15 more)

### Community 64 - "legacyRoutes.ts"
Cohesion: 0.33
Nodes (5): HASHES, KEYS, legacyUrl(), PATHS, VALUES

### Community 65 - "sync/capture.ts"
Cohesion: 0.29
Nodes (4): captureMiddleware, ChangeListener, listeners, TABLE_KIND

### Community 66 - "topics/store.ts"
Cohesion: 0.22
Nodes (12): FOUNDATION_IDS, foundationFits(), interleaveFoundation(), SET, enabledWords(), foundationWords(), statsFor(), themeWords() (+4 more)

### Community 67 - "english.ts"
Cohesion: 0.31
Nodes (10): adjForms(), ADJS, englishWordForms(), MODALS, nounForms(), PLURALS, sForm(), shouldDouble() (+2 more)

### Community 68 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 69 - "App.tsx"
Cohesion: 0.08
Nodes (25): react-router, AddPage, BackupPage, FreeSpeakingPage, GuidePage, HangmanPage, JourneyPage, LearnPage (+17 more)

### Community 70 - "Luyện viết chữ Hán Implementation Plan"
Cohesion: 0.33
Nodes (5): Global Constraints, Luyện viết chữ Hán Implementation Plan, Review Focus, Task 1: `pickWritingRound`, Task 2: `WritingPage` + route + link

### Community 72 - "Button"
Cohesion: 0.12
Nodes (30): ApiKeysPage, DataDecksPage, Badge(), Button(), inputClass, ProgressBar(), selectClass, Variant (+22 more)

### Community 74 - "allowScripts"
Cohesion: 0.67
Nodes (3): allowScripts, esbuild@0.28.2, tesseract.js

### Community 75 - "SyncWelcome.tsx"
Cohesion: 0.13
Nodes (26): App(), SpeechPrefsSync(), setSpeechPrefs(), loadCloud(), SYNC_URL, alertText(), EmailLoginForm(), SyncInteractionDialog() (+18 more)

### Community 77 - "queue.ts"
Cohesion: 0.73
Nodes (4): buildQueue(), mixByRatio(), reinsertOffset(), spread()

## Knowledge Gaps
- **1 isolated node(s):** `./tsconfig.app.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 453 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Importers.tsx` to `types.ts`, `study/store.ts`, `ai.ts`, `data-schema.ts`, `speech.ts`, `JourneyPage.tsx`, `ladder.ts`, `importer.ts`, `HomePage.tsx`, `LibraryPage.tsx`, `BackupPage.tsx`, `LibraryPage.tsx`, `package.json`, `lib/examples.ts`, `SpeechPractice.tsx`, `spec.ts`, `validate.ts`, `HangmanPage.tsx`, `SessionPage.tsx`, `HandsFreePage.tsx`, `WordComposer.tsx`, `useStudyReminder.ts`, `ImagePicker.tsx`, `useSpeechCapture.ts`, `ActiveClock`, `chinese.ts`, `WordCard`, `OnboardingPage.tsx`, `types.ts`, `add/store.ts`, `keywords.ts`, `resilience.test.ts`, `legacyRoutes.ts`, `topics/store.ts`, `queue.ts`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `types.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12310606060606061 - nodes in this community are weakly interconnected._
- **Why does `cx()` connect `cx` to `SettingsPage.tsx`, `JourneyPage.tsx`, `ladder.ts`, `HomePage.tsx`, `BackupPage.tsx`, `Layout.tsx`, `LibraryPage.tsx`, `useSettings`, `SpeechPractice.tsx`, `InboxPanel.tsx`, `HangmanPage.tsx`, `TopicDetailPage.tsx`, `SessionPage.tsx`, `HandsFreePage.tsx`, `WordComposer.tsx`, `Importers.tsx`, `useStudyReminder.ts`, `ImagePicker.tsx`, `WritingPage.tsx`, `OnboardingPage.tsx`, `Button`, `SyncWelcome.tsx`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `study/store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11153846153846154 - nodes in this community are weakly interconnected._
- **Why does `Language` connect `types.ts` to `types.ts`, `study/store.ts`, `ai.ts`, `data-schema.ts`, `speech.ts`, `JourneyPage.tsx`, `importer.ts`, `scripts/enrich.ts`, `BackupPage.tsx`, `lib/examples.ts`, `useSettings`, `SpeechPractice.tsx`, `spec.ts`, `validate.ts`, `TopicDetailPage.tsx`, `SessionPage.tsx`, `HandsFreePage.tsx`, `WordComposer.tsx`, `Importers.tsx`, `ImagePicker.tsx`, `useSpeechCapture.ts`, `OnboardingPage.tsx`, `add/store.ts`, `keywords.ts`, `resilience.test.ts`, `topics/store.ts`, `Button`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
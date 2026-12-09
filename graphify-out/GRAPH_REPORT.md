# Graph Report - vol_app  (2026-12-09)

## Corpus Check
- 707 files · ~4,846,850 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 15 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 1787 nodes · 6189 edges · 76 communities (72 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 68 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4358ca54`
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
- manage/store.ts
- JourneyPage.tsx
- cx
- ladder.ts
- importer.ts
- backup.ts
- HomePage.tsx
- scripts/enrich.ts
- tools
- LibraryPage.tsx
- BackupPage.tsx
- OnboardingPage.tsx
- PlacementQuiz.tsx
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
- ui.tsx
- SessionPage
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
- viReading.ts
- DataDecksPage.tsx
- reminder-sw.js
- types.ts
- add/store.ts
- keywords.ts
- Rà soát câu ví dụ (cập nhật 2026-11-15)
- LookupProvider.tsx
- vercel.json
- plan.ts
- tsconfig.json
- CLAUDE.md
- dev-entrypoint.sh
- resilience.test.ts
- apiKeyCheck.ts
- comprehensible.ts
- SpeechNotice.tsx
- english.ts
- tsconfig.test.json
- App.tsx
- starter.ts
- Button
- allowScripts
- SyncWelcome.tsx
- queue.ts
- 2026-12-06-hanzi-writing-design.md

## God Nodes (most connected - your core abstractions)
1. `cx()` - 156 edges
2. `Button()` - 104 edges
3. `Card()` - 79 edges
4. `useSettings()` - 73 edges
5. `Language` - 63 edges
6. `SessionPage()` - 61 edges
7. `react` - 60 edges
8. `vitest` - 59 edges
9. `db` - 51 edges
10. `lucide-react` - 49 edges

## Surprising Connections (you probably didn't know these)
- `Task 1: Game logic` --references--> `WordCard`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/db/types.ts
- `Task 2: Hangman page and route` --references--> `isLeech()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/lib/status.ts
- `Review Focus` --references--> `useKeys()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/hooks/useKeys.ts
- `Thiết kế` --references--> `useKeys()`  [INFERRED]
  docs/superpowers/specs/2026-11-30-hangman-design.md → src/hooks/useKeys.ts
- `Task 2: Hangman page and route` --references--> `guessWord()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/features/games/hangman.ts

## Import Cycles
- 2-file cycle: `src/components/Mascot.tsx -> src/components/ui.tsx -> src/components/Mascot.tsx`

## Communities (76 total, 4 thin omitted)

### Community 0 - "TopicDetailPage.tsx"
Cohesion: 0.14
Nodes (14): errText(), initSync(), listeners, logout(), setStatus(), status, stop(), SyncDB (+6 more)

### Community 1 - "types.ts"
Cohesion: 0.17
Nodes (16): vitest, findExistingWord(), lookupWord(), clean(), shortViMeaning(), SKIP, appLevel(), cache (+8 more)

### Community 2 - "study/store.ts"
Cohesion: 0.15
Nodes (30): learn(), applyLadder(), buildSessionQueue(), byRoute(), Candidate, Due, dueCards(), enabledDeckIds() (+22 more)

### Community 3 - "dependencies"
Cohesion: 0.10
Nodes (21): dependencies, @anthropic-ai/sdk@^1.3.0, dexie@^4.4.7, dexie-cloud-addon@^4.4.16, dexie-react-hooks@^4.4.0, emojilib@^4.0.3, hanzi-writer@^3.7.3, lucide-react@^1.64.0 (+13 more)

### Community 4 - "SettingsPage.tsx"
Cohesion: 0.09
Nodes (44): newCardsForMinutes(), canSpeak(), effectiveRate(), hasVoice(), isRoboticVoice(), listVoices(), loadVoices(), matchesLanguage() (+36 more)

### Community 5 - "ai.ts"
Cohesion: 0.15
Nodes (24): @anthropic-ai/sdk, AI_PROVIDERS, AiError, AiProvider, AiSentenceInfo, aiSentenceInfo(), AiSpeakingFeedback, aiSpeakingFeedback() (+16 more)

### Community 6 - "data-schema.ts"
Cohesion: 0.11
Nodes (17): CollocationSchema, EN_LEVELS, Example, ExampleSchema, LanguageSchema, LEVEL_RANK, LevelSchema, RadicalBreakdown (+9 more)

### Community 7 - "manage/store.ts"
Cohesion: 0.24
Nodes (17): defaultDeckTitle(), defaultDeckId(), kindOf(), MoveBar(), move(), Table, useDecks(), SentenceEditor() (+9 more)

### Community 8 - "JourneyPage.tsx"
Cohesion: 0.07
Nodes (67): Mascot(), MascotName, urls, bossHp(), bossStars(), catReply(), chainQuestion(), chainStart() (+59 more)

### Community 9 - "cx"
Cohesion: 0.23
Nodes (20): ProgressCard(), DayStamp(), RankSeal(), StreakFlame(), XpBar(), cx(), Ring(), useProgress() (+12 more)

### Community 10 - "ladder.ts"
Cohesion: 0.08
Nodes (41): ts-fsrs, CardType, LadderLevel, ExerciseResult, isShortTerm(), reviewCard(), scheduler(), schedulers (+33 more)

### Community 11 - "importer.ts"
Cohesion: 0.11
Nodes (27): buildSituationCards(), buildWordCard(), companionContent(), LinkableWord, linkKeywords(), SENTENCE_PERSONAL_FIELDS, situationDeckId(), SituationFile (+19 more)

### Community 12 - "backup.ts"
Cohesion: 0.16
Nodes (16): BACKUP_FORMAT, BACKUP_VERSION, BackupFile, blobToDataUrl(), dataUrlToBlob(), DATE_KEYS, importBackup(), LOCAL_ONLY_SETTINGS (+8 more)

### Community 13 - "HomePage.tsx"
Cohesion: 0.12
Nodes (35): LevelInfo, levelInfo(), RANKS, totalXp(), XP_CORRECT, XP_WRONG, xpForLevel(), XpLog (+27 more)

### Community 14 - "scripts/enrich.ts"
Cohesion: 0.08
Nodes (46): AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, batchStates(), cachedIds(), collectBatches() (+38 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "LibraryPage.tsx"
Cohesion: 0.15
Nodes (20): DailyCounts, cardCosts(), counted(), countedMs(), DailyGoal, estimateSessionMinutes(), EXTRA_ROUND_SEC, forgetRate() (+12 more)

### Community 17 - "BackupPage.tsx"
Cohesion: 0.15
Nodes (24): useToast(), BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), chooseBackupDir(), DirHandle, filesToPrune() (+16 more)

### Community 18 - "OnboardingPage.tsx"
Cohesion: 0.07
Nodes (25): captureMiddleware, ChangeListener, listeners, onLocalChange(), TABLE_KIND, diff(), Dirty, SyncItem (+17 more)

### Community 19 - "PlacementQuiz.tsx"
Cohesion: 0.25
Nodes (9): knownBands(), pickPlacementQuestions(), PlacementWord, words, wordsInBands(), PLACEMENT_BANDS, PlacementQuiz(), chooseDistractors() (+1 more)

### Community 20 - "normalize.ts"
Cohesion: 0.18
Nodes (27): log(), readLines(), buildCedict(), buildChinese(), buildCvdictCompact(), buildEnglish(), CsvRow, cvKey() (+19 more)

### Community 21 - "LibraryPage.tsx"
Cohesion: 0.07
Nodes (57): SITUATION_TITLES, DeckScope, deckScope(), isCompanionDeck(), DeckFilter(), SelectMark(), SelectToggle(), isNewWord() (+49 more)

### Community 22 - "package.json"
Cohesion: 0.08
Nodes (35): devDependencies, csv-parse@^7.0.3, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, @tailwindcss/vite@^4.3.3, tsx@^4.23.15, @types/node@^26.6.6, @types/react@^19.3.0 (+27 more)

### Community 23 - "lib/examples.ts"
Cohesion: 0.15
Nodes (21): gatherExamples(), norm(), now, isHan(), containsEnglishWord(), englishMatchPatterns(), tokenizeEnglish(), buildSentenceIndex() (+13 more)

### Community 24 - "useSettings"
Cohesion: 0.16
Nodes (28): dexie-react-hooks, CharReading, ChineseChars(), ChineseText(), HanVietLine(), PinyinFn, RadicalChips(), TONE_CLASS (+20 more)

### Community 25 - "SpeechPractice.tsx"
Cohesion: 0.07
Nodes (60): pinyin-pro@^3.29.5, hanzi-writer, pinyin-pro, loadPinyin(), DiffView(), zhFont(), charDataLoader(), HandwritingPractice() (+52 more)

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "spec.ts"
Cohesion: 0.12
Nodes (30): WordTarget, buildSentenceSpec(), buildSpec(), buildWordSpec(), cap(), capabilities(), choice(), ChoiceOption (+22 more)

### Community 28 - "InboxPanel.tsx"
Cohesion: 0.17
Nodes (26): fake-indexeddb, Badge(), aiPatch(), AiWordInfo, emptyDraft(), prefillWord(), resolveEnglishBase(), run (+18 more)

### Community 29 - "validate.ts"
Cohesion: 0.13
Nodes (25): { ctx, zhRaw }, proposals, raws, NORMALIZED_DIR, erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence() (+17 more)

### Community 30 - "HangmanPage.tsx"
Cohesion: 0.11
Nodes (35): Task 1: Game logic, COLORS, Confetti(), allRevealed(), comboMultiplier(), guessLetter(), guessWord(), Hint (+27 more)

### Community 31 - "ui.tsx"
Cohesion: 0.09
Nodes (38): react-router, FreeSpeakingPage, MatchGamePage, PlacementPage, EmptyState(), PageHeader(), ProgressBar(), selectClass (+30 more)

### Community 32 - "SessionPage"
Cohesion: 0.16
Nodes (20): CharProgress, CharState, getCharProgress(), hanChars(), HandwritingMode, handwritingOn(), mark(), markTraced() (+12 more)

### Community 33 - "HandsFreePage.tsx"
Cohesion: 0.25
Nodes (7): HandsFreePage, FlipCard(), Item, Source, Step, STEP_LABEL, PreviewCards()

### Community 34 - "WordComposer.tsx"
Cohesion: 0.19
Nodes (14): clearComposerDraft(), ComposerDraft, loadComposerDraft(), saveComposerDraft(), ExampleOption, ImageChoice, SuggestableField, SuggestSource (+6 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "Importers.tsx"
Cohesion: 0.15
Nodes (25): lucide-react, react, ToastMessage, Card(), CaptureGuide(), Candidate, CandidateList(), inboxCount() (+17 more)

### Community 37 - "useStudyReminder.ts"
Cohesion: 0.29
Nodes (14): buildIcs(), isReminderDue(), localDayKey(), pad(), parseTime(), ReminderSettings(), toggle(), checkNow() (+6 more)

### Community 38 - "ImagePicker.tsx"
Cohesion: 0.12
Nodes (28): StoredImage(), ImageRef, ImagePicker(), KEY_HELP, PendingImage, Field(), WordEditor(), EmojiData (+20 more)

### Community 39 - "VocaMaster"
Cohesion: 0.14
Nodes (13): 10. Cấu trúc thư mục, 11. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Đồng bộ giữa các thiết bị (không bắt buộc), 6. Bắt câu (+5 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "WritingPage.tsx"
Cohesion: 0.13
Nodes (18): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Review Focus, Task 2: Hangman page and route, Task 3: Entry points, Task 4: Final check, Cách tiếp cận đã chọn, Mục đích (+10 more)

### Community 42 - "useSpeechCapture.ts"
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

### Community 46 - "chinese.ts"
Cohesion: 0.25
Nodes (13): shortMeaning(), splitKnown(), WordGloss(), applyTone(), containsChineseWord(), countHanzi(), MARK_TO_TONE, numericToMarks() (+5 more)

### Community 47 - "SyncEngine"
Cohesion: 0.16
Nodes (7): SyncKind, restore(), start(), lastTouched(), SyncEngine, device(), KindAdapter

### Community 48 - "WordCard"
Cohesion: 0.13
Nodes (20): Global Constraints, Luyện viết chữ Hán Implementation Plan, Review Focus, Task 1: `pickWritingRound`, Task 2: `WritingPage` + route + link, WordCard, exampleFor(), hanCount() (+12 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "viReading.ts"
Cohesion: 0.20
Nodes (12): FINAL_VI, FINALS, INITIAL_VI, INITIALS, MARK, PALATAL, placeTone(), RETROFLEX (+4 more)

### Community 51 - "DataDecksPage.tsx"
Cohesion: 0.15
Nodes (27): LangMark(), deckTitle(), importSituations(), importWordDeck(), loadManifest(), setDeckEnabled(), wordDeckId(), renameDeck() (+19 more)

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - "types.ts"
Cohesion: 0.14
Nodes (20): dexie, NEW_STUDY_STATE, VocaDB, Fetcher, Deck, Dialogue, DialogueLine, ReviewLog (+12 more)

### Community 54 - "add/store.ts"
Cohesion: 0.18
Nodes (21): db, Register, SentenceSource, enrichWordWithAi(), addInboxSentence(), approveSentence(), deleteSentence(), ensureDeck() (+13 more)

### Community 55 - "keywords.ts"
Cohesion: 0.36
Nodes (5): Highlighted(), SentenceKeyword, escapeRegExp(), Span, splitBySpans()

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 57 - "LookupProvider.tsx"
Cohesion: 0.29
Nodes (10): DeckSelect(), deckTitleOf(), ensureDefaultDeck(), readLast(), useDeckChoice(), userWordDeck(), LookupResult, LookupContext (+2 more)

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 59 - "plan.ts"
Cohesion: 0.39
Nodes (5): ManifestDeck, levelLadder(), ORDER, starterPlan(), decks

### Community 63 - "resilience.test.ts"
Cohesion: 0.13
Nodes (17): food, ACTIVE_SESSION_KEY, chain, clearActiveSession(), dayOf(), enqueue(), loadActiveSession(), peekActiveSession() (+9 more)

### Community 64 - "apiKeyCheck.ts"
Cohesion: 0.32
Nodes (5): InlineImageKey(), submit(), checkApiKey(), KeyName, LABEL

### Community 65 - "comprehensible.ts"
Cohesion: 0.50
Nodes (6): coveredByKnown(), easiest(), isComprehensible(), known, unknownWords(), exampleForWord()

### Community 66 - "SpeechNotice.tsx"
Cohesion: 0.60
Nodes (5): HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice()

### Community 67 - "english.ts"
Cohesion: 0.27
Nodes (11): adjForms(), ADJS, englishWordForms(), MODALS, nounForms(), PLURALS, sForm(), shouldDouble() (+3 more)

### Community 68 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 69 - "App.tsx"
Cohesion: 0.07
Nodes (28): AddPage, App(), BackupPage, DataDecksPage, GuidePage, HangmanPage, JourneyPage, LearnPage (+20 more)

### Community 70 - "starter.ts"
Cohesion: 0.50
Nodes (3): RANK, starterRank(), ZH_STARTER

### Community 72 - "Button"
Cohesion: 0.15
Nodes (18): ApiKeysPage, Button(), inputClass, saveSettings(), ApiKeysPage(), DefaultModel(), GROUP, KeyField() (+10 more)

### Community 74 - "allowScripts"
Cohesion: 0.67
Nodes (3): allowScripts, esbuild@0.28.2, tesseract.js

### Community 75 - "SyncWelcome.tsx"
Cohesion: 0.15
Nodes (27): Brand(), Layout(), NAV, SideLink(), AutoBackupBanner(), AutoBackupState, BackupNudge(), snoozed() (+19 more)

### Community 77 - "queue.ts"
Cohesion: 0.73
Nodes (4): buildQueue(), mixByRatio(), reinsertOffset(), spread()

## Knowledge Gaps
- **1 isolated node(s):** `./tsconfig.app.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 461 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cx()` connect `cx` to `SettingsPage.tsx`, `manage/store.ts`, `JourneyPage.tsx`, `ladder.ts`, `HomePage.tsx`, `BackupPage.tsx`, `LibraryPage.tsx`, `useSettings`, `SpeechPractice.tsx`, `InboxPanel.tsx`, `HangmanPage.tsx`, `ui.tsx`, `SessionPage`, `HandsFreePage.tsx`, `WordComposer.tsx`, `Importers.tsx`, `useStudyReminder.ts`, `ImagePicker.tsx`, `chinese.ts`, `WordCard`, `DataDecksPage.tsx`, `LookupProvider.tsx`, `apiKeyCheck.ts`, `SpeechNotice.tsx`, `Button`, `SyncWelcome.tsx`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `TopicDetailPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1368421052631579 - nodes in this community are weakly interconnected._
- **Why does `Language` connect `types.ts` to `types.ts`, `study/store.ts`, `SettingsPage.tsx`, `ai.ts`, `data-schema.ts`, `manage/store.ts`, `ladder.ts`, `importer.ts`, `backup.ts`, `scripts/enrich.ts`, `LibraryPage.tsx`, `lib/examples.ts`, `useSettings`, `SpeechPractice.tsx`, `spec.ts`, `InboxPanel.tsx`, `validate.ts`, `HangmanPage.tsx`, `ui.tsx`, `HandsFreePage.tsx`, `WordComposer.tsx`, `Importers.tsx`, `useSpeechCapture.ts`, `DataDecksPage.tsx`, `add/store.ts`, `keywords.ts`, `LookupProvider.tsx`, `plan.ts`, `comprehensible.ts`, `SpeechNotice.tsx`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Should `study/store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14583333333333334 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Importers.tsx` to `dependencies`, `SettingsPage.tsx`, `manage/store.ts`, `JourneyPage.tsx`, `ladder.ts`, `HomePage.tsx`, `BackupPage.tsx`, `PlacementQuiz.tsx`, `LibraryPage.tsx`, `package.json`, `useSettings`, `SpeechPractice.tsx`, `InboxPanel.tsx`, `HangmanPage.tsx`, `ui.tsx`, `HandsFreePage.tsx`, `WordComposer.tsx`, `useStudyReminder.ts`, `ImagePicker.tsx`, `useSpeechCapture.ts`, `ActiveClock`, `WordCard`, `DataDecksPage.tsx`, `LookupProvider.tsx`, `SpeechNotice.tsx`, `App.tsx`, `Button`, `SyncWelcome.tsx`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
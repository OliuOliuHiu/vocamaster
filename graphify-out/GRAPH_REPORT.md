# Graph Report - vol_app  (2026-12-02)

## Corpus Check
- 696 files · ~4,836,949 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 15 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 1662 nodes · 5742 edges · 67 communities (64 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 62 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a46fce83`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Button
- prefill.ts
- study/store.ts
- dependencies
- HandsFreePage.tsx
- ImagePicker.tsx
- DataDecksPage.tsx
- cx
- InboxPanel.tsx
- data-schema.ts
- validate.ts
- db
- PageHeader
- StatsPage.tsx
- resilience.test.ts
- tools
- time.ts
- BackupPage.tsx
- OnboardingPage.tsx
- chinese.ts
- normalize.ts
- images.ts
- package.json
- lib/examples.ts
- SpeechPractice.tsx
- cx
- compilerOptions
- spec.ts
- english.ts
- vite.config.ts
- comprehensible.ts
- Review Focus
- SessionPage
- importer.ts
- TopicDetailPage.tsx
- compilerOptions
- Language
- WordComposer.tsx
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- App.tsx
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- engine.ts
- Button
- extras
- Layout.tsx
- Card
- reminder-sw.js
- types.ts
- WordComposer.tsx
- Rà soát câu ví dụ (cập nhật 2026-11-15)
- vercel.json
- update.test.ts
- tsconfig.json
- CLAUDE.md
- dev-entrypoint.sh
- useStudyReminder.ts
- ladder.ts
- SettingsPage.tsx
- LearnPage.tsx
- plan.ts
- tsconfig.test.json
- legacyRoutes.ts
- package.json
- queue.ts

## God Nodes (most connected - your core abstractions)
1. `cx()` - 147 edges
2. `Button()` - 98 edges
3. `Card()` - 78 edges
4. `Language` - 71 edges
5. `useSettings()` - 71 edges
6. `SessionPage()` - 61 edges
7. `react` - 59 edges
8. `vitest` - 55 edges
9. `db` - 51 edges
10. `lucide-react` - 50 edges

## Surprising Connections (you probably didn't know these)
- `Task 1: Game logic` --references--> `WordCard`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/db/types.ts
- `Task 2: Hangman page and route` --references--> `pickRound()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/features/games/hangman.ts
- `Task 2: Hangman page and route` --references--> `guessWord()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/features/games/hangman.ts
- `Hangman ("Mèo leo thang") Implementation Plan` --references--> `practiceHref()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/features/study/items.ts
- `Cách tiếp cận đã chọn` --references--> `practiceHref()`  [INFERRED]
  docs/superpowers/specs/2026-11-30-hangman-design.md → src/features/study/items.ts

## Import Cycles
- None detected.

## Communities (67 total, 3 thin omitted)

### Community 0 - "Button"
Cohesion: 0.22
Nodes (15): loadCloud(), SYNC_URL, Shell(), useSyncNudge(), useWelcomeGate(), Cloud, markWelcomeDone(), NOT_LOADED (+7 more)

### Community 1 - "prefill.ts"
Cohesion: 0.12
Nodes (27): vitest, aiPatch(), AiWordInfo, emptyDraft(), prefillWord(), resolveEnglishBase(), run, swimming (+19 more)

### Community 2 - "study/store.ts"
Cohesion: 0.13
Nodes (31): LadderLevel, LadderResult, RANK, starterRank(), ZH_STARTER, AnswerOutcome, buildSessionQueue(), byRoute() (+23 more)

### Community 3 - "dependencies"
Cohesion: 0.11
Nodes (18): dependencies, @anthropic-ai/sdk@^1.3.0, dexie@^4.4.7, dexie-cloud-addon@^4.4.16, dexie-react-hooks@^4.4.0, hanzi-writer@^3.7.3, lucide-react@^1.64.0, pinyin-pro@^3.29.5 (+10 more)

### Community 4 - "HandsFreePage.tsx"
Cohesion: 0.15
Nodes (29): HandsFreePage, canSpeak(), effectiveRate(), hasVoice(), isRoboticVoice(), listVoices(), loadVoices(), matchesLanguage() (+21 more)

### Community 5 - "ImagePicker.tsx"
Cohesion: 0.11
Nodes (31): emojilib@^4.0.3, emojilib, ImageRef, ImagePicker(), KEY_HELP, PendingImage, updateWord(), Field() (+23 more)

### Community 6 - "DataDecksPage.tsx"
Cohesion: 0.11
Nodes (37): PlacementPage, LangMark(), ProgressBar(), deckTitle(), importWordDeck(), loadManifest(), Manifest, setDeckEnabled() (+29 more)

### Community 7 - "cx"
Cohesion: 0.11
Nodes (26): AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, batchStates(), collectBatches(), confirm() (+18 more)

### Community 8 - "InboxPanel.tsx"
Cohesion: 0.16
Nodes (23): @anthropic-ai/sdk, deleteSentence(), knownWordsIn(), InboxPanel(), InboxSentence(), InboxWord(), KeywordPreview, makeWordDraft() (+15 more)

### Community 9 - "data-schema.ts"
Cohesion: 0.09
Nodes (22): zod@^4.6.7, zod, TatoebaData, CollocationSchema, EN_LEVELS, Example, ExampleSchema, LanguageSchema (+14 more)

### Community 10 - "validate.ts"
Cohesion: 0.10
Nodes (35): { ctx, zhRaw }, proposals, raws, cachedIds(), download(), main(), Source, SOURCES (+27 more)

### Community 11 - "db"
Cohesion: 0.25
Nodes (18): db, defaultDeckTitle(), defaultDeckId(), kindOf(), MoveBar(), move(), Table, useDecks() (+10 more)

### Community 12 - "PageHeader"
Cohesion: 0.16
Nodes (20): Task 2: Hangman page and route, Cách tiếp cận đã chọn, Mục đích, Thiết kế, Thiết kế: game Hangman tiếng Anh ("Mèo leo thang"), Để người làm tự quyết, EmptyState(), PageHeader() (+12 more)

### Community 13 - "StatsPage.tsx"
Cohesion: 0.07
Nodes (55): StatsPage, ProgressCard(), DayStamp(), RankSeal(), StreakFlame(), XpBar(), Ring(), DeckScope (+47 more)

### Community 14 - "resilience.test.ts"
Cohesion: 0.11
Nodes (21): QueueItem, food, put(), ACTIVE_SESSION_KEY, chain, clearActiveSession(), dayOf(), enqueue() (+13 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "time.ts"
Cohesion: 0.16
Nodes (19): DailyCounts, cardCosts(), counted(), countedMs(), DailyGoal, estimateSessionMinutes(), EXTRA_ROUND_SEC, forgetRate() (+11 more)

### Community 17 - "BackupPage.tsx"
Cohesion: 0.09
Nodes (41): useToast(), BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), chooseBackupDir(), DirHandle, filesToPrune() (+33 more)

### Community 18 - "OnboardingPage.tsx"
Cohesion: 0.10
Nodes (17): diff(), ADAPTERS, Card, cardPersonal(), deckAdapter, DEVICE_ONLY_APP, imageAdapter, isEmpty() (+9 more)

### Community 19 - "chinese.ts"
Cohesion: 0.32
Nodes (11): check(), applyTone(), containsChineseWord(), countHanzi(), MARK_TO_TONE, numericToMarks(), segmentChinese(), splitTone() (+3 more)

### Community 20 - "normalize.ts"
Cohesion: 0.15
Nodes (32): log(), readLines(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin(), syllablesInSentence(), buildCandidates() (+24 more)

### Community 21 - "images.ts"
Cohesion: 0.13
Nodes (34): Task 1: Game logic, COLORS, Confetti(), allRevealed(), comboMultiplier(), guessLetter(), guessWord(), Hint (+26 more)

### Community 22 - "package.json"
Cohesion: 0.13
Nodes (15): devDependencies, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, @types/node@^26.6.6, @types/react@^19.3.0, @types/react-dom@^19.3.0, typescript@^7.0.2, unbzip2-stream@^1.4.3 (+7 more)

### Community 23 - "lib/examples.ts"
Cohesion: 0.15
Nodes (20): gatherExamples(), norm(), now, isHan(), tokenizeEnglish(), buildSentenceIndex(), ExampleCandidate, findSentencesWithWord() (+12 more)

### Community 24 - "SpeechPractice.tsx"
Cohesion: 0.07
Nodes (46): applyHintCap(), bestOfAlternatives(), CharPinyin, chineseNumber(), EN_ONES, EN_TENS, englishNumberWords(), NO_APOSTROPHE (+38 more)

### Community 25 - "cx"
Cohesion: 0.05
Nodes (109): dexie-react-hooks, hanzi-writer, react, react-router, ApiKeysPage, CharReading, ChineseChars(), ChineseText() (+101 more)

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "spec.ts"
Cohesion: 0.11
Nodes (30): WordTarget, chooseDistractors(), DistractorCandidate, shuffle(), buildSentenceSpec(), buildSpec(), buildWordSpec(), cap() (+22 more)

### Community 28 - "english.ts"
Cohesion: 0.24
Nodes (13): adjForms(), ADJS, containsEnglishWord(), englishMatchPatterns(), englishWordForms(), MODALS, nounForms(), PLURALS (+5 more)

### Community 29 - "vite.config.ts"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 30 - "comprehensible.ts"
Cohesion: 0.36
Nodes (9): companionContent(), refreshCompanions(), coveredByKnown(), easiest(), isComprehensible(), known, unknownWords(), ensureCompanionSentence() (+1 more)

### Community 31 - "Review Focus"
Cohesion: 0.40
Nodes (4): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Review Focus, Task 4: Final check

### Community 32 - "SessionPage"
Cohesion: 0.12
Nodes (32): HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice(), learn(), CharProgress, CharState (+24 more)

### Community 33 - "importer.ts"
Cohesion: 0.18
Nodes (17): pinyin-pro, buildSituationCards(), buildWordCard(), LinkableWord, linkKeywords(), SENTENCE_PERSONAL_FIELDS, situationDeckId(), SituationFile (+9 more)

### Community 34 - "TopicDetailPage.tsx"
Cohesion: 0.14
Nodes (27): ts-fsrs, isNewWord(), isStudyable(), foundationFits(), topicSessionHref(), enabledWords(), foundationWords(), statsFor() (+19 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "Language"
Cohesion: 0.22
Nodes (10): ManifestDeck, LookupResult, levelLadder(), ORDER, starterPlan(), decks, Props, BaseProps (+2 more)

### Community 38 - "WordComposer.tsx"
Cohesion: 0.14
Nodes (22): Highlighted(), NEW_STUDY_STATE, Register, SentenceKeyword, addInboxSentence(), approveSentence(), ensureDeck(), refreshCount() (+14 more)

### Community 39 - "VocaMaster"
Cohesion: 0.14
Nodes (13): 10. Cấu trúc thư mục, 11. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Đồng bộ giữa các thiết bị (không bắt buộc), 6. Bắt câu (+5 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 42 - "App.tsx"
Cohesion: 0.10
Nodes (21): AddPage, App(), BackupPage, DataDecksPage, DialoguePage, DialoguesPage, FreeSpeakingPage, HangmanPage (+13 more)

### Community 43 - "ActiveClock"
Cohesion: 0.26
Nodes (4): ActiveClock, ACTIVITY, IDLE_GAP_MS, clockAt()

### Community 44 - "Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)"
Cohesion: 0.18
Nodes (10): EN A2 (20/1411), EN B1 (20/2445), EN B2 (20/2778), EN C1 (20/1064), Mẫu kiểm tra thủ công (20 mục/cấp, seed 42), ZH HSK1 (20/508), ZH HSK2 (20/752), ZH HSK3 (20/955) (+2 more)

### Community 45 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, data:enrich, data:fetch, data:normalize, data:validate, dev, preview (+3 more)

### Community 47 - "engine.ts"
Cohesion: 0.09
Nodes (19): SyncKind, errText(), initSync(), listeners, logout(), restore(), setStatus(), start() (+11 more)

### Community 48 - "Button"
Cohesion: 0.36
Nodes (9): Button(), alertText(), EmailLoginForm(), SyncInteractionDialog(), TITLES, PHASE_LABEL, SyncPanel(), SyncWelcome() (+1 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "Layout.tsx"
Cohesion: 0.24
Nodes (13): Brand(), Layout(), NAV, SideLink(), shouldNudgeBackup(), AutoBackupBanner(), AutoBackupState, BackupNudge() (+5 more)

### Community 51 - "Card"
Cohesion: 0.13
Nodes (22): lucide-react, GuidePage, SourcesPage, ToastMessage, Card(), CaptureGuide(), BulkWords(), Candidate (+14 more)

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - "types.ts"
Cohesion: 0.10
Nodes (30): dexie, VocaDB, Fetcher, Deck, Dialogue, DialogueLine, ReviewLog, SentenceCard (+22 more)

### Community 55 - "WordComposer.tsx"
Cohesion: 0.18
Nodes (20): DeckSelect(), deckTitleOf(), ensureDefaultDeck(), readLast(), useDeckChoice(), clearComposerDraft(), ComposerDraft, loadComposerDraft() (+12 more)

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 59 - "update.test.ts"
Cohesion: 0.22
Nodes (9): fake-indexeddb, A, apple(), B, importWith(), meta, P, pear() (+1 more)

### Community 63 - "useStudyReminder.ts"
Cohesion: 0.29
Nodes (14): buildIcs(), isReminderDue(), localDayKey(), pad(), parseTime(), ReminderSettings(), toggle(), checkNow() (+6 more)

### Community 64 - "ladder.ts"
Cohesion: 0.09
Nodes (28): CardType, ExerciseResult, isShortTerm(), reviewCard(), scheduler(), schedulers, AnswerSignal, applyLadder() (+20 more)

### Community 65 - "SettingsPage.tsx"
Cohesion: 0.16
Nodes (20): newCardsForMinutes(), applyTheme(), getTheme(), media(), Theme, watchSystemTheme(), Fold(), Group() (+12 more)

### Community 66 - "LearnPage.tsx"
Cohesion: 0.10
Nodes (28): Task 3: Entry points, Kbd(), Outcome, TopicBanner(), TopicScope, parseTopicScope(), topicDetailHref(), THEME_OVERRIDES (+20 more)

### Community 67 - "plan.ts"
Cohesion: 0.26
Nodes (12): SentenceSource, findExistingWordOrLemma(), addCaptured(), QuickAdd(), bookmarkletCode(), captureLanguage(), cleanCaptured(), isSingleWord() (+4 more)

### Community 68 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 69 - "legacyRoutes.ts"
Cohesion: 0.27
Nodes (7): NotFoundPage, HASHES, KEYS, legacyUrl(), PATHS, VALUES, NotFoundPage()

### Community 71 - "package.json"
Cohesion: 0.14
Nodes (13): allowScripts, esbuild@0.28.2, tesseract.js, csv-parse@^7.0.3, tsx@^4.23.15, @types/unbzip2-stream@^1.4.3, name, private (+5 more)

### Community 75 - "queue.ts"
Cohesion: 0.73
Nodes (4): buildQueue(), mixByRatio(), reinsertOffset(), spread()

## Knowledge Gaps
- **1 isolated node(s):** `./tsconfig.app.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 426 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Language` connect `Language` to `prefill.ts`, `study/store.ts`, `HandsFreePage.tsx`, `ImagePicker.tsx`, `DataDecksPage.tsx`, `cx`, `InboxPanel.tsx`, `data-schema.ts`, `validate.ts`, `db`, `PageHeader`, `BackupPage.tsx`, `lib/examples.ts`, `SpeechPractice.tsx`, `cx`, `spec.ts`, `comprehensible.ts`, `SessionPage`, `importer.ts`, `TopicDetailPage.tsx`, `WordComposer.tsx`, `Card`, `types.ts`, `WordComposer.tsx`, `SettingsPage.tsx`, `LearnPage.tsx`, `plan.ts`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `prefill.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11932773109243698 - nodes in this community are weakly interconnected._
- **Why does `cx()` connect `cx` to `HandsFreePage.tsx`, `ImagePicker.tsx`, `DataDecksPage.tsx`, `InboxPanel.tsx`, `db`, `PageHeader`, `StatsPage.tsx`, `BackupPage.tsx`, `images.ts`, `SpeechPractice.tsx`, `SessionPage`, `TopicDetailPage.tsx`, `WordComposer.tsx`, `Button`, `Layout.tsx`, `Card`, `WordComposer.tsx`, `useStudyReminder.ts`, `ladder.ts`, `SettingsPage.tsx`, `LearnPage.tsx`, `plan.ts`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `study/store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13012477718360071 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `prefill.ts` to `study/store.ts`, `HandsFreePage.tsx`, `ImagePicker.tsx`, `DataDecksPage.tsx`, `db`, `StatsPage.tsx`, `resilience.test.ts`, `time.ts`, `BackupPage.tsx`, `chinese.ts`, `normalize.ts`, `images.ts`, `package.json`, `lib/examples.ts`, `SpeechPractice.tsx`, `cx`, `spec.ts`, `english.ts`, `comprehensible.ts`, `SessionPage`, `importer.ts`, `TopicDetailPage.tsx`, `Language`, `WordComposer.tsx`, `ActiveClock`, `Card`, `types.ts`, `WordComposer.tsx`, `update.test.ts`, `useStudyReminder.ts`, `ladder.ts`, `LearnPage.tsx`, `plan.ts`, `legacyRoutes.ts`, `package.json`, `queue.ts`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
# Graph Report - vol_app  (2026-11-30)

## Corpus Check
- 675 files · ~4,819,695 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 15 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 1462 nodes · 5087 edges · 68 communities (64 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 27 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `120cc4ed`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- TopicDetailPage.tsx
- prefill.ts
- study/store.ts
- dependencies
- SettingsPage.tsx
- images.ts
- data-schema.ts
- score.ts
- InboxPanel.tsx
- hangman.ts
- validate.ts
- types.ts
- scripts/enrich.ts
- StatsPage.tsx
- SessionPage.tsx
- tools
- silence.ts
- backup.ts
- db.ts
- check
- normalize.ts
- WordCard
- package.json
- lib/examples.ts
- cx
- Exercises.tsx
- compilerOptions
- spec.ts
- db
- vite.config.ts
- cx
- queue.ts
- App.tsx
- package.json
- findKeywordSpan
- compilerOptions
- resume.ts
- SessionPage.tsx
- add/store.ts
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- PlacementQuiz.tsx
- ui.tsx
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- TopicDetailPage.tsx
- time.ts
- useStudyReminder.ts
- extras
- tsconfig.test.json
- comprehensible.ts
- reminder-sw.js
- themes.ts
- react
- useSettings
- Rà soát câu ví dụ (cập nhật 2026-11-15)
- MatchGamePage.tsx
- vercel.json
- vitest
- tsconfig.json
- CLAUDE.md
- dev-entrypoint.sh
- english.ts
- ladder.ts
- items.ts
- LearnPage.tsx
- deckScope.ts

## God Nodes (most connected - your core abstractions)
1. `cx()` - 134 edges
2. `Button()` - 87 edges
3. `Card()` - 82 edges
4. `useSettings()` - 70 edges
5. `Language` - 68 edges
6. `SessionPage()` - 60 edges
7. `react` - 54 edges
8. `vitest` - 48 edges
9. `db` - 47 edges
10. `lucide-react` - 47 edges

## Surprising Connections (you probably didn't know these)
- `BatchJob` --references--> `Language`  [EXTRACTED]
  scripts/enrich.ts → src/lib/data-schema.ts
- `TatoebaData` --references--> `TatoebaSentence`  [EXTRACTED]
  scripts/normalize.ts → src/lib/data-schema.ts
- `buildChinese()` --calls--> `shortViMeaning()`  [EXTRACTED]
  scripts/normalize.ts → src/lib/cvdict.ts
- `main()` --calls--> `sentenceLength()`  [EXTRACTED]
  scripts/validate.ts → src/lib/examples.ts
- `main()` --calls--> `levelRank()`  [EXTRACTED]
  scripts/enrich.ts → src/lib/data-schema.ts

## Import Cycles
- None detected.

## Communities (68 total, 4 thin omitted)

### Community 0 - "TopicDetailPage.tsx"
Cohesion: 0.12
Nodes (29): LibraryPage, EmptyState(), topicSessionHref(), isThemeId(), posLabel(), ZH_POS, CardStatus, isLeech() (+21 more)

### Community 1 - "prefill.ts"
Cohesion: 0.13
Nodes (31): DeckSelect(), deckTitleOf(), ensureDefaultDeck(), useDeckChoice(), emptyDraft(), prefillWord(), findExistingWord(), loadTatoebaIndex() (+23 more)

### Community 2 - "study/store.ts"
Cohesion: 0.20
Nodes (23): buildSessionQueue(), Candidate, Due, dueCards(), enabledDeckIds(), Fresh, getDailyCounts(), inScope() (+15 more)

### Community 3 - "dependencies"
Cohesion: 0.11
Nodes (18): dependencies, @anthropic-ai/sdk@^1.3.0, dexie@^4.4.7, dexie-react-hooks@^4.4.0, emojilib@^4.0.3, hanzi-writer@^3.7.3, lucide-react@^1.64.0, react@^19.3.1 (+10 more)

### Community 4 - "SettingsPage.tsx"
Cohesion: 0.14
Nodes (30): FlipCard(), canSpeak(), effectiveRate(), hasVoice(), isRoboticVoice(), listVoices(), loadVoices(), matchesLanguage() (+22 more)

### Community 5 - "images.ts"
Cohesion: 0.14
Nodes (24): StoredImage(), ImageRef, ImageChoice, ImagePicker(), PendingImage, EmojiData, loadEmojiData(), STOP (+16 more)

### Community 6 - "data-schema.ts"
Cohesion: 0.11
Nodes (18): zod@^4.6.7, zod, CollocationSchema, EN_LEVELS, ExampleSchema, LanguageSchema, LEVEL_RANK, LevelSchema (+10 more)

### Community 7 - "score.ts"
Cohesion: 0.17
Nodes (23): applyHintCap(), bestOfAlternatives(), CharPinyin, chineseNumber(), EN_ONES, EN_TENS, englishNumberWords(), NO_APOSTROPHE (+15 more)

### Community 8 - "InboxPanel.tsx"
Cohesion: 0.19
Nodes (19): @anthropic-ai/sdk, deleteSentence(), knownWordsIn(), InboxPanel(), InboxSentence(), makeWordDraft(), tokensOf(), AiError (+11 more)

### Community 9 - "hangman.ts"
Cohesion: 0.12
Nodes (32): COLORS, Confetti(), allRevealed(), comboMultiplier(), guessLetter(), guessWord(), Hint, HINT_COST (+24 more)

### Community 10 - "validate.ts"
Cohesion: 0.10
Nodes (26): { ctx, zhRaw }, proposals, raws, download(), main(), Source, SOURCES, ensureDir() (+18 more)

### Community 11 - "types.ts"
Cohesion: 0.22
Nodes (14): dexie, fake-indexeddb, db, VocaDB, Deck, Dialogue, DialogueLine, Setting (+6 more)

### Community 12 - "scripts/enrich.ts"
Cohesion: 0.10
Nodes (34): AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, batchStates(), cachedIds(), collectBatches() (+26 more)

### Community 13 - "StatsPage.tsx"
Cohesion: 0.07
Nodes (66): Brand(), Layout(), NAV, ProgressCard(), SideLink(), DayStamp(), RankSeal(), StreakFlame() (+58 more)

### Community 14 - "SessionPage.tsx"
Cohesion: 0.14
Nodes (21): CardType, QueueItem, food, ACTIVE_SESSION_KEY, chain, clearActiveSession(), dayOf(), enqueue() (+13 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "silence.ts"
Cohesion: 0.38
Nodes (4): createSilenceDetector(), SilenceEvent, SilenceOptions, run()

### Community 17 - "backup.ts"
Cohesion: 0.09
Nodes (39): useToast(), BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), chooseBackupDir(), DirHandle, filesToPrune() (+31 more)

### Community 18 - "db.ts"
Cohesion: 0.06
Nodes (60): DataDecksPage, OnboardingPage, buildSituationCards(), buildWordCard(), companionContent(), LinkableWord, linkKeywords(), NEW_STUDY_STATE (+52 more)

### Community 19 - "check"
Cohesion: 0.32
Nodes (11): pinyin-pro@^3.29.5, pinyin-pro, erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin(), syllablesInSentence() (+3 more)

### Community 20 - "normalize.ts"
Cohesion: 0.17
Nodes (28): log(), readLines(), ROOT, buildCedict(), buildChinese(), buildCvdictCompact(), buildEnglish(), CsvRow (+20 more)

### Community 21 - "WordCard"
Cohesion: 0.16
Nodes (14): SentenceCard, StudyState, WordCard, PlacementOutcome, Question, ChoiceSpec, IntroSpec, SpecContext (+6 more)

### Community 22 - "package.json"
Cohesion: 0.12
Nodes (17): devDependencies, csv-parse@^7.0.3, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, @types/node@^26.6.6, @types/react@^19.3.0, @types/react-dom@^19.3.0, typescript@^7.0.2 (+9 more)

### Community 23 - "lib/examples.ts"
Cohesion: 0.14
Nodes (22): applyTone(), containsChineseWord(), countHanzi(), isHan(), MARK_TO_TONE, numericToMarks(), segmentChinese(), splitTone() (+14 more)

### Community 24 - "cx"
Cohesion: 0.12
Nodes (29): CopybookWord(), GridCell(), HanziGrid(), isHan(), LangMark(), Badge(), cx(), CardHeader() (+21 more)

### Community 25 - "Exercises.tsx"
Cohesion: 0.17
Nodes (29): DiffView(), zhFont(), Button(), StickyActions(), CustomExample(), InboxWord(), HandwritingPractice(), WritingQuiz() (+21 more)

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "spec.ts"
Cohesion: 0.17
Nodes (22): WordTarget, buildSentenceSpec(), buildSpec(), buildWordSpec(), cap(), capabilities(), choice(), ChoiceOption (+14 more)

### Community 28 - "db"
Cohesion: 0.31
Nodes (13): SentenceEditor(), deleteDeck(), deleteSentenceCard(), deleteWord(), moveToDeck(), resetProgress(), draft, updateSentence() (+5 more)

### Community 29 - "vite.config.ts"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 30 - "cx"
Cohesion: 0.17
Nodes (21): Card(), CaptureGuide(), BulkWords(), Candidate, CandidateList(), inboxCount(), OCR_LANGS, OcrImport() (+13 more)

### Community 31 - "queue.ts"
Cohesion: 0.73
Nodes (4): buildQueue(), mixByRatio(), reinsertOffset(), spread()

### Community 32 - "App.tsx"
Cohesion: 0.11
Nodes (17): AddPage, App(), BackupPage, DialoguePage, FreeSpeakingPage, HandsFreePage, HangmanPage, NotFoundPage (+9 more)

### Community 33 - "package.json"
Cohesion: 0.17
Nodes (11): allowScripts, esbuild@0.28.2, tesseract.js, tsx@^4.23.15, @types/unbzip2-stream@^1.4.3, name, private, type (+3 more)

### Community 34 - "findKeywordSpan"
Cohesion: 0.18
Nodes (12): Highlighted(), SentenceKeyword, ExampleOption, gatherExamples(), norm(), now, rankExamples(), SentenceIndex (+4 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "resume.ts"
Cohesion: 0.33
Nodes (7): hanzi-writer, charDataLoader(), loadWriter(), strokeColors(), StrokeOrder(), WriterCtor, WritingResult

### Community 37 - "SessionPage.tsx"
Cohesion: 0.09
Nodes (39): HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice(), learn(), CharProgress, CharState (+31 more)

### Community 38 - "add/store.ts"
Cohesion: 0.22
Nodes (16): defaultDeckTitle(), relinkSentences(), Register, SentenceSource, addInboxSentence(), approveSentence(), ensureDeck(), refreshCount() (+8 more)

### Community 39 - "VocaMaster"
Cohesion: 0.15
Nodes (12): 10. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Bắt câu, 6. Build và deploy, 7. Thử trên điện thoại qua mạng LAN (HTTPS) (+4 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "PlacementQuiz.tsx"
Cohesion: 0.28
Nodes (9): knownBands(), pickPlacementQuestions(), PlacementWord, words, wordsInBands(), PlacementQuiz(), chooseDistractors(), DistractorCandidate (+1 more)

### Community 42 - "ui.tsx"
Cohesion: 0.11
Nodes (24): lucide-react, react-router, ApiKeysPage, DialoguesPage, GuidePage, PlacementPage, SourcesPage, ToastMessage (+16 more)

### Community 43 - "ActiveClock"
Cohesion: 0.26
Nodes (4): ActiveClock, ACTIVITY, IDLE_GAP_MS, clockAt()

### Community 44 - "Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)"
Cohesion: 0.18
Nodes (10): EN A2 (20/1411), EN B1 (20/2445), EN B2 (20/2778), EN C1 (20/1064), Mẫu kiểm tra thủ công (20 mục/cấp, seed 42), ZH HSK1 (20/508), ZH HSK2 (20/752), ZH HSK3 (20/955) (+2 more)

### Community 45 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, data:enrich, data:fetch, data:normalize, data:validate, dev, preview (+3 more)

### Community 46 - "TopicDetailPage.tsx"
Cohesion: 0.19
Nodes (14): isNewWord(), isStudyable(), FOUNDATION_IDS, foundationFits(), interleaveFoundation(), SET, enabledWords(), foundationWords() (+6 more)

### Community 47 - "time.ts"
Cohesion: 0.15
Nodes (20): DailyCounts, cardCosts(), counted(), countedMs(), DailyGoal, estimateSessionMinutes(), EXTRA_ROUND_SEC, forgetRate() (+12 more)

### Community 48 - "useStudyReminder.ts"
Cohesion: 0.29
Nodes (14): buildIcs(), isReminderDue(), localDayKey(), pad(), parseTime(), ReminderSettings(), toggle(), checkNow() (+6 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 51 - "comprehensible.ts"
Cohesion: 0.44
Nodes (7): coveredByKnown(), easiest(), isComprehensible(), known, unknownWords(), ensureCompanionSentence(), exampleForWord()

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - "themes.ts"
Cohesion: 0.22
Nodes (11): THEME_OVERRIDES, ThemeStats, LABEL_THEME, byId, data, FILES, Theme, THEME_IDS (+3 more)

### Community 54 - "react"
Cohesion: 0.16
Nodes (21): react, newCardsForMinutes(), TopicChoice, AppSettings, emit(), listeners, optimistic, saveSettings() (+13 more)

### Community 55 - "useSettings"
Cohesion: 0.18
Nodes (24): dexie-react-hooks, CharReading, ChineseChars(), ChineseText(), HanVietLine(), loadPinyin(), PinyinFn, RadicalChips() (+16 more)

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 57 - "MatchGamePage.tsx"
Cohesion: 0.30
Nodes (10): MatchGamePage, useDefaultLanguage(), playCorrect(), playLevelUp(), playWrong(), tone(), bestTimes(), MatchGamePage() (+2 more)

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 59 - "vitest"
Cohesion: 0.14
Nodes (11): vitest, RANK, starterRank(), ZH_STARTER, byRoute(), defaultLanguage(), HASHES, KEYS (+3 more)

### Community 63 - "english.ts"
Cohesion: 0.24
Nodes (14): adjForms(), ADJS, containsEnglishWord(), englishLemmaCandidates(), englishMatchPatterns(), englishWordForms(), nounForms(), PLURALS (+6 more)

### Community 64 - "ladder.ts"
Cohesion: 0.11
Nodes (22): LadderLevel, ExerciseResult, AnswerSignal, applyLadder(), availableExercises(), CardCapabilities, EXERCISE_LABEL, ExerciseKind (+14 more)

### Community 66 - "LearnPage.tsx"
Cohesion: 0.17
Nodes (17): LearnPage, TopicsPage, Kbd(), TopicBanner(), parseTopicScope(), topicDetailHref(), themeState(), ICON (+9 more)

### Community 67 - "deckScope.ts"
Cohesion: 0.53
Nodes (3): DeckScope, deckScope(), isCompanionDeck()

## Knowledge Gaps
- **1 isolated node(s):** `./tsconfig.app.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 368 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Language` connect `types.ts` to `TopicDetailPage.tsx`, `prefill.ts`, `study/store.ts`, `SettingsPage.tsx`, `data-schema.ts`, `score.ts`, `InboxPanel.tsx`, `validate.ts`, `scripts/enrich.ts`, `SessionPage.tsx`, `backup.ts`, `db.ts`, `WordCard`, `lib/examples.ts`, `cx`, `Exercises.tsx`, `spec.ts`, `db`, `cx`, `findKeywordSpan`, `SessionPage.tsx`, `add/store.ts`, `TopicDetailPage.tsx`, `comprehensible.ts`, `themes.ts`, `react`, `useSettings`, `MatchGamePage.tsx`, `LearnPage.tsx`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `TopicDetailPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1226890756302521 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `TopicDetailPage.tsx`, `prefill.ts`, `SettingsPage.tsx`, `images.ts`, `score.ts`, `hangman.ts`, `types.ts`, `StatsPage.tsx`, `SessionPage.tsx`, `silence.ts`, `backup.ts`, `db.ts`, `check`, `WordCard`, `package.json`, `lib/examples.ts`, `db`, `cx`, `queue.ts`, `package.json`, `findKeywordSpan`, `SessionPage.tsx`, `add/store.ts`, `PlacementQuiz.tsx`, `ActiveClock`, `TopicDetailPage.tsx`, `time.ts`, `useStudyReminder.ts`, `comprehensible.ts`, `themes.ts`, `english.ts`, `ladder.ts`, `deckScope.ts`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `prefill.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13086770981507823 - nodes in this community are weakly interconnected._
- **Why does `cx()` connect `cx` to `TopicDetailPage.tsx`, `prefill.ts`, `SettingsPage.tsx`, `images.ts`, `InboxPanel.tsx`, `hangman.ts`, `types.ts`, `StatsPage.tsx`, `backup.ts`, `db.ts`, `Exercises.tsx`, `db`, `cx`, `resume.ts`, `SessionPage.tsx`, `ui.tsx`, `useStudyReminder.ts`, `react`, `useSettings`, `MatchGamePage.tsx`, `ladder.ts`, `LearnPage.tsx`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
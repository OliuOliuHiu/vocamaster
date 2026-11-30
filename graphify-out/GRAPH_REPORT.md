# Graph Report - vol_app  (2026-11-30)

## Corpus Check
- 675 files · ~4,819,759 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 15 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 1476 nodes · 5126 edges · 65 communities (62 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 54 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `030034a0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- types.ts
- prefill.ts
- study/store.ts
- dependencies
- SettingsPage.tsx
- images.ts
- settings.ts
- Importers.tsx
- InboxPanel.tsx
- hangman.ts
- validate.ts
- types.ts
- scripts/enrich.ts
- StatsPage.tsx
- SessionPage.tsx
- tools
- LookupProvider.tsx
- backup.ts
- db.ts
- check
- normalize.ts
- Review Focus
- package.json
- lib/examples.ts
- useSpeechCapture.ts
- Exercises.tsx
- compilerOptions
- spec.ts
- db
- vite.config.ts
- cx
- queue.ts
- main.tsx
- allowScripts
- findKeywordSpan
- compilerOptions
- Thiết kế: game Hangman tiếng Anh ("Mèo leo thang")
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
- fsrs.ts
- reminder-sw.js
- SettingsPage.tsx
- cx
- Rà soát câu ví dụ (cập nhật 2026-11-15)
- react
- vercel.json
- legacyRoutes.ts
- tsconfig.json
- CLAUDE.md
- dev-entrypoint.sh
- english.ts
- ladder.ts
- LearnPage.tsx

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
- `Cách tiếp cận đã chọn` --references--> `practiceHref()`  [INFERRED]
  docs/superpowers/specs/2026-11-30-hangman-design.md → src/features/study/items.ts
- `Task 1: Game logic` --references--> `WordCard`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/db/types.ts
- `Task 2: Hangman page and route` --references--> `isLeech()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/lib/status.ts
- `Review Focus` --references--> `useKeys()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/hooks/useKeys.ts
- `Thiết kế` --references--> `useKeys()`  [INFERRED]
  docs/superpowers/specs/2026-11-30-hangman-design.md → src/hooks/useKeys.ts

## Import Cycles
- None detected.

## Communities (65 total, 3 thin omitted)

### Community 0 - "types.ts"
Cohesion: 0.11
Nodes (19): ts-fsrs@^6.0.0, ts-fsrs, DialogueLine, SentenceCard, StudyState, WordCard, now, Question (+11 more)

### Community 1 - "prefill.ts"
Cohesion: 0.16
Nodes (24): emptyDraft(), prefillWord(), findExistingWord(), loadTatoebaIndex(), WordDraft, CustomExample(), Field(), RecentWords() (+16 more)

### Community 2 - "study/store.ts"
Cohesion: 0.15
Nodes (28): buildSessionQueue(), byRoute(), Candidate, Due, dueCards(), enabledDeckIds(), ensureCompanionSentence(), Fresh (+20 more)

### Community 3 - "dependencies"
Cohesion: 0.14
Nodes (14): dependencies, @anthropic-ai/sdk@^1.3.0, dexie@^4.4.7, dexie-react-hooks@^4.4.0, emojilib@^4.0.3, hanzi-writer@^3.7.3, lucide-react@^1.64.0, react@^19.3.1 (+6 more)

### Community 4 - "SettingsPage.tsx"
Cohesion: 0.17
Nodes (25): canSpeak(), effectiveRate(), hasVoice(), isRoboticVoice(), listVoices(), loadVoices(), matchesLanguage(), norm() (+17 more)

### Community 5 - "images.ts"
Cohesion: 0.12
Nodes (29): StoredImage(), ImageRef, ImageChoice, ImagePicker(), PendingImage, updateWord(), Field(), WordEditor() (+21 more)

### Community 6 - "settings.ts"
Cohesion: 0.12
Nodes (19): fake-indexeddb, A, apple(), B, learn(), meta, P, pear() (+11 more)

### Community 7 - "Importers.tsx"
Cohesion: 0.23
Nodes (7): BulkWords(), Candidate, OCR_LANGS, DetectedLanguage, detectLanguage(), parseSubtitles(), SubtitleCue

### Community 8 - "InboxPanel.tsx"
Cohesion: 0.22
Nodes (15): @anthropic-ai/sdk, enrichWordWithAi(), AiError, AiSentenceInfo, aiSentenceInfo(), AiSpeakingFeedback, aiSpeakingFeedback(), AiWordInfo (+7 more)

### Community 9 - "hangman.ts"
Cohesion: 0.11
Nodes (39): Task 1: Game logic, Task 2: Hangman page and route, Thiết kế, HangmanPage, allRevealed(), comboMultiplier(), guessLetter(), guessWord() (+31 more)

### Community 10 - "validate.ts"
Cohesion: 0.10
Nodes (36): { ctx, zhRaw }, proposals, raws, cachedIds(), download(), main(), Source, SOURCES (+28 more)

### Community 11 - "types.ts"
Cohesion: 0.19
Nodes (13): dexie, BatchJob, VocaDB, Deck, Dialogue, Setting, StoredImage, LookupResult (+5 more)

### Community 12 - "scripts/enrich.ts"
Cohesion: 0.06
Nodes (45): zod@^4.6.7, zod, AiExample, BATCH_DIR, batchInput(), BatchState, batchStates(), collectBatches() (+37 more)

### Community 13 - "StatsPage.tsx"
Cohesion: 0.06
Nodes (68): StatsPage, Brand(), Layout(), NAV, ProgressCard(), SideLink(), DayStamp(), RankSeal() (+60 more)

### Community 14 - "SessionPage.tsx"
Cohesion: 0.14
Nodes (20): buildWordCard(), QueueItem, food, put(), ACTIVE_SESSION_KEY, chain, clearActiveSession(), dayOf() (+12 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "LookupProvider.tsx"
Cohesion: 0.36
Nodes (10): defaultDeckTitle(), DeckSelect(), deckTitleOf(), ensureDefaultDeck(), readLast(), useDeckChoice(), userWordDeck(), LookupContext (+2 more)

### Community 17 - "backup.ts"
Cohesion: 0.09
Nodes (40): BackupPage, useToast(), BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), chooseBackupDir(), DirHandle (+32 more)

### Community 18 - "db.ts"
Cohesion: 0.06
Nodes (62): DataDecksPage, OnboardingPage, LangMark(), buildSituationCards(), companionContent(), LinkableWord, linkKeywords(), NEW_STUDY_STATE (+54 more)

### Community 19 - "check"
Cohesion: 0.42
Nodes (9): erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin(), syllablesInSentence(), buildCandidates(), check() (+1 more)

### Community 20 - "normalize.ts"
Cohesion: 0.20
Nodes (25): log(), readLines(), buildCedict(), buildChinese(), buildCvdictCompact(), buildEnglish(), CsvRow, cvKey() (+17 more)

### Community 21 - "Review Focus"
Cohesion: 0.29
Nodes (6): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Review Focus, Task 3: Entry points, Task 4: Final check, Outcome

### Community 22 - "package.json"
Cohesion: 0.10
Nodes (25): devDependencies, csv-parse@^7.0.3, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, tsx@^4.23.15, @types/node@^26.6.6, @types/react@^19.3.0, @types/react-dom@^19.3.0 (+17 more)

### Community 23 - "lib/examples.ts"
Cohesion: 0.14
Nodes (25): applyTone(), containsChineseWord(), countHanzi(), isHan(), MARK_TO_TONE, numericToMarks(), segmentChinese(), splitTone() (+17 more)

### Community 24 - "useSpeechCapture.ts"
Cohesion: 0.14
Nodes (14): createSilenceDetector(), SilenceEvent, SilenceOptions, run(), captureErrorMessage(), CaptureMode, CaptureStatus, RecognitionAlternative (+6 more)

### Community 25 - "Exercises.tsx"
Cohesion: 0.06
Nodes (79): pinyin-pro@^3.29.5, hanzi-writer, pinyin-pro, loadPinyin(), PinyinFn, RadicalChips(), TONE_CLASS, useCharReadings() (+71 more)

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "spec.ts"
Cohesion: 0.13
Nodes (28): WordTarget, Feedback(), buildSentenceSpec(), buildSpec(), buildWordSpec(), cap(), capabilities(), choice() (+20 more)

### Community 28 - "db"
Cohesion: 0.41
Nodes (9): db, SentenceEditor(), deleteDeck(), deleteSentenceCard(), deleteWord(), moveToDeck(), resetProgress(), draft (+1 more)

### Community 29 - "vite.config.ts"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 30 - "cx"
Cohesion: 0.24
Nodes (19): Button(), Card(), CaptureGuide(), CandidateList(), inboxCount(), OcrImport(), SubtitleImport(), QuickAdd() (+11 more)

### Community 31 - "queue.ts"
Cohesion: 0.73
Nodes (4): buildQueue(), mixByRatio(), reinsertOffset(), spread()

### Community 32 - "main.tsx"
Cohesion: 0.27
Nodes (7): react-dom@^19.3.1, react-dom, applyTheme(), getTheme(), media(), Theme, watchSystemTheme()

### Community 33 - "allowScripts"
Cohesion: 0.67
Nodes (3): allowScripts, esbuild@0.28.2, tesseract.js

### Community 34 - "findKeywordSpan"
Cohesion: 0.29
Nodes (8): Highlighted(), ExampleOption, gatherExamples(), norm(), escapeRegExp(), findKeywordSpan(), Span, splitBySpans()

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "Thiết kế: game Hangman tiếng Anh ("Mèo leo thang")"
Cohesion: 0.40
Nodes (4): Cách tiếp cận đã chọn, Mục đích, Thiết kế: game Hangman tiếng Anh ("Mèo leo thang"), Để người làm tự quyết

### Community 37 - "SessionPage.tsx"
Cohesion: 0.11
Nodes (31): SessionPage, COLORS, Confetti(), HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice() (+23 more)

### Community 38 - "add/store.ts"
Cohesion: 0.28
Nodes (13): Register, SentenceSource, addInboxSentence(), approveSentence(), deleteSentence(), ensureDeck(), refreshCount(), saveUserWord() (+5 more)

### Community 39 - "VocaMaster"
Cohesion: 0.15
Nodes (12): 10. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Bắt câu, 6. Build và deploy, 7. Thử trên điện thoại qua mạng LAN (HTTPS) (+4 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "PlacementQuiz.tsx"
Cohesion: 0.26
Nodes (10): vitest, knownBands(), pickPlacementQuestions(), PlacementWord, words, wordsInBands(), PlacementQuiz(), chooseDistractors() (+2 more)

### Community 42 - "ui.tsx"
Cohesion: 0.08
Nodes (42): lucide-react, react-router, AddPage, ApiKeysPage, App(), DialoguesPage, GuidePage, HandsFreePage (+34 more)

### Community 43 - "ActiveClock"
Cohesion: 0.24
Nodes (5): ActiveClock, ACTIVITY, IDLE_GAP_MS, clockAt(), useActiveClock()

### Community 44 - "Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)"
Cohesion: 0.18
Nodes (10): EN A2 (20/1411), EN B1 (20/2445), EN B2 (20/2778), EN C1 (20/1064), Mẫu kiểm tra thủ công (20 mục/cấp, seed 42), ZH HSK1 (20/508), ZH HSK2 (20/752), ZH HSK3 (20/955) (+2 more)

### Community 45 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, data:enrich, data:fetch, data:normalize, data:validate, dev, preview (+3 more)

### Community 46 - "TopicDetailPage.tsx"
Cohesion: 0.12
Nodes (23): TopicScope, FOUNDATION_IDS, foundationFits(), SET, THEME_OVERRIDES, enabledWords(), foundationWords(), statsFor() (+15 more)

### Community 47 - "time.ts"
Cohesion: 0.18
Nodes (18): counted(), countedMs(), DailyGoal, dailyGoal(), estimateSessionMinutes(), EXTRA_ROUND_SEC, forgetRate(), Log (+10 more)

### Community 48 - "useStudyReminder.ts"
Cohesion: 0.39
Nodes (9): buildIcs(), isReminderDue(), localDayKey(), pad(), parseTime(), checkNow(), downloadReminderIcs(), showReminder() (+1 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 51 - "fsrs.ts"
Cohesion: 0.50
Nodes (4): isShortTerm(), reviewCard(), scheduler(), schedulers

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 54 - "SettingsPage.tsx"
Cohesion: 0.25
Nodes (16): SettingsPage, ReminderSettings(), toggle(), disableReminder(), enableReminder(), notificationsSupported(), newCardsForMinutes(), saveSettings() (+8 more)

### Community 55 - "cx"
Cohesion: 0.17
Nodes (29): DialoguePage, CharReading, ChineseChars(), ChineseText(), HanVietLine(), InteractiveText(), Token, tokenize() (+21 more)

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 57 - "react"
Cohesion: 0.20
Nodes (15): dexie-react-hooks, react, FreeSpeakingPage, knownWordsIn(), InboxPanel(), InboxSentence(), InboxWord(), makeWordDraft() (+7 more)

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 59 - "legacyRoutes.ts"
Cohesion: 0.33
Nodes (5): HASHES, KEYS, legacyUrl(), PATHS, VALUES

### Community 63 - "english.ts"
Cohesion: 0.26
Nodes (11): adjForms(), ADJS, containsEnglishWord(), englishMatchPatterns(), englishWordForms(), nounForms(), PLURALS, sForm() (+3 more)

### Community 64 - "ladder.ts"
Cohesion: 0.10
Nodes (21): CardType, LadderLevel, AnswerSignal, availableExercises(), CardCapabilities, EXERCISE_LABEL, FAST_MS, LADDER_LABEL (+13 more)

### Community 66 - "LearnPage.tsx"
Cohesion: 0.11
Nodes (32): LearnPage, TopicDetailPage, TopicsPage, ProgressBar(), Kbd(), TopicBanner(), DailyCounts, parseTopicScope() (+24 more)

## Knowledge Gaps
- **1 isolated node(s):** `./tsconfig.app.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 373 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Language` connect `types.ts` to `types.ts`, `prefill.ts`, `study/store.ts`, `SettingsPage.tsx`, `settings.ts`, `Importers.tsx`, `InboxPanel.tsx`, `hangman.ts`, `validate.ts`, `scripts/enrich.ts`, `LookupProvider.tsx`, `backup.ts`, `db.ts`, `lib/examples.ts`, `useSpeechCapture.ts`, `Exercises.tsx`, `spec.ts`, `db`, `cx`, `findKeywordSpan`, `SessionPage.tsx`, `add/store.ts`, `ui.tsx`, `TopicDetailPage.tsx`, `SettingsPage.tsx`, `cx`, `react`, `LearnPage.tsx`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `types.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11384615384615385 - nodes in this community are weakly interconnected._
- **Why does `cx()` connect `cx` to `prefill.ts`, `SettingsPage.tsx`, `images.ts`, `Importers.tsx`, `hangman.ts`, `StatsPage.tsx`, `LookupProvider.tsx`, `backup.ts`, `db.ts`, `Exercises.tsx`, `spec.ts`, `db`, `cx`, `SessionPage.tsx`, `ui.tsx`, `SettingsPage.tsx`, `react`, `ladder.ts`, `LearnPage.tsx`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Should `study/store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1477832512315271 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `PlacementQuiz.tsx` to `types.ts`, `prefill.ts`, `SettingsPage.tsx`, `images.ts`, `settings.ts`, `Importers.tsx`, `hangman.ts`, `types.ts`, `StatsPage.tsx`, `SessionPage.tsx`, `backup.ts`, `db.ts`, `check`, `package.json`, `lib/examples.ts`, `useSpeechCapture.ts`, `Exercises.tsx`, `spec.ts`, `db`, `cx`, `queue.ts`, `findKeywordSpan`, `SessionPage.tsx`, `add/store.ts`, `ActiveClock`, `TopicDetailPage.tsx`, `time.ts`, `useStudyReminder.ts`, `react`, `legacyRoutes.ts`, `english.ts`, `ladder.ts`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
# Graph Report - vocamaster  (2026-12-01)

## Corpus Check
- 679 files · ~4,822,235 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 1499 nodes · 5181 edges · 66 communities (63 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 54 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `84ea9756`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ai.ts
- WordComposer.tsx
- study/store.ts
- dependencies
- SettingsPage.tsx
- ImagePicker.tsx
- types.ts
- TopicDetailPage.tsx
- StatsPage.tsx
- HangmanPage.tsx
- cx
- dictionary.ts
- TopicDetailPage.tsx
- HomePage.tsx
- resume.ts
- tools
- useSpeechCapture.ts
- autoBackup.ts
- PlacementQuiz.tsx
- validate.ts
- normalize.ts
- backup.ts
- devDependencies
- lib/examples.ts
- SpeechPractice.tsx
- FreeSpeakingPage.tsx
- compilerOptions
- spec.ts
- db
- SessionPage.tsx
- ui.tsx
- common.ts
- add/store.ts
- package.json
- score.ts
- compilerOptions
- vite.config.ts
- OnboardingPage.tsx
- english.ts
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- settings.ts
- OnboardingPage.tsx
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- plan.ts
- time.ts
- useProgress.ts
- extras
- tsconfig.test.json
- Button
- reminder-sw.js
- findKeywordSpan
- react
- WordComposer.tsx
- Rà soát câu ví dụ (cập nhật 2026-11-15)
- HandsFreePage.tsx
- vercel.json
- spec.test.ts
- tsconfig.json
- CLAUDE.md
- dev-entrypoint.sh
- vitest
- ladder.ts
- Importers.tsx

## God Nodes (most connected - your core abstractions)
1. `cx()` - 134 edges
2. `Button()` - 88 edges
3. `Card()` - 82 edges
4. `useSettings()` - 70 edges
5. `Language` - 67 edges
6. `SessionPage()` - 60 edges
7. `react` - 54 edges
8. `vitest` - 51 edges
9. `db` - 47 edges
10. `lucide-react` - 47 edges

## Surprising Connections (you probably didn't know these)
- `Task 1: Game logic` --references--> `WordCard`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/db/types.ts
- `Task 2: Hangman page and route` --references--> `posLabel()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/lib/pos.ts
- `Task 2: Hangman page and route` --references--> `isLeech()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/lib/status.ts
- `Thiết kế` --references--> `useSpeak()`  [INFERRED]
  docs/superpowers/specs/2026-11-30-hangman-design.md → src/hooks/useSpeak.ts
- `Cách tiếp cận đã chọn` --references--> `practiceHref()`  [INFERRED]
  docs/superpowers/specs/2026-11-30-hangman-design.md → src/features/study/items.ts

## Import Cycles
- None detected.

## Communities (66 total, 3 thin omitted)

### Community 0 - "ai.ts"
Cohesion: 0.14
Nodes (19): @anthropic-ai/sdk@^1.3.0, @anthropic-ai/sdk, AiError, AiSentenceInfo, aiSentenceInfo(), AiSpeakingFeedback, aiSpeakingFeedback(), checkClaudeKey() (+11 more)

### Community 1 - "WordComposer.tsx"
Cohesion: 0.22
Nodes (21): defaultDeckTitle(), DeckSelect(), deckTitleOf(), ensureDefaultDeck(), readLast(), useDeckChoice(), emptyDraft(), prefillWord() (+13 more)

### Community 2 - "study/store.ts"
Cohesion: 0.11
Nodes (36): companionContent(), refreshCompanions(), coveredByKnown(), easiest(), isComprehensible(), known, unknownWords(), applyLadder() (+28 more)

### Community 3 - "dependencies"
Cohesion: 0.14
Nodes (14): dependencies, dexie@^4.4.7, dexie-react-hooks@^4.4.0, hanzi-writer@^3.7.3, lucide-react@^1.64.0, pinyin-pro@^3.29.5, react@^19.3.1, react-dom@^19.3.1 (+6 more)

### Community 4 - "SettingsPage.tsx"
Cohesion: 0.07
Nodes (57): App(), SettingsPage, SpeechPrefsSync(), buildIcs(), isReminderDue(), localDayKey(), pad(), parseTime() (+49 more)

### Community 5 - "ImagePicker.tsx"
Cohesion: 0.13
Nodes (22): emojilib@^4.0.3, emojilib, ImagePicker(), PendingImage, EmojiData, loadEmojiData(), STOP, suggestEmojis() (+14 more)

### Community 6 - "types.ts"
Cohesion: 0.14
Nodes (27): dexie, buildSituationCards(), LinkableWord, NEW_STUDY_STATE, SENTENCE_PERSONAL_FIELDS, situationDeckId(), SituationFile, SituationFileSchema (+19 more)

### Community 7 - "TopicDetailPage.tsx"
Cohesion: 0.08
Nodes (43): ts-fsrs@^6.0.0, ts-fsrs, isNewWord(), isStudyable(), TopicScope, FOUNDATION_IDS, foundationFits(), SET (+35 more)

### Community 8 - "StatsPage.tsx"
Cohesion: 0.21
Nodes (21): addDays(), dayKey(), forecast(), HeatCell, heatmap(), isKnownWord(), ladderDistribution(), levelProgress() (+13 more)

### Community 9 - "HangmanPage.tsx"
Cohesion: 0.08
Nodes (51): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Review Focus, Task 1: Game logic, Task 2: Hangman page and route, Task 3: Entry points, Task 4: Final check, Cách tiếp cận đã chọn (+43 more)

### Community 10 - "cx"
Cohesion: 0.10
Nodes (40): AddPage, DataDecksPage, SourcesPage, LangMark(), ToastMessage, useToast(), Card(), cx() (+32 more)

### Community 11 - "dictionary.ts"
Cohesion: 0.15
Nodes (18): linkKeywords(), findExistingWord(), lookupWord(), clean(), shortViMeaning(), SKIP, appLevel(), cache (+10 more)

### Community 12 - "TopicDetailPage.tsx"
Cohesion: 0.12
Nodes (28): AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, batchStates(), cachedIds(), collectBatches() (+20 more)

### Community 13 - "HomePage.tsx"
Cohesion: 0.16
Nodes (24): Brand(), Layout(), NAV, ProgressCard(), SideLink(), DayStamp(), RankSeal(), StreakFlame() (+16 more)

### Community 14 - "resume.ts"
Cohesion: 0.10
Nodes (30): CardType, CardCapabilities, buildQueue(), mixByRatio(), QueueItem, reinsertOffset(), spread(), ACTIVE_SESSION_KEY (+22 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "useSpeechCapture.ts"
Cohesion: 0.10
Nodes (19): zod@^4.6.7, zod, CollocationSchema, EN_LEVELS, Example, ExampleSchema, LanguageSchema, LEVEL_RANK (+11 more)

### Community 17 - "autoBackup.ts"
Cohesion: 0.16
Nodes (18): BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), DirHandle, filesToPrune(), folderBackupSupported(), forgetBackupDir() (+10 more)

### Community 18 - "PlacementQuiz.tsx"
Cohesion: 0.25
Nodes (10): knownBands(), pickPlacementQuestions(), PlacementWord, words, wordsInBands(), PlacementQuiz(), Question, chooseDistractors() (+2 more)

### Community 19 - "validate.ts"
Cohesion: 0.14
Nodes (28): pinyin-pro, fileExists(), seededRandom(), erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin() (+20 more)

### Community 20 - "normalize.ts"
Cohesion: 0.18
Nodes (27): log(), readLines(), buildCedict(), buildChinese(), buildCvdictCompact(), buildEnglish(), CsvRow, cvKey() (+19 more)

### Community 21 - "backup.ts"
Cohesion: 0.14
Nodes (18): BACKUP_FORMAT, BACKUP_VERSION, BackupFile, blobToDataUrl(), dataUrlToBlob(), DATE_KEYS, importBackup(), importWordsCsv() (+10 more)

### Community 22 - "devDependencies"
Cohesion: 0.13
Nodes (15): devDependencies, csv-parse@^7.0.3, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, @types/node@^26.6.6, @types/react@^19.3.0, @types/react-dom@^19.3.0, typescript@^7.0.2 (+7 more)

### Community 23 - "lib/examples.ts"
Cohesion: 0.13
Nodes (24): applyTone(), containsChineseWord(), countHanzi(), isHan(), MARK_TO_TONE, numericToMarks(), pinyinToneless(), segmentChinese() (+16 more)

### Community 24 - "SpeechPractice.tsx"
Cohesion: 0.14
Nodes (14): createSilenceDetector(), SilenceEvent, SilenceOptions, run(), captureErrorMessage(), CaptureMode, CaptureStatus, RecognitionAlternative (+6 more)

### Community 25 - "FreeSpeakingPage.tsx"
Cohesion: 0.14
Nodes (23): DialoguePage, DiffView(), zhFont(), ratingFromSpeech(), loadCharPinyin(), micExplained(), MicIntro(), Props (+15 more)

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "spec.ts"
Cohesion: 0.16
Nodes (22): WordTarget, buildSentenceSpec(), buildSpec(), buildWordSpec(), cap(), capabilities(), choice(), ChoiceOption (+14 more)

### Community 28 - "db"
Cohesion: 0.24
Nodes (16): ImageRef, ImageChoice, SentenceEditor(), deleteDeck(), deleteSentenceCard(), deleteWord(), moveToDeck(), resetProgress() (+8 more)

### Community 29 - "SessionPage.tsx"
Cohesion: 0.12
Nodes (28): COLORS, Confetti(), StickyActions(), useIsMobile(), CharProgress, CharState, getCharProgress(), hanChars() (+20 more)

### Community 30 - "ui.tsx"
Cohesion: 0.08
Nodes (47): dexie-react-hooks, lucide-react, react-router, ApiKeysPage, BackupPage, DialoguesPage, FreeSpeakingPage, GuidePage (+39 more)

### Community 31 - "common.ts"
Cohesion: 0.14
Nodes (14): { ctx, zhRaw }, proposals, raws, download(), main(), Source, SOURCES, ENRICHED_DIR (+6 more)

### Community 32 - "add/store.ts"
Cohesion: 0.20
Nodes (18): relinkSentences(), Register, SentenceSource, enrichWordWithAi(), addInboxSentence(), approveSentence(), deleteSentence(), ensureDeck() (+10 more)

### Community 33 - "package.json"
Cohesion: 0.14
Nodes (13): allowScripts, esbuild@0.28.2, tesseract.js, tsx@^4.23.15, @types/unbzip2-stream@^1.4.3, unbzip2-stream@^1.4.3, name, private (+5 more)

### Community 34 - "score.ts"
Cohesion: 0.15
Nodes (25): applyHintCap(), bestOfAlternatives(), CharPinyin, chineseNumber(), EN_ONES, EN_TENS, englishNumberWords(), NO_APOSTROPHE (+17 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "vite.config.ts"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 37 - "OnboardingPage.tsx"
Cohesion: 0.60
Nodes (5): HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice()

### Community 38 - "english.ts"
Cohesion: 0.25
Nodes (13): adjForms(), ADJS, containsEnglishWord(), englishMatchPatterns(), englishWordForms(), nounForms(), PLURALS, sForm() (+5 more)

### Community 39 - "VocaMaster"
Cohesion: 0.15
Nodes (12): 10. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Bắt câu, 6. Build và deploy, 7. Thử trên điện thoại qua mạng LAN (HTTPS) (+4 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "settings.ts"
Cohesion: 0.10
Nodes (20): fake-indexeddb, buildWordCard(), db, DeckScope, A, apple(), B, learn() (+12 more)

### Community 42 - "OnboardingPage.tsx"
Cohesion: 0.15
Nodes (22): OnboardingPage, deckTitle(), importWordDeck(), loadManifest(), Manifest, wordDeckId(), importWith(), applyPlacement() (+14 more)

### Community 43 - "ActiveClock"
Cohesion: 0.24
Nodes (5): ActiveClock, ACTIVITY, IDLE_GAP_MS, clockAt(), useActiveClock()

### Community 44 - "Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)"
Cohesion: 0.18
Nodes (10): EN A2 (20/1411), EN B1 (20/2445), EN B2 (20/2778), EN C1 (20/1064), Mẫu kiểm tra thủ công (20 mục/cấp, seed 42), ZH HSK1 (20/508), ZH HSK2 (20/752), ZH HSK3 (20/955) (+2 more)

### Community 45 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, data:enrich, data:fetch, data:normalize, data:validate, dev, preview (+3 more)

### Community 46 - "plan.ts"
Cohesion: 0.39
Nodes (5): ManifestDeck, levelLadder(), ORDER, starterPlan(), decks

### Community 47 - "time.ts"
Cohesion: 0.14
Nodes (22): DailyCounts, planSession(), cardCosts(), counted(), countedMs(), DailyGoal, dailyGoal(), estimateSessionMinutes() (+14 more)

### Community 48 - "useProgress.ts"
Cohesion: 0.20
Nodes (15): ReviewLog, LevelInfo, levelInfo(), RANKS, totalXp(), XP_CORRECT, XP_WRONG, xpForLevel() (+7 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 51 - "Button"
Cohesion: 0.18
Nodes (17): hanzi-writer, Button(), CustomExample(), charDataLoader(), HandwritingPractice(), loadWriter(), strokeColors(), StrokeOrder() (+9 more)

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - "findKeywordSpan"
Cohesion: 0.20
Nodes (10): Highlighted(), ExampleOption, gatherExamples(), norm(), now, SentenceIndex, escapeRegExp(), findKeywordSpan() (+2 more)

### Community 54 - "react"
Cohesion: 0.40
Nodes (8): react, CaptureGuide(), QuickAdd(), bookmarkletCode(), captureLanguage(), cleanCaptured(), splitSentences(), ShareReceiverPage()

### Community 55 - "WordComposer.tsx"
Cohesion: 0.11
Nodes (43): CharReading, ChineseChars(), ChineseText(), HanVietLine(), loadPinyin(), PinyinFn, RadicalChips(), TONE_CLASS (+35 more)

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 57 - "HandsFreePage.tsx"
Cohesion: 0.15
Nodes (17): HandsFreePage, MatchGamePage, FlipCard(), defaultLanguage(), useDefaultLanguage(), isLeech(), HandsFreePage(), Item (+9 more)

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 59 - "spec.test.ts"
Cohesion: 0.20
Nodes (8): ExerciseKind, ChoiceSpec, IntroSpec, SpecContext, ctx(), now, pool, sentence()

### Community 63 - "vitest"
Cohesion: 0.29
Nodes (6): vitest, HASHES, KEYS, legacyUrl(), PATHS, VALUES

### Community 64 - "ladder.ts"
Cohesion: 0.09
Nodes (23): LadderLevel, ExerciseResult, isShortTerm(), reviewCard(), scheduler(), schedulers, AnswerSignal, availableExercises() (+15 more)

### Community 65 - "Importers.tsx"
Cohesion: 0.36
Nodes (4): Candidate, OCR_LANGS, parseSubtitles(), SubtitleCue

## Knowledge Gaps
- **1 isolated node(s):** `./tsconfig.app.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 380 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Language` connect `types.ts` to `ai.ts`, `WordComposer.tsx`, `study/store.ts`, `SettingsPage.tsx`, `TopicDetailPage.tsx`, `cx`, `dictionary.ts`, `TopicDetailPage.tsx`, `useSpeechCapture.ts`, `validate.ts`, `backup.ts`, `lib/examples.ts`, `SpeechPractice.tsx`, `FreeSpeakingPage.tsx`, `spec.ts`, `db`, `SessionPage.tsx`, `ui.tsx`, `add/store.ts`, `score.ts`, `OnboardingPage.tsx`, `settings.ts`, `OnboardingPage.tsx`, `plan.ts`, `findKeywordSpan`, `react`, `WordComposer.tsx`, `HandsFreePage.tsx`, `Importers.tsx`?**
  _High betweenness centrality (0.091) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ai.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13768115942028986 - nodes in this community are weakly interconnected._
- **Why does `cx()` connect `cx` to `WordComposer.tsx`, `SettingsPage.tsx`, `ImagePicker.tsx`, `TopicDetailPage.tsx`, `StatsPage.tsx`, `HangmanPage.tsx`, `HomePage.tsx`, `FreeSpeakingPage.tsx`, `db`, `SessionPage.tsx`, `ui.tsx`, `OnboardingPage.tsx`, `OnboardingPage.tsx`, `Button`, `react`, `WordComposer.tsx`, `HandsFreePage.tsx`, `ladder.ts`, `Importers.tsx`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Should `study/store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11341463414634147 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `ai.ts`, `study/store.ts`, `SettingsPage.tsx`, `ImagePicker.tsx`, `types.ts`, `TopicDetailPage.tsx`, `StatsPage.tsx`, `HangmanPage.tsx`, `dictionary.ts`, `resume.ts`, `useSpeechCapture.ts`, `autoBackup.ts`, `PlacementQuiz.tsx`, `validate.ts`, `backup.ts`, `devDependencies`, `lib/examples.ts`, `SpeechPractice.tsx`, `db`, `SessionPage.tsx`, `add/store.ts`, `package.json`, `score.ts`, `english.ts`, `settings.ts`, `ActiveClock`, `plan.ts`, `time.ts`, `useProgress.ts`, `findKeywordSpan`, `react`, `HandsFreePage.tsx`, `spec.test.ts`, `ladder.ts`, `Importers.tsx`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
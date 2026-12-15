# Graph Report - vocamaster  (2026-12-15)

## Corpus Check
- 718 files · ~4,857,270 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 1899 nodes · 6577 edges · 77 communities (73 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 71 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6ded1a78`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- cx
- ImagePicker.tsx
- comprehensible.ts
- dependencies
- useSettings
- ai.ts
- data-schema.ts
- db
- JourneyPage.tsx
- HomePage.tsx
- SessionPage.tsx
- importer.test.ts
- DictationLessonPage.tsx
- OnboardingPage.tsx
- common.ts
- tools
- vitest
- settings.ts
- kinds.ts
- chinese.ts
- normalize.ts
- TopicDetailPage.tsx
- devDependencies
- lib/examples.ts
- cx
- SessionPage
- compilerOptions
- spec.ts
- LookupProvider.tsx
- validate.ts
- Importers.tsx
- LearnPage.tsx
- SessionPage.tsx
- InboxPanel.tsx
- english.ts
- compilerOptions
- ShareReceiverPage.tsx
- HanziWriterViews.tsx
- data-schema.ts
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- PageHeader
- Layout.tsx
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- vitest
- LibraryPage.tsx
- WordCard
- extras
- chinese.ts
- Language
- reminder-sw.js
- VocaDB
- LearnPage.tsx
- legacyRoutes.ts
- Rà soát câu ví dụ (cập nhật 2026-11-15)
- lessons-data.test.ts
- vercel.json
- SyncEngine
- tsconfig.json
- CLAUDE.md
- dev-entrypoint.sh
- SpeechNotice.tsx
- BulkMove.tsx
- vite.config.ts
- FreeSpeakingPage.tsx
- engine.ts
- tsconfig.test.json
- App.tsx
- WordCard
- legacyRoutes.ts
- Review Focus
- Thiết kế: game Hangman tiếng Anh ("Mèo leo thang")
- package.json
- cloud.ts
- 2026-12-06-hanzi-writing-design.md

## God Nodes (most connected - your core abstractions)
1. `cx()` - 167 edges
2. `Button()` - 110 edges
3. `Card()` - 84 edges
4. `useSettings()` - 75 edges
5. `Language` - 69 edges
6. `vitest` - 62 edges
7. `react` - 62 edges
8. `SessionPage()` - 61 edges
9. `db` - 53 edges
10. `lucide-react` - 51 edges

## Surprising Connections (you probably didn't know these)
- `Cách tiếp cận đã chọn` --references--> `practiceHref()`  [INFERRED]
  docs/superpowers/specs/2026-11-30-hangman-design.md → src/features/study/items.ts
- `Task 2: `WritingPage` + route + link` --references--> `WritingPage()`  [INFERRED]
  docs/superpowers/plans/2026-12-06-hanzi-writing.md → src/pages/WritingPage.tsx
- `Task 1: Game logic` --references--> `WordCard`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/db/types.ts
- `Review Focus` --references--> `useKeys()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/hooks/useKeys.ts
- `Thiết kế` --references--> `useSpeak()`  [INFERRED]
  docs/superpowers/specs/2026-11-30-hangman-design.md → src/hooks/useSpeak.ts

## Import Cycles
- 2-file cycle: `src/components/Mascot.tsx -> src/components/ui.tsx -> src/components/Mascot.tsx`

## Communities (77 total, 4 thin omitted)

### Community 0 - "cx"
Cohesion: 0.17
Nodes (14): errText(), initSync(), listeners, logout(), restore(), setStatus(), start(), status (+6 more)

### Community 1 - "ImagePicker.tsx"
Cohesion: 0.15
Nodes (19): AiWordInfo, resolveEnglishBase(), loadTatoebaIndex(), LookupResult, lookupWord(), clean(), shortViMeaning(), SKIP (+11 more)

### Community 2 - "comprehensible.ts"
Cohesion: 0.10
Nodes (39): companionContent(), refreshCompanions(), LadderLevel, coveredByKnown(), easiest(), isComprehensible(), known, unknownWords() (+31 more)

### Community 3 - "dependencies"
Cohesion: 0.12
Nodes (16): dependencies, @anthropic-ai/sdk@^1.3.0, dexie@^4.4.7, dexie-cloud-addon@^4.4.16, dexie-react-hooks@^4.4.0, hanzi-writer@^3.7.3, lucide-react@^1.64.0, react@^19.3.1 (+8 more)

### Community 4 - "useSettings"
Cohesion: 0.09
Nodes (50): altVoice(), canSpeak(), effectiveRate(), hasVoice(), isRoboticVoice(), listVoices(), loadVoices(), matchesLanguage() (+42 more)

### Community 5 - "ai.ts"
Cohesion: 0.05
Nodes (58): emojilib@^4.0.3, @anthropic-ai/sdk, emojilib, ApiKeysPage, ImageRef, ImagePicker(), InlineImageKey(), submit() (+50 more)

### Community 6 - "data-schema.ts"
Cohesion: 0.09
Nodes (41): AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, batchStates(), cachedIds(), collectBatches() (+33 more)

### Community 7 - "db"
Cohesion: 0.28
Nodes (15): inputClass, db, SentenceEditor(), deleteDeck(), deleteSentenceCard(), deleteWord(), moveToDeck(), resetProgress() (+7 more)

### Community 8 - "JourneyPage.tsx"
Cohesion: 0.08
Nodes (64): COLORS, Confetti(), bossHp(), bossStars(), catReply(), chainQuestion(), chainStart(), choiceCount() (+56 more)

### Community 9 - "HomePage.tsx"
Cohesion: 0.19
Nodes (18): Mascot(), MascotName, urls, DayStamp(), ProgressBar(), Ring(), useIsMobile(), Variant (+10 more)

### Community 10 - "SessionPage.tsx"
Cohesion: 0.07
Nodes (59): zhFont(), StickyActions(), CardType, learn(), useActiveClock(), AudioButton(), ChoiceExercise(), ExerciseResult (+51 more)

### Community 11 - "importer.test.ts"
Cohesion: 0.11
Nodes (25): buildSituationCards(), buildWordCard(), LinkableWord, linkKeywords(), SENTENCE_PERSONAL_FIELDS, situationDeckId(), SituationFile, SituationFileSchema (+17 more)

### Community 12 - "DictationLessonPage.tsx"
Cohesion: 0.06
Nodes (59): NEW_STUDY_STATE, dayNumber(), defaultLevel(), estimateSeconds(), formatDuration(), hintText(), LessonResult, LevelSuggestion (+51 more)

### Community 13 - "OnboardingPage.tsx"
Cohesion: 0.11
Nodes (37): StatsPage, LevelInfo, levelInfo(), RANKS, totalXp(), XP_CORRECT, XP_WRONG, xpForLevel() (+29 more)

### Community 14 - "common.ts"
Cohesion: 0.13
Nodes (12): { ctx, zhRaw }, proposals, raws, Source, SOURCES, ENRICHED_DIR, NORMALIZED_DIR, PUBLIC_DATA_DIR (+4 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "vitest"
Cohesion: 0.15
Nodes (20): DailyCounts, cardCosts(), counted(), countedMs(), DailyGoal, estimateSessionMinutes(), EXTRA_ROUND_SEC, forgetRate() (+12 more)

### Community 17 - "settings.ts"
Cohesion: 0.08
Nodes (43): ToastMessage, useToast(), BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), chooseBackupDir(), DirHandle (+35 more)

### Community 18 - "kinds.ts"
Cohesion: 0.10
Nodes (20): diff(), Dirty, SyncItem, ADAPTERS, Card, cardPersonal(), deckAdapter, DEVICE_ONLY_APP (+12 more)

### Community 19 - "chinese.ts"
Cohesion: 0.28
Nodes (11): knownBands(), pickPlacementQuestions(), PlacementWord, words, wordsInBands(), applyPlacement(), PLACEMENT_BANDS, PlacementOutcome (+3 more)

### Community 20 - "normalize.ts"
Cohesion: 0.16
Nodes (29): log(), readLines(), buildCandidates(), buildCedict(), buildChinese(), buildCvdictCompact(), buildEnglish(), CsvRow (+21 more)

### Community 21 - "TopicDetailPage.tsx"
Cohesion: 0.11
Nodes (29): TopicDetailPage, TopicsPage, LADDER_LABEL, isNewWord(), isStudyable(), FOUNDATION_IDS, foundationFits(), SET (+21 more)

### Community 22 - "devDependencies"
Cohesion: 0.13
Nodes (15): devDependencies, csv-parse@^7.0.3, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, tsx@^4.23.15, @types/node@^26.6.6, @types/react@^19.3.0, typescript@^7.0.2 (+7 more)

### Community 23 - "lib/examples.ts"
Cohesion: 0.14
Nodes (21): applyTone(), containsChineseWord(), countHanzi(), MARK_TO_TONE, numericToMarks(), segmentChinese(), splitTone(), TONE_MARKS (+13 more)

### Community 24 - "cx"
Cohesion: 0.05
Nodes (94): dexie-react-hooks, hanzi-writer, react, CharReading, ChineseChars(), ChineseText(), HanVietLine(), loadPinyin() (+86 more)

### Community 25 - "SessionPage"
Cohesion: 0.09
Nodes (47): blankReading(), canonicalEnglish(), englishParts(), gradeChinese(), GradedToken, gradeEnglish(), gradeLine(), hanziWithReadings() (+39 more)

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "spec.ts"
Cohesion: 0.14
Nodes (25): WordTarget, chooseDistractors(), DistractorCandidate, shuffle(), buildSentenceSpec(), buildSpec(), buildWordSpec(), cap() (+17 more)

### Community 28 - "LookupProvider.tsx"
Cohesion: 0.38
Nodes (9): DeckSelect(), deckTitleOf(), ensureDefaultDeck(), readLast(), useDeckChoice(), userWordDeck(), LookupContext, LookupProvider() (+1 more)

### Community 29 - "validate.ts"
Cohesion: 0.13
Nodes (25): pinyin-pro@^3.29.5, pinyin-pro, erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin(), syllablesInSentence() (+17 more)

### Community 30 - "Importers.tsx"
Cohesion: 0.14
Nodes (33): Task 1: Game logic, allRevealed(), comboMultiplier(), guessLetter(), guessWord(), Hint, HINT_COST, isHangmanWord() (+25 more)

### Community 31 - "LearnPage.tsx"
Cohesion: 0.10
Nodes (28): Task 3: Entry points, DeckScope, deckScope(), isCompanionDeck(), Kbd(), Outcome, TopicBanner(), TopicScope (+20 more)

### Community 32 - "SessionPage.tsx"
Cohesion: 0.27
Nodes (11): CharProgress, CharState, getCharProgress(), hanChars(), HandwritingMode, handwritingOn(), mark(), markTraced() (+3 more)

### Community 33 - "InboxPanel.tsx"
Cohesion: 0.16
Nodes (26): enrichWordWithAi(), aiPatch(), emptyDraft(), prefillWord(), run, swimming, tatoeba, approveSentence() (+18 more)

### Community 34 - "english.ts"
Cohesion: 0.18
Nodes (16): clearComposerDraft(), ComposerDraft, loadComposerDraft(), saveComposerDraft(), ExampleOption, gatherExamples(), norm(), ImageChoice (+8 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "ShareReceiverPage.tsx"
Cohesion: 0.17
Nodes (23): lucide-react, SourcesPage, Card(), CaptureGuide(), CandidateList(), inboxCount(), OcrImport(), SubtitleImport() (+15 more)

### Community 37 - "HanziWriterViews.tsx"
Cohesion: 0.29
Nodes (14): buildIcs(), isReminderDue(), localDayKey(), pad(), parseTime(), ReminderSettings(), toggle(), checkNow() (+6 more)

### Community 38 - "data-schema.ts"
Cohesion: 0.09
Nodes (18): zod@^4.6.7, zod, appLevel(), ExampleSchema, LanguageSchema, LEVEL_RANK, LevelSchema, RadicalBreakdown (+10 more)

### Community 39 - "VocaMaster"
Cohesion: 0.14
Nodes (13): 10. Cấu trúc thư mục, 11. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Đồng bộ giữa các thiết bị (không bắt buộc), 6. Bắt câu (+5 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "PageHeader"
Cohesion: 0.16
Nodes (23): Task 2: Hangman page and route, Thiết kế, react-router, EmptyState(), PageHeader(), selectClass, isTyping(), useKeys() (+15 more)

### Community 42 - "Layout.tsx"
Cohesion: 0.19
Nodes (16): Brand(), Layout(), NAV, ProgressCard(), SideLink(), RankSeal(), StreakFlame(), XpBar() (+8 more)

### Community 43 - "ActiveClock"
Cohesion: 0.26
Nodes (4): ActiveClock, ACTIVITY, IDLE_GAP_MS, clockAt()

### Community 44 - "Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)"
Cohesion: 0.18
Nodes (10): EN A2 (20/1411), EN B1 (20/2445), EN B2 (20/2778), EN C1 (20/1064), Mẫu kiểm tra thủ công (20 mục/cấp, seed 42), ZH HSK1 (20/508), ZH HSK2 (20/752), ZH HSK3 (20/955) (+2 more)

### Community 45 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, data:enrich, data:fetch, data:normalize, data:validate, dev, preview (+3 more)

### Community 46 - "vitest"
Cohesion: 0.15
Nodes (9): vitest, now, importWordsCsv(), Candidate, OCR_LANGS, DetectedLanguage, detectLanguage(), parseSubtitles() (+1 more)

### Community 47 - "LibraryPage.tsx"
Cohesion: 0.16
Nodes (6): onLocalChange(), SyncKind, lastTouched(), SyncEngine, device(), KindAdapter

### Community 48 - "WordCard"
Cohesion: 0.14
Nodes (13): Global Constraints, Luyện viết chữ Hán Implementation Plan, Review Focus, Task 1: `pickWritingRound`, Task 2: `WritingPage` + route + link, exampleFor(), hanCount(), pickWritingRound() (+5 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "chinese.ts"
Cohesion: 0.20
Nodes (12): FINAL_VI, FINALS, INITIAL_VI, INITIALS, MARK, PALATAL, placeTone(), RETROFLEX (+4 more)

### Community 51 - "Language"
Cohesion: 0.15
Nodes (27): DataDecksPage, LangMark(), deckTitle(), importSituations(), importWordDeck(), loadManifest(), Manifest, setDeckEnabled() (+19 more)

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - "VocaDB"
Cohesion: 0.15
Nodes (18): dexie, VocaDB, Deck, Dialogue, DialogueLine, ReviewLog, SentenceCard, Setting (+10 more)

### Community 54 - "LearnPage.tsx"
Cohesion: 0.20
Nodes (14): fake-indexeddb, Register, SentenceSource, addInboxSentence(), ensureDeck(), refreshCount(), saveUserWord(), SentenceEdits (+6 more)

### Community 55 - "legacyRoutes.ts"
Cohesion: 0.36
Nodes (5): Highlighted(), SentenceKeyword, escapeRegExp(), Span, splitBySpans()

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 57 - "lessons-data.test.ts"
Cohesion: 0.15
Nodes (14): all, DATA, EN_ORDER, enCoverage(), enLowest, enWords, files, knownZh() (+6 more)

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 59 - "SyncEngine"
Cohesion: 0.39
Nodes (5): ManifestDeck, levelLadder(), ORDER, starterPlan(), decks

### Community 63 - "SpeechNotice.tsx"
Cohesion: 0.13
Nodes (23): buildQueue(), mixByRatio(), QueueItem, reinsertOffset(), spread(), food, ACTIVE_SESSION_KEY, chain (+15 more)

### Community 64 - "BulkMove.tsx"
Cohesion: 0.33
Nodes (12): defaultDeckTitle(), userSentenceDeck(), saveLinesToLibrary(), defaultDeckId(), kindOf(), MoveBar(), move(), Table (+4 more)

### Community 65 - "vite.config.ts"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 66 - "FreeSpeakingPage.tsx"
Cohesion: 0.60
Nodes (5): HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice()

### Community 67 - "engine.ts"
Cohesion: 0.25
Nodes (14): adjForms(), ADJS, containsEnglishWord(), englishMatchPatterns(), englishWordForms(), MODALS, nounForms(), PLURALS (+6 more)

### Community 68 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 69 - "App.tsx"
Cohesion: 0.07
Nodes (28): react-dom@^19.3.1, react-dom, AddPage, App(), BackupPage, DictationLessonPage, DictationPage, FreeSpeakingPage (+20 more)

### Community 70 - "WordCard"
Cohesion: 0.20
Nodes (10): WordCard, Question, ChoiceSpec, IntroSpec, SpecContext, ctx(), now, pool (+2 more)

### Community 71 - "legacyRoutes.ts"
Cohesion: 0.33
Nodes (5): HASHES, KEYS, legacyUrl(), PATHS, VALUES

### Community 72 - "Review Focus"
Cohesion: 0.40
Nodes (4): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Review Focus, Task 4: Final check

### Community 73 - "Thiết kế: game Hangman tiếng Anh ("Mèo leo thang")"
Cohesion: 0.40
Nodes (4): Cách tiếp cận đã chọn, Mục đích, Thiết kế: game Hangman tiếng Anh ("Mèo leo thang"), Để người làm tự quyết

### Community 74 - "package.json"
Cohesion: 0.14
Nodes (13): allowScripts, esbuild@0.28.2, tesseract.js, @types/react-dom@^19.3.0, @types/unbzip2-stream@^1.4.3, unbzip2-stream@^1.4.3, name, private (+5 more)

### Community 75 - "cloud.ts"
Cohesion: 0.16
Nodes (25): Button(), loadCloud(), SYNC_URL, alertText(), EmailLoginForm(), SyncInteractionDialog(), TITLES, PHASE_LABEL (+17 more)

## Knowledge Gaps
- **1 isolated node(s):** `./tsconfig.app.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 494 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Language` connect `VocaDB` to `ImagePicker.tsx`, `comprehensible.ts`, `useSettings`, `ai.ts`, `data-schema.ts`, `db`, `SessionPage.tsx`, `importer.test.ts`, `DictationLessonPage.tsx`, `settings.ts`, `TopicDetailPage.tsx`, `lib/examples.ts`, `cx`, `SessionPage`, `spec.ts`, `LookupProvider.tsx`, `validate.ts`, `LearnPage.tsx`, `english.ts`, `ShareReceiverPage.tsx`, `data-schema.ts`, `PageHeader`, `Language`, `LearnPage.tsx`, `legacyRoutes.ts`, `SyncEngine`, `FreeSpeakingPage.tsx`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `comprehensible.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10359408033826638 - nodes in this community are weakly interconnected._
- **Why does `cx()` connect `cx` to `useSettings`, `ai.ts`, `db`, `JourneyPage.tsx`, `HomePage.tsx`, `SessionPage.tsx`, `DictationLessonPage.tsx`, `OnboardingPage.tsx`, `settings.ts`, `chinese.ts`, `TopicDetailPage.tsx`, `SessionPage`, `LookupProvider.tsx`, `Importers.tsx`, `LearnPage.tsx`, `InboxPanel.tsx`, `english.ts`, `ShareReceiverPage.tsx`, `HanziWriterViews.tsx`, `PageHeader`, `Layout.tsx`, `vitest`, `Language`, `BulkMove.tsx`, `FreeSpeakingPage.tsx`, `cloud.ts`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `ImagePicker.tsx`, `comprehensible.ts`, `useSettings`, `ai.ts`, `db`, `JourneyPage.tsx`, `SessionPage.tsx`, `importer.test.ts`, `DictationLessonPage.tsx`, `OnboardingPage.tsx`, `vitest`, `settings.ts`, `chinese.ts`, `TopicDetailPage.tsx`, `devDependencies`, `lib/examples.ts`, `cx`, `SessionPage`, `spec.ts`, `validate.ts`, `Importers.tsx`, `LearnPage.tsx`, `SessionPage.tsx`, `InboxPanel.tsx`, `english.ts`, `ShareReceiverPage.tsx`, `HanziWriterViews.tsx`, `data-schema.ts`, `PageHeader`, `ActiveClock`, `WordCard`, `chinese.ts`, `VocaDB`, `LearnPage.tsx`, `legacyRoutes.ts`, `lessons-data.test.ts`, `SyncEngine`, `SpeechNotice.tsx`, `engine.ts`, `WordCard`, `legacyRoutes.ts`, `package.json`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Should `useSettings` be split into smaller, more focused modules?**
  _Cohesion score 0.08874912648497554 - nodes in this community are weakly interconnected._
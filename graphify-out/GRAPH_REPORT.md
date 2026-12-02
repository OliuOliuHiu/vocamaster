# Graph Report - vol_app  (2026-12-02)

## Corpus Check
- 696 files · ~4,837,124 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 15 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 1663 nodes · 5746 edges · 76 communities (73 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 62 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b12bb533`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- cloud.ts
- prefill.ts
- study/store.ts
- dependencies
- SettingsPage.tsx
- ImagePicker.tsx
- importer.ts
- cx
- InboxPanel.tsx
- data-schema.ts
- validate.ts
- db
- HandsFreePage.tsx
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
- useSettings
- compilerOptions
- spec.ts
- english.ts
- vite.config.ts
- comprehensible.ts
- ui.tsx
- SessionPage
- LibraryPage.tsx
- resilience.test.ts
- compilerOptions
- Exercises.tsx
- themes.ts
- WordComposer.tsx
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- db
- App.tsx
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- Importers.tsx
- engine.ts
- Button
- extras
- PlacementQuiz.tsx
- cx
- reminder-sw.js
- types.ts
- LookupProvider.tsx
- WordComposer.tsx
- Rà soát câu ví dụ (cập nhật 2026-11-15)
- settings.ts
- vercel.json
- update.test.ts
- tsconfig.json
- CLAUDE.md
- dev-entrypoint.sh
- useStudyReminder.ts
- ladder.ts
- sync/capture.ts
- TopicDetailPage.tsx
- plan.ts
- tsconfig.test.json
- legacyRoutes.ts
- SpeechNotice.tsx
- package.json
- starter.ts
- fsrs.ts
- allowScripts
- queue.ts

## God Nodes (most connected - your core abstractions)
1. `cx()` - 147 edges
2. `Button()` - 98 edges
3. `Card()` - 78 edges
4. `useSettings()` - 71 edges
5. `Language` - 70 edges
6. `SessionPage()` - 61 edges
7. `react` - 59 edges
8. `vitest` - 55 edges
9. `db` - 51 edges
10. `lucide-react` - 50 edges

## Surprising Connections (you probably didn't know these)
- `Task 1: Game logic` --references--> `WordCard`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/db/types.ts
- `Cách tiếp cận đã chọn` --references--> `practiceHref()`  [INFERRED]
  docs/superpowers/specs/2026-11-30-hangman-design.md → src/features/study/items.ts
- `Task 2: Hangman page and route` --references--> `MatchGamePage()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/pages/MatchGamePage.tsx
- `Review Focus` --references--> `useKeys()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/hooks/useKeys.ts
- `Thiết kế` --references--> `useKeys()`  [INFERRED]
  docs/superpowers/specs/2026-11-30-hangman-design.md → src/hooks/useKeys.ts

## Import Cycles
- None detected.

## Communities (76 total, 3 thin omitted)

### Community 0 - "cloud.ts"
Cohesion: 0.15
Nodes (14): errText(), initSync(), listeners, logout(), restore(), setStatus(), start(), status (+6 more)

### Community 1 - "prefill.ts"
Cohesion: 0.12
Nodes (26): vitest, aiPatch(), AiWordInfo, emptyDraft(), prefillWord(), resolveEnglishBase(), run, swimming (+18 more)

### Community 2 - "study/store.ts"
Cohesion: 0.21
Nodes (22): buildSessionQueue(), Candidate, Due, dueCards(), enabledDeckIds(), Fresh, getDailyCounts(), inScope() (+14 more)

### Community 3 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, @anthropic-ai/sdk@^1.3.0, dexie@^4.4.7, dexie-cloud-addon@^4.4.16, dexie-react-hooks@^4.4.0, emojilib@^4.0.3, hanzi-writer@^3.7.3, lucide-react@^1.64.0 (+11 more)

### Community 4 - "SettingsPage.tsx"
Cohesion: 0.09
Nodes (45): SettingsPage, newCardsForMinutes(), useSpeak(), canSpeak(), effectiveRate(), hasVoice(), isRoboticVoice(), listVoices() (+37 more)

### Community 5 - "ImagePicker.tsx"
Cohesion: 0.13
Nodes (24): StoredImage(), ImageRef, ImagePicker(), KEY_HELP, PendingImage, EmojiData, loadEmojiData(), STOP (+16 more)

### Community 6 - "importer.ts"
Cohesion: 0.12
Nodes (31): buildSituationCards(), buildWordCard(), companionContent(), linkKeywords(), situationDeckId(), SituationFileSchema, deckTitle(), Fetcher (+23 more)

### Community 7 - "cx"
Cohesion: 0.11
Nodes (26): AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, batchStates(), collectBatches(), confirm() (+18 more)

### Community 8 - "InboxPanel.tsx"
Cohesion: 0.14
Nodes (24): @anthropic-ai/sdk, enrichWordWithAi(), deleteSentence(), SuggestBadge(), InboxSentence(), KeywordPreview, KeywordPreviews(), makeWordDraft() (+16 more)

### Community 9 - "data-schema.ts"
Cohesion: 0.10
Nodes (19): zod@^4.6.7, zod, CollocationSchema, EN_LEVELS, Example, ExampleSchema, LanguageSchema, LEVEL_RANK (+11 more)

### Community 10 - "validate.ts"
Cohesion: 0.10
Nodes (34): { ctx, zhRaw }, proposals, raws, cachedIds(), download(), main(), Source, SOURCES (+26 more)

### Community 11 - "db"
Cohesion: 0.21
Nodes (20): defaultDeckTitle(), defaultDeckId(), kindOf(), MoveBar(), move(), Table, useDecks(), SentenceEditor() (+12 more)

### Community 12 - "HandsFreePage.tsx"
Cohesion: 0.15
Nodes (16): HandsFreePage, MatchGamePage, FlipCard(), defaultLanguage(), useDefaultLanguage(), HandsFreePage(), Item, loadItems() (+8 more)

### Community 13 - "StatsPage.tsx"
Cohesion: 0.05
Nodes (81): Brand(), Layout(), NAV, ProgressCard(), SideLink(), DayStamp(), RankSeal(), StreakFlame() (+73 more)

### Community 14 - "resilience.test.ts"
Cohesion: 0.14
Nodes (20): CardType, CardCapabilities, QueueItem, ACTIVE_SESSION_KEY, chain, clearActiveSession(), dayOf(), enqueue() (+12 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "time.ts"
Cohesion: 0.15
Nodes (20): DailyCounts, cardCosts(), counted(), countedMs(), DailyGoal, estimateSessionMinutes(), EXTRA_ROUND_SEC, forgetRate() (+12 more)

### Community 17 - "BackupPage.tsx"
Cohesion: 0.09
Nodes (37): BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), chooseBackupDir(), DirHandle, filesToPrune(), folderBackupSupported() (+29 more)

### Community 18 - "OnboardingPage.tsx"
Cohesion: 0.08
Nodes (24): SyncDB, diff(), Dirty, lastTouched(), SyncItem, ADAPTERS, Card, cardPersonal() (+16 more)

### Community 19 - "chinese.ts"
Cohesion: 0.21
Nodes (18): erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin(), syllablesInSentence(), check(), applyTone() (+10 more)

### Community 20 - "normalize.ts"
Cohesion: 0.18
Nodes (27): log(), readLines(), buildCedict(), buildChinese(), buildCvdictCompact(), buildEnglish(), CsvRow, cvKey() (+19 more)

### Community 21 - "images.ts"
Cohesion: 0.07
Nodes (55): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Review Focus, Task 1: Game logic, Task 2: Hangman page and route, Task 3: Entry points, Task 4: Final check, Cách tiếp cận đã chọn (+47 more)

### Community 22 - "package.json"
Cohesion: 0.12
Nodes (17): devDependencies, csv-parse@^7.0.3, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, @types/react@^19.3.0, @types/react-dom@^19.3.0, @types/unbzip2-stream@^1.4.3, typescript@^7.0.2 (+9 more)

### Community 23 - "lib/examples.ts"
Cohesion: 0.14
Nodes (20): buildCandidates(), gatherExamples(), norm(), now, isHan(), buildSentenceIndex(), ExampleCandidate, findSentencesWithWord() (+12 more)

### Community 24 - "SpeechPractice.tsx"
Cohesion: 0.07
Nodes (49): pinyin-pro, DiffView(), applyHintCap(), bestOfAlternatives(), CharPinyin, chineseNumber(), EN_ONES, EN_TENS (+41 more)

### Community 25 - "useSettings"
Cohesion: 0.15
Nodes (27): FreeSpeakingPage, CharReading, ChineseChars(), ChineseText(), HanVietLine(), loadPinyin(), PinyinFn, TONE_CLASS (+19 more)

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "spec.ts"
Cohesion: 0.13
Nodes (27): WordTarget, chooseDistractors(), DistractorCandidate, shuffle(), buildSentenceSpec(), buildSpec(), buildWordSpec(), cap() (+19 more)

### Community 28 - "english.ts"
Cohesion: 0.23
Nodes (14): adjForms(), ADJS, containsEnglishWord(), englishMatchPatterns(), englishWordForms(), MODALS, nounForms(), PLURALS (+6 more)

### Community 29 - "vite.config.ts"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 30 - "comprehensible.ts"
Cohesion: 0.44
Nodes (7): coveredByKnown(), easiest(), isComprehensible(), known, unknownWords(), ensureCompanionSentence(), exampleForWord()

### Community 31 - "ui.tsx"
Cohesion: 0.19
Nodes (15): dexie-react-hooks, lucide-react, react, inputClass, selectClass, StickyActions(), useIsMobile(), Variant (+7 more)

### Community 32 - "SessionPage"
Cohesion: 0.13
Nodes (27): CharProgress, CharState, getCharProgress(), hanChars(), HandwritingMode, handwritingOn(), mark(), markTraced() (+19 more)

### Community 33 - "LibraryPage.tsx"
Cohesion: 0.17
Nodes (20): DeckFilter(), SelectMark(), SelectToggle(), CardStatus, LEECH_LAPSES, sentenceStatus(), STATUS_LABEL, base (+12 more)

### Community 34 - "resilience.test.ts"
Cohesion: 0.16
Nodes (16): food, put(), isNewWord(), isStudyable(), FOUNDATION_IDS, foundationFits(), interleaveFoundation(), SET (+8 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "Exercises.tsx"
Cohesion: 0.14
Nodes (24): AudioButton(), BaseProps, ChoiceExercise(), ExerciseResult, PromptView(), REGISTER, ReorderExercise(), SpeakExercise() (+16 more)

### Community 37 - "themes.ts"
Cohesion: 0.20
Nodes (12): TopicScope, THEME_OVERRIDES, ThemeStats, LABEL_THEME, byId, data, FILES, Theme (+4 more)

### Community 38 - "WordComposer.tsx"
Cohesion: 0.15
Nodes (22): Highlighted(), Register, addInboxSentence(), approveSentence(), ensureDeck(), knownWordsIn(), refreshCount(), saveUserWord() (+14 more)

### Community 39 - "VocaMaster"
Cohesion: 0.14
Nodes (13): 10. Cấu trúc thư mục, 11. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Đồng bộ giữa các thiết bị (không bắt buộc), 6. Bắt câu (+5 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "db"
Cohesion: 0.20
Nodes (9): fake-indexeddb, db, DeckScope, deckScope(), learn(), applyLadder(), loadStudyCard(), promoteCard() (+1 more)

### Community 42 - "App.tsx"
Cohesion: 0.07
Nodes (34): react-router, AddPage, ApiKeysPage, App(), BackupPage, DialoguePage, DialoguesPage, GuidePage (+26 more)

### Community 43 - "ActiveClock"
Cohesion: 0.24
Nodes (5): ActiveClock, ACTIVITY, IDLE_GAP_MS, clockAt(), useActiveClock()

### Community 44 - "Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)"
Cohesion: 0.18
Nodes (10): EN A2 (20/1411), EN B1 (20/2445), EN B2 (20/2778), EN C1 (20/1064), Mẫu kiểm tra thủ công (20 mục/cấp, seed 42), ZH HSK1 (20/508), ZH HSK2 (20/752), ZH HSK3 (20/955) (+2 more)

### Community 45 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, data:enrich, data:fetch, data:normalize, data:validate, dev, preview (+3 more)

### Community 46 - "Importers.tsx"
Cohesion: 0.22
Nodes (7): importWordsCsv(), Candidate, OCR_LANGS, DetectedLanguage, detectLanguage(), parseSubtitles(), SubtitleCue

### Community 47 - "engine.ts"
Cohesion: 0.16
Nodes (5): onLocalChange(), SyncKind, SyncEngine, device(), KindAdapter

### Community 48 - "Button"
Cohesion: 0.24
Nodes (15): hanzi-writer, RadicalChips(), Button(), charDataLoader(), HandwritingPractice(), loadWriter(), strokeColors(), StrokeOrder() (+7 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "PlacementQuiz.tsx"
Cohesion: 0.27
Nodes (10): knownBands(), pickPlacementQuestions(), PlacementWord, words, wordsInBands(), PLACEMENT_BANDS, PlacementOutcome, PlacementQuiz() (+2 more)

### Community 51 - "cx"
Cohesion: 0.15
Nodes (27): DataDecksPage, LangMark(), ToastMessage, useToast(), Card(), cx(), setDeckEnabled(), CaptureGuide() (+19 more)

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - "types.ts"
Cohesion: 0.15
Nodes (22): LinkableWord, NEW_STUDY_STATE, SENTENCE_PERSONAL_FIELDS, SituationFile, SituationSentenceSchema, USER_FIELDS, VocaDB, Deck (+14 more)

### Community 54 - "LookupProvider.tsx"
Cohesion: 0.35
Nodes (10): DeckSelect(), deckTitleOf(), ensureDefaultDeck(), readLast(), useDeckChoice(), userWordDeck(), lookupWord(), LookupContext (+2 more)

### Community 55 - "WordComposer.tsx"
Cohesion: 0.19
Nodes (17): zhFont(), clearComposerDraft(), ComposerDraft, loadComposerDraft(), saveComposerDraft(), ExampleOption, ImageChoice, findExistingWord() (+9 more)

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 57 - "settings.ts"
Cohesion: 0.22
Nodes (7): TopicChoice, KeyName, LABEL, AppSettings, emit(), listeners, optimistic

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 59 - "update.test.ts"
Cohesion: 0.15
Nodes (13): ManifestDeck, A, apple(), B, importWith(), meta, P, pear() (+5 more)

### Community 63 - "useStudyReminder.ts"
Cohesion: 0.28
Nodes (14): buildIcs(), isReminderDue(), localDayKey(), pad(), parseTime(), ReminderSettings(), toggle(), checkNow() (+6 more)

### Community 64 - "ladder.ts"
Cohesion: 0.14
Nodes (13): LadderLevel, AnswerSignal, EXERCISE_LABEL, FAST_MS, LADDER_LABEL, LadderResult, RATING_LABEL, SENTENCE_KINDS (+5 more)

### Community 65 - "sync/capture.ts"
Cohesion: 0.20
Nodes (6): dexie, captureMiddleware, ChangeListener, listeners, newUid(), TABLE_KIND

### Community 66 - "TopicDetailPage.tsx"
Cohesion: 0.13
Nodes (31): LearnPage, EmptyState(), ProgressBar(), isCompanionDeck(), Kbd(), TopicBanner(), parseTopicScope(), topicDetailHref() (+23 more)

### Community 67 - "plan.ts"
Cohesion: 0.35
Nodes (10): SentenceSource, findExistingWordOrLemma(), addCaptured(), QuickAdd(), bookmarkletCode(), captureLanguage(), cleanCaptured(), isSingleWord() (+2 more)

### Community 68 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 69 - "legacyRoutes.ts"
Cohesion: 0.33
Nodes (5): HASHES, KEYS, legacyUrl(), PATHS, VALUES

### Community 70 - "SpeechNotice.tsx"
Cohesion: 0.60
Nodes (5): HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice()

### Community 71 - "package.json"
Cohesion: 0.18
Nodes (10): ts-fsrs@^6.0.0, tsx@^4.23.15, @types/node@^26.6.6, name, private, type, version, ts-fsrs (+2 more)

### Community 72 - "starter.ts"
Cohesion: 0.40
Nodes (4): RANK, starterRank(), ZH_STARTER, byRoute()

### Community 73 - "fsrs.ts"
Cohesion: 0.50
Nodes (4): isShortTerm(), reviewCard(), scheduler(), schedulers

### Community 74 - "allowScripts"
Cohesion: 0.67
Nodes (3): allowScripts, esbuild@0.28.2, tesseract.js

### Community 75 - "queue.ts"
Cohesion: 0.73
Nodes (4): buildQueue(), mixByRatio(), reinsertOffset(), spread()

## Knowledge Gaps
- **1 isolated node(s):** `./tsconfig.app.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 427 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Language` connect `types.ts` to `prefill.ts`, `study/store.ts`, `SettingsPage.tsx`, `importer.ts`, `cx`, `InboxPanel.tsx`, `data-schema.ts`, `validate.ts`, `db`, `HandsFreePage.tsx`, `BackupPage.tsx`, `OnboardingPage.tsx`, `images.ts`, `lib/examples.ts`, `SpeechPractice.tsx`, `useSettings`, `spec.ts`, `comprehensible.ts`, `SessionPage`, `LibraryPage.tsx`, `resilience.test.ts`, `Exercises.tsx`, `themes.ts`, `WordComposer.tsx`, `Importers.tsx`, `cx`, `LookupProvider.tsx`, `WordComposer.tsx`, `settings.ts`, `update.test.ts`, `TopicDetailPage.tsx`, `plan.ts`, `SpeechNotice.tsx`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `prefill.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11742424242424243 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `prefill.ts` to `SettingsPage.tsx`, `ImagePicker.tsx`, `importer.ts`, `db`, `HandsFreePage.tsx`, `StatsPage.tsx`, `time.ts`, `BackupPage.tsx`, `chinese.ts`, `images.ts`, `package.json`, `lib/examples.ts`, `SpeechPractice.tsx`, `spec.ts`, `english.ts`, `comprehensible.ts`, `SessionPage`, `LibraryPage.tsx`, `resilience.test.ts`, `themes.ts`, `WordComposer.tsx`, `db`, `ActiveClock`, `Importers.tsx`, `PlacementQuiz.tsx`, `types.ts`, `WordComposer.tsx`, `settings.ts`, `update.test.ts`, `useStudyReminder.ts`, `plan.ts`, `legacyRoutes.ts`, `package.json`, `starter.ts`, `queue.ts`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Why does `react` connect `ui.tsx` to `cloud.ts`, `dependencies`, `SettingsPage.tsx`, `ImagePicker.tsx`, `importer.ts`, `InboxPanel.tsx`, `db`, `HandsFreePage.tsx`, `StatsPage.tsx`, `BackupPage.tsx`, `images.ts`, `SpeechPractice.tsx`, `useSettings`, `SessionPage`, `LibraryPage.tsx`, `Exercises.tsx`, `App.tsx`, `ActiveClock`, `Importers.tsx`, `Button`, `PlacementQuiz.tsx`, `cx`, `LookupProvider.tsx`, `WordComposer.tsx`, `settings.ts`, `useStudyReminder.ts`, `TopicDetailPage.tsx`, `plan.ts`, `SpeechNotice.tsx`, `package.json`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Should `SettingsPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09333333333333334 - nodes in this community are weakly interconnected._
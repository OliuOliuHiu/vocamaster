# Graph Report - vol_app  (2026-12-09)

## Corpus Check
- 703 files · ~4,840,883 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 15 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 1710 nodes · 5929 edges · 72 communities (68 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 64 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `aaf31224`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- TopicDetailPage.tsx
- types.ts
- study/store.ts
- dependencies
- speech.ts
- ImagePicker.tsx
- update.test.ts
- SpeechPractice.tsx
- cx
- Exercises.tsx
- validate.ts
- practiceHref
- ladder.ts
- HomePage.tsx
- InboxPanel.tsx
- tools
- LibraryPage.tsx
- BackupPage.tsx
- OnboardingPage.tsx
- lucide-react
- normalize.ts
- useSettings
- package.json
- lib/examples.ts
- cx
- SpeechPractice.tsx
- compilerOptions
- spec.ts
- WordEditor.tsx
- vite.config.ts
- HangmanPage.tsx
- LearnPage.tsx
- SessionPage.tsx
- db
- WordComposer.tsx
- compilerOptions
- Importers.tsx
- fsrs.ts
- Button
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- react
- App.tsx
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- writing.ts
- SyncEngine
- MatchGamePage.tsx
- extras
- themes.ts
- DataDecksPage.tsx
- reminder-sw.js
- types.ts
- add/store.ts
- SpeechNotice.tsx
- Rà soát câu ví dụ (cập nhật 2026-11-15)
- comprehensible.ts
- vercel.json
- tsconfig.json
- CLAUDE.md
- dev-entrypoint.sh
- resilience.test.ts
- LookupProvider.tsx
- HandsFreePage.tsx
- TopicDetailPage.tsx
- english.ts
- tsconfig.test.json
- ShareReceiverPage.tsx
- allowScripts
- queue.ts
- 2026-12-06-hanzi-writing-design.md

## God Nodes (most connected - your core abstractions)
1. `cx()` - 151 edges
2. `Button()` - 101 edges
3. `Card()` - 80 edges
4. `useSettings()` - 72 edges
5. `Language` - 64 edges
6. `SessionPage()` - 61 edges
7. `react` - 60 edges
8. `vitest` - 57 edges
9. `db` - 52 edges
10. `lucide-react` - 50 edges

## Surprising Connections (you probably didn't know these)
- `Task 2: `WritingPage` + route + link` --references--> `WritingPage()`  [INFERRED]
  docs/superpowers/plans/2026-12-06-hanzi-writing.md → src/pages/WritingPage.tsx
- `Task 1: Game logic` --references--> `WordCard`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/db/types.ts
- `Task 2: Hangman page and route` --references--> `pickRound()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/features/games/hangman.ts
- `Task 1: Game logic` --references--> `meaningOf()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/features/study/spec.ts
- `Task 2: Hangman page and route` --references--> `guessWord()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/features/games/hangman.ts

## Import Cycles
- 2-file cycle: `src/components/Mascot.tsx -> src/components/ui.tsx -> src/components/Mascot.tsx`

## Communities (72 total, 4 thin omitted)

### Community 0 - "TopicDetailPage.tsx"
Cohesion: 0.12
Nodes (18): errText(), initSync(), listeners, logout(), restore(), setStatus(), start(), status (+10 more)

### Community 1 - "types.ts"
Cohesion: 0.15
Nodes (20): linkKeywords(), AiWordInfo, resolveEnglishBase(), findExistingWord(), loadTatoebaIndex(), lookupWord(), clean(), shortViMeaning() (+12 more)

### Community 2 - "study/store.ts"
Cohesion: 0.15
Nodes (26): LadderLevel, LadderResult, RANK, starterRank(), ZH_STARTER, AnswerOutcome, buildSessionQueue(), byRoute() (+18 more)

### Community 3 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, @anthropic-ai/sdk@^1.3.0, dexie@^4.4.7, dexie-cloud-addon@^4.4.16, dexie-react-hooks@^4.4.0, emojilib@^4.0.3, hanzi-writer@^3.7.3, lucide-react@^1.64.0 (+11 more)

### Community 4 - "speech.ts"
Cohesion: 0.11
Nodes (39): newCardsForMinutes(), canSpeak(), effectiveRate(), hasVoice(), isRoboticVoice(), listVoices(), loadVoices(), matchesLanguage() (+31 more)

### Community 5 - "ImagePicker.tsx"
Cohesion: 0.06
Nodes (55): @anthropic-ai/sdk, ImageRef, ImagePicker(), InlineImageKey(), submit(), KEY_HELP, PendingImage, Prompt (+47 more)

### Community 6 - "update.test.ts"
Cohesion: 0.15
Nodes (13): ManifestDeck, A, apple(), B, importWith(), meta, P, pear() (+5 more)

### Community 7 - "SpeechPractice.tsx"
Cohesion: 0.08
Nodes (44): AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, batchStates(), cachedIds(), collectBatches() (+36 more)

### Community 8 - "cx"
Cohesion: 0.10
Nodes (19): zod@^4.6.7, zod, CollocationSchema, EN_LEVELS, ExampleSchema, LanguageSchema, LEVEL_RANK, LevelSchema (+11 more)

### Community 9 - "Exercises.tsx"
Cohesion: 0.24
Nodes (19): HanVietLine(), RadicalChips(), DiffView(), zhFont(), CopybookWord(), HandwritingPractice(), AudioButton(), ChoiceExercise() (+11 more)

### Community 10 - "validate.ts"
Cohesion: 0.14
Nodes (25): { ctx, zhRaw }, proposals, raws, NORMALIZED_DIR, erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence() (+17 more)

### Community 11 - "practiceHref"
Cohesion: 0.14
Nodes (12): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Review Focus, Task 3: Entry points, Task 4: Final check, Cách tiếp cận đã chọn, Mục đích, Thiết kế: game Hangman tiếng Anh ("Mèo leo thang") (+4 more)

### Community 12 - "ladder.ts"
Cohesion: 0.11
Nodes (19): CardType, ExerciseResult, reviewCard(), scheduler(), schedulers, AnswerSignal, CardCapabilities, EXERCISE_LABEL (+11 more)

### Community 13 - "HomePage.tsx"
Cohesion: 0.09
Nodes (47): vitest, ReviewLog, CharProgress, CharState, getCharProgress(), hanChars(), HandwritingMode, mark() (+39 more)

### Community 14 - "InboxPanel.tsx"
Cohesion: 0.19
Nodes (18): enrichWordWithAi(), aiPatch(), emptyDraft(), prefillWord(), run, swimming, tatoeba, deleteSentence() (+10 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "LibraryPage.tsx"
Cohesion: 0.14
Nodes (22): DailyCounts, planSession(), cardCosts(), counted(), countedMs(), DailyGoal, dailyGoal(), estimateSessionMinutes() (+14 more)

### Community 17 - "BackupPage.tsx"
Cohesion: 0.06
Nodes (64): BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), chooseBackupDir(), DirHandle, filesToPrune(), folderBackupSupported() (+56 more)

### Community 18 - "OnboardingPage.tsx"
Cohesion: 0.09
Nodes (21): diff(), Dirty, SyncItem, ADAPTERS, Card, cardPersonal(), deckAdapter, DEVICE_ONLY_APP (+13 more)

### Community 19 - "lucide-react"
Cohesion: 0.07
Nodes (52): lucide-react, Brand(), Layout(), NAV, ProgressCard(), SideLink(), Mascot(), MascotName (+44 more)

### Community 20 - "normalize.ts"
Cohesion: 0.18
Nodes (27): log(), readLines(), buildCedict(), buildChinese(), buildCvdictCompact(), buildEnglish(), CsvRow, cvKey() (+19 more)

### Community 21 - "useSettings"
Cohesion: 0.22
Nodes (17): WritingPage, TONE_CLASS, GridCell(), HanziGrid(), isHan(), PageHeader(), useDefaultLanguage(), useSpeak() (+9 more)

### Community 22 - "package.json"
Cohesion: 0.10
Nodes (25): devDependencies, csv-parse@^7.0.3, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, tsx@^4.23.15, @types/node@^26.6.6, @types/react@^19.3.0, @types/react-dom@^19.3.0 (+17 more)

### Community 23 - "lib/examples.ts"
Cohesion: 0.11
Nodes (30): buildCandidates(), gatherExamples(), norm(), now, applyTone(), containsChineseWord(), countHanzi(), isHan() (+22 more)

### Community 24 - "cx"
Cohesion: 0.15
Nodes (29): CharReading, ChineseChars(), ChineseText(), loadPinyin(), PinyinFn, useCharReadings(), InteractiveText(), Token (+21 more)

### Community 25 - "SpeechPractice.tsx"
Cohesion: 0.07
Nodes (48): pinyin-pro, applyHintCap(), bestOfAlternatives(), CharPinyin, chineseNumber(), EN_ONES, EN_TENS, englishNumberWords() (+40 more)

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "spec.ts"
Cohesion: 0.12
Nodes (29): WordTarget, chooseDistractors(), buildSentenceSpec(), buildSpec(), buildWordSpec(), cap(), capabilities(), choice() (+21 more)

### Community 28 - "WordEditor.tsx"
Cohesion: 0.25
Nodes (12): knownBands(), pickPlacementQuestions(), PlacementWord, words, wordsInBands(), applyPlacement(), PLACEMENT_BANDS, PlacementOutcome (+4 more)

### Community 29 - "vite.config.ts"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 30 - "HangmanPage.tsx"
Cohesion: 0.11
Nodes (36): Task 1: Game logic, COLORS, Confetti(), allRevealed(), comboMultiplier(), guessLetter(), guessWord(), Hint (+28 more)

### Community 31 - "LearnPage.tsx"
Cohesion: 0.19
Nodes (15): LearnPage, TopicsPage, Kbd(), TopicBanner(), topicDetailHref(), ICON, ThemeIcon(), TONE (+7 more)

### Community 32 - "SessionPage.tsx"
Cohesion: 0.09
Nodes (42): handwritingOn(), isShortTerm(), decodeItems(), availableExercises(), pickExercise(), practiceExercises(), suggestRating(), QueueItem (+34 more)

### Community 33 - "db"
Cohesion: 0.19
Nodes (25): inputClass, selectClass, db, defaultDeckTitle(), defaultDeckId(), kindOf(), MoveBar(), move() (+17 more)

### Community 34 - "WordComposer.tsx"
Cohesion: 0.20
Nodes (15): clearComposerDraft(), ComposerDraft, loadComposerDraft(), saveComposerDraft(), ExampleOption, ImageChoice, SuggestableField, SuggestSource (+7 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "Importers.tsx"
Cohesion: 0.15
Nodes (16): AddPage, ToastMessage, useToast(), Candidate, CandidateList(), inboxCount(), OCR_LANGS, OcrImport() (+8 more)

### Community 37 - "fsrs.ts"
Cohesion: 0.29
Nodes (4): captureMiddleware, ChangeListener, listeners, TABLE_KIND

### Community 38 - "Button"
Cohesion: 0.14
Nodes (22): GuidePage, Badge(), Button(), Card(), StickyActions(), useIsMobile(), Variant, VARIANTS (+14 more)

### Community 39 - "VocaMaster"
Cohesion: 0.14
Nodes (13): 10. Cấu trúc thư mục, 11. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Đồng bộ giữa các thiết bị (không bắt buộc), 6. Bắt câu (+5 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "react"
Cohesion: 0.22
Nodes (14): dexie-react-hooks, hanzi-writer, react, StoredImage(), charDataLoader(), loadWriter(), strokeColors(), StrokeOrder() (+6 more)

### Community 42 - "App.tsx"
Cohesion: 0.06
Nodes (36): react-router, ApiKeysPage, App(), BackupPage, DataDecksPage, DialoguePage, DialoguesPage, FreeSpeakingPage (+28 more)

### Community 43 - "ActiveClock"
Cohesion: 0.24
Nodes (5): ActiveClock, ACTIVITY, IDLE_GAP_MS, clockAt(), useActiveClock()

### Community 44 - "Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)"
Cohesion: 0.18
Nodes (10): EN A2 (20/1411), EN B1 (20/2445), EN B2 (20/2778), EN C1 (20/1064), Mẫu kiểm tra thủ công (20 mục/cấp, seed 42), ZH HSK1 (20/508), ZH HSK2 (20/752), ZH HSK3 (20/955) (+2 more)

### Community 45 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, data:enrich, data:fetch, data:normalize, data:validate, dev, preview (+3 more)

### Community 46 - "writing.ts"
Cohesion: 0.14
Nodes (14): Global Constraints, Luyện viết chữ Hán Implementation Plan, Review Focus, Task 1: `pickWritingRound`, Task 2: `WritingPage` + route + link, exampleFor(), hanCount(), pickWritingRound() (+6 more)

### Community 47 - "SyncEngine"
Cohesion: 0.15
Nodes (6): onLocalChange(), SyncKind, lastTouched(), SyncEngine, device(), KindAdapter

### Community 48 - "MatchGamePage.tsx"
Cohesion: 0.22
Nodes (13): Task 2: Hangman page and route, Thiết kế, DistractorCandidate, shuffle(), playCorrect(), playLevelUp(), playWrong(), tone() (+5 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "themes.ts"
Cohesion: 0.23
Nodes (11): THEME_OVERRIDES, ThemeStats, isThemeId(), LABEL_THEME, byId, data, FILES, Theme (+3 more)

### Community 51 - "DataDecksPage.tsx"
Cohesion: 0.15
Nodes (28): LangMark(), ProgressBar(), buildSituationCards(), situationDeckId(), deckTitle(), importSituations(), importWordDeck(), loadManifest() (+20 more)

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - "types.ts"
Cohesion: 0.10
Nodes (33): dexie, fake-indexeddb, buildWordCard(), LinkableWord, NEW_STUDY_STATE, SENTENCE_PERSONAL_FIELDS, SituationFile, SituationFileSchema (+25 more)

### Community 54 - "add/store.ts"
Cohesion: 0.28
Nodes (13): relinkSentences(), Register, addInboxSentence(), approveSentence(), ensureDeck(), refreshCount(), saveUserWord(), SentenceEdits (+5 more)

### Community 55 - "SpeechNotice.tsx"
Cohesion: 0.60
Nodes (5): HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice()

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 57 - "comprehensible.ts"
Cohesion: 0.32
Nodes (10): companionContent(), refreshCompanions(), coveredByKnown(), easiest(), isComprehensible(), known, unknownWords(), ensureCompanionSentence() (+2 more)

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 63 - "resilience.test.ts"
Cohesion: 0.15
Nodes (9): learn(), applyLadder(), food, put(), loadStudyCard(), recordAnswer(), FOUNDATION_IDS, interleaveFoundation() (+1 more)

### Community 64 - "LookupProvider.tsx"
Cohesion: 0.29
Nodes (10): DeckSelect(), deckTitleOf(), ensureDefaultDeck(), readLast(), useDeckChoice(), userWordDeck(), LookupResult, LookupContext (+2 more)

### Community 65 - "HandsFreePage.tsx"
Cohesion: 0.23
Nodes (11): HandsFreePage, FlipCard(), stopSpeaking(), HandsFreePage(), stop(), Item, loadItems(), Source (+3 more)

### Community 66 - "TopicDetailPage.tsx"
Cohesion: 0.14
Nodes (27): ts-fsrs@^6.0.0, ts-fsrs, isNewWord(), foundationFits(), topicSessionHref(), enabledWords(), foundationWords(), statsFor() (+19 more)

### Community 67 - "english.ts"
Cohesion: 0.16
Nodes (19): Highlighted(), adjForms(), ADJS, containsEnglishWord(), englishMatchPatterns(), englishWordForms(), MODALS, nounForms() (+11 more)

### Community 68 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 69 - "ShareReceiverPage.tsx"
Cohesion: 0.35
Nodes (10): SentenceSource, findExistingWordOrLemma(), addCaptured(), QuickAdd(), bookmarkletCode(), captureLanguage(), cleanCaptured(), isSingleWord() (+2 more)

### Community 74 - "allowScripts"
Cohesion: 0.67
Nodes (3): allowScripts, esbuild@0.28.2, tesseract.js

### Community 77 - "queue.ts"
Cohesion: 0.73
Nodes (4): buildQueue(), mixByRatio(), reinsertOffset(), spread()

## Knowledge Gaps
- **1 isolated node(s):** `./tsconfig.app.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 440 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `HomePage.tsx` to `types.ts`, `study/store.ts`, `speech.ts`, `ImagePicker.tsx`, `update.test.ts`, `cx`, `validate.ts`, `InboxPanel.tsx`, `LibraryPage.tsx`, `BackupPage.tsx`, `lucide-react`, `package.json`, `lib/examples.ts`, `SpeechPractice.tsx`, `spec.ts`, `WordEditor.tsx`, `HangmanPage.tsx`, `SessionPage.tsx`, `db`, `WordComposer.tsx`, `Importers.tsx`, `App.tsx`, `ActiveClock`, `writing.ts`, `MatchGamePage.tsx`, `themes.ts`, `types.ts`, `add/store.ts`, `comprehensible.ts`, `resilience.test.ts`, `TopicDetailPage.tsx`, `english.ts`, `ShareReceiverPage.tsx`, `queue.ts`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `TopicDetailPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11965811965811966 - nodes in this community are weakly interconnected._
- **Why does `Language` connect `types.ts` to `types.ts`, `study/store.ts`, `speech.ts`, `ImagePicker.tsx`, `update.test.ts`, `SpeechPractice.tsx`, `cx`, `Exercises.tsx`, `validate.ts`, `BackupPage.tsx`, `useSettings`, `lib/examples.ts`, `cx`, `SpeechPractice.tsx`, `spec.ts`, `HangmanPage.tsx`, `LearnPage.tsx`, `SessionPage.tsx`, `db`, `WordComposer.tsx`, `MatchGamePage.tsx`, `themes.ts`, `DataDecksPage.tsx`, `add/store.ts`, `SpeechNotice.tsx`, `comprehensible.ts`, `LookupProvider.tsx`, `HandsFreePage.tsx`, `TopicDetailPage.tsx`, `english.ts`, `ShareReceiverPage.tsx`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Should `study/store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14532019704433496 - nodes in this community are weakly interconnected._
- **Why does `cx()` connect `cx` to `speech.ts`, `ImagePicker.tsx`, `Exercises.tsx`, `ladder.ts`, `HomePage.tsx`, `InboxPanel.tsx`, `BackupPage.tsx`, `lucide-react`, `useSettings`, `SpeechPractice.tsx`, `WordEditor.tsx`, `HangmanPage.tsx`, `LearnPage.tsx`, `SessionPage.tsx`, `db`, `WordComposer.tsx`, `Importers.tsx`, `Button`, `react`, `MatchGamePage.tsx`, `DataDecksPage.tsx`, `SpeechNotice.tsx`, `LookupProvider.tsx`, `HandsFreePage.tsx`, `TopicDetailPage.tsx`, `ShareReceiverPage.tsx`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
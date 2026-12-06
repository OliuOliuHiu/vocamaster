# Graph Report - vol_app  (2026-12-06)

## Corpus Check
- 703 files · ~4,840,844 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 15 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 1709 nodes · 5923 edges · 76 communities (72 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 64 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `94c03e65`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- cloud.ts
- dictionary.ts
- study/store.ts
- dependencies
- speech.ts
- ImagePicker.tsx
- Language
- cx
- data-schema.ts
- SettingsPage.tsx
- validate.ts
- Review Focus
- Card
- HomePage.tsx
- LearnPage.tsx
- tools
- time.ts
- BackupPage.tsx
- OnboardingPage.tsx
- chinese.ts
- normalize.ts
- images.ts
- package.json
- lib/examples.ts
- LibraryPage.tsx
- score.ts
- compilerOptions
- spec.ts
- PlacementQuiz.tsx
- vite.config.ts
- HangmanPage.tsx
- useSpeechCapture.ts
- SessionPage.tsx
- manage/store.ts
- WordComposer.tsx
- compilerOptions
- Importers.tsx
- sync/capture.ts
- update.test.ts
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- Button
- App.tsx
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- writing.ts
- engine.ts
- fsrs.ts
- extras
- WordCard
- DataDecksPage.tsx
- reminder-sw.js
- types.ts
- add/store.ts
- findKeywordSpan
- Rà soát câu ví dụ (cập nhật 2026-11-15)
- Thiết kế: game Hangman tiếng Anh ("Mèo leo thang")
- vercel.json
- ai.ts
- tsconfig.json
- CLAUDE.md
- dev-entrypoint.sh
- resilience.test.ts
- WordComposer
- react
- TopicDetailPage.tsx
- english.ts
- tsconfig.test.json
- ShareReceiverPage.tsx
- NotFoundPage.tsx
- Luyện viết chữ Hán Implementation Plan
- plan.ts
- allowScripts
- queue.ts
- 2026-12-06-hanzi-writing-design.md

## God Nodes (most connected - your core abstractions)
1. `cx()` - 151 edges
2. `Button()` - 101 edges
3. `Card()` - 80 edges
4. `useSettings()` - 72 edges
5. `Language` - 66 edges
6. `SessionPage()` - 61 edges
7. `react` - 60 edges
8. `vitest` - 57 edges
9. `db` - 52 edges
10. `lucide-react` - 50 edges

## Surprising Connections (you probably didn't know these)
- `Cách tiếp cận đã chọn` --references--> `practiceHref()`  [INFERRED]
  docs/superpowers/specs/2026-11-30-hangman-design.md → src/features/study/items.ts
- `Task 2: `WritingPage` + route + link` --references--> `WritingPage()`  [INFERRED]
  docs/superpowers/plans/2026-12-06-hanzi-writing.md → src/pages/WritingPage.tsx
- `Task 1: `pickWritingRound`` --references--> `pickWritingRound()`  [INFERRED]
  docs/superpowers/plans/2026-12-06-hanzi-writing.md → src/features/games/writing.ts
- `Task 1: Game logic` --references--> `WordCard`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/db/types.ts
- `Task 1: Game logic` --references--> `comboMultiplier()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/features/games/hangman.ts

## Import Cycles
- 2-file cycle: `src/components/Mascot.tsx -> src/components/ui.tsx -> src/components/Mascot.tsx`

## Communities (76 total, 4 thin omitted)

### Community 0 - "cloud.ts"
Cohesion: 0.14
Nodes (14): errText(), initSync(), listeners, logout(), setStatus(), status, stop(), SyncDB (+6 more)

### Community 1 - "dictionary.ts"
Cohesion: 0.12
Nodes (28): vitest, aiPatch(), AiWordInfo, emptyDraft(), prefillWord(), resolveEnglishBase(), run, swimming (+20 more)

### Community 2 - "study/store.ts"
Cohesion: 0.11
Nodes (36): learn(), coveredByKnown(), easiest(), isComprehensible(), known, unknownWords(), applyLadder(), RANK (+28 more)

### Community 3 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, dexie@^4.4.7, dexie-cloud-addon@^4.4.16, dexie-react-hooks@^4.4.0, emojilib@^4.0.3, hanzi-writer@^3.7.3, lucide-react@^1.64.0, pinyin-pro@^3.29.5 (+11 more)

### Community 4 - "speech.ts"
Cohesion: 0.06
Nodes (66): App(), SpeechPrefsSync(), newCardsForMinutes(), canSpeak(), effectiveRate(), hasVoice(), isRoboticVoice(), listVoices() (+58 more)

### Community 5 - "ImagePicker.tsx"
Cohesion: 0.10
Nodes (28): ImageRef, ImagePicker(), InlineImageKey(), submit(), KEY_HELP, PendingImage, Prompt, checkApiKey() (+20 more)

### Community 6 - "Language"
Cohesion: 0.16
Nodes (17): pinyin-pro, buildWordCard(), companionContent(), LinkableWord, linkKeywords(), SENTENCE_PERSONAL_FIELDS, SituationFile, SituationFileSchema (+9 more)

### Community 7 - "cx"
Cohesion: 0.11
Nodes (26): AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, batchStates(), collectBatches(), confirm() (+18 more)

### Community 8 - "data-schema.ts"
Cohesion: 0.10
Nodes (20): zod@^4.6.7, zod, TatoebaData, CollocationSchema, EN_LEVELS, ExampleSchema, LanguageSchema, LEVEL_RANK (+12 more)

### Community 9 - "SettingsPage.tsx"
Cohesion: 0.14
Nodes (37): CharReading, ChineseChars(), ChineseText(), HanVietLine(), loadPinyin(), PinyinFn, RadicalChips(), TONE_CLASS (+29 more)

### Community 10 - "validate.ts"
Cohesion: 0.10
Nodes (34): { ctx, zhRaw }, proposals, raws, cachedIds(), download(), main(), Source, SOURCES (+26 more)

### Community 11 - "Review Focus"
Cohesion: 0.29
Nodes (6): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Review Focus, Task 3: Entry points, Task 4: Final check, Outcome

### Community 12 - "Card"
Cohesion: 0.26
Nodes (10): FlipCard(), stopSpeaking(), HandsFreePage(), stop(), Item, loadItems(), Source, Step (+2 more)

### Community 13 - "HomePage.tsx"
Cohesion: 0.06
Nodes (71): Brand(), Layout(), NAV, ProgressCard(), SideLink(), Mascot(), MascotName, urls (+63 more)

### Community 14 - "LearnPage.tsx"
Cohesion: 0.11
Nodes (28): LearnPage, TopicsPage, Kbd(), TopicBanner(), TopicScope, topicDetailHref(), THEME_OVERRIDES, ThemeStats (+20 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "time.ts"
Cohesion: 0.14
Nodes (22): DailyCounts, planSession(), cardCosts(), counted(), countedMs(), DailyGoal, dailyGoal(), estimateSessionMinutes() (+14 more)

### Community 17 - "BackupPage.tsx"
Cohesion: 0.06
Nodes (58): BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), chooseBackupDir(), DirHandle, filesToPrune(), folderBackupSupported() (+50 more)

### Community 18 - "OnboardingPage.tsx"
Cohesion: 0.10
Nodes (17): diff(), ADAPTERS, Card, cardPersonal(), deckAdapter, DEVICE_ONLY_APP, imageAdapter, isEmpty() (+9 more)

### Community 19 - "chinese.ts"
Cohesion: 0.33
Nodes (10): applyTone(), containsChineseWord(), countHanzi(), MARK_TO_TONE, numericToMarks(), segmentChinese(), splitTone(), TONE_MARKS (+2 more)

### Community 20 - "normalize.ts"
Cohesion: 0.15
Nodes (33): log(), readLines(), erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin(), syllablesInSentence() (+25 more)

### Community 21 - "images.ts"
Cohesion: 0.19
Nodes (15): Task 1: Game logic, allRevealed(), guessLetter(), Hint, HINT_COST, isHangmanWord(), isLetter(), letterCount() (+7 more)

### Community 22 - "package.json"
Cohesion: 0.10
Nodes (25): devDependencies, csv-parse@^7.0.3, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, tsx@^4.23.15, @types/node@^26.6.6, @types/react@^19.3.0, @types/react-dom@^19.3.0 (+17 more)

### Community 23 - "lib/examples.ts"
Cohesion: 0.14
Nodes (23): check(), gatherExamples(), norm(), now, isHan(), containsEnglishWord(), englishMatchPatterns(), tokenizeEnglish() (+15 more)

### Community 24 - "LibraryPage.tsx"
Cohesion: 0.14
Nodes (27): dexie-react-hooks, cx(), inputClass, DeckFilter(), SelectMark(), SelectToggle(), SentenceEditor(), updateSentence() (+19 more)

### Community 25 - "score.ts"
Cohesion: 0.19
Nodes (20): CharPinyin, chineseNumber(), EN_ONES, EN_TENS, englishNumberWords(), NO_APOSTROPHE, normalizeSpokenChinese(), normalizeSpokenEnglish() (+12 more)

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "spec.ts"
Cohesion: 0.17
Nodes (23): WordTarget, buildSentenceSpec(), buildSpec(), buildWordSpec(), cap(), capabilities(), choice(), ChoiceOption (+15 more)

### Community 28 - "PlacementQuiz.tsx"
Cohesion: 0.32
Nodes (9): knownBands(), pickPlacementQuestions(), PlacementWord, words, wordsInBands(), PLACEMENT_BANDS, PlacementQuiz(), Question (+1 more)

### Community 29 - "vite.config.ts"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 30 - "HangmanPage.tsx"
Cohesion: 0.11
Nodes (33): Task 2: Hangman page and route, Thiết kế, MatchGamePage, COLORS, Confetti(), comboMultiplier(), guessWord(), masked() (+25 more)

### Community 31 - "useSpeechCapture.ts"
Cohesion: 0.14
Nodes (14): createSilenceDetector(), SilenceEvent, SilenceOptions, run(), captureErrorMessage(), CaptureMode, CaptureStatus, RecognitionAlternative (+6 more)

### Community 32 - "SessionPage.tsx"
Cohesion: 0.06
Nodes (61): HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice(), CardType, LadderLevel, CharProgress (+53 more)

### Community 33 - "manage/store.ts"
Cohesion: 0.20
Nodes (22): db, defaultDeckTitle(), userSentenceDeck(), defaultDeckId(), kindOf(), MoveBar(), move(), Table (+14 more)

### Community 34 - "WordComposer.tsx"
Cohesion: 0.23
Nodes (12): clearComposerDraft(), ComposerDraft, loadComposerDraft(), saveComposerDraft(), ExampleOption, ImageChoice, WordDraft, Field() (+4 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "Importers.tsx"
Cohesion: 0.20
Nodes (7): importWordsCsv(), Candidate, OCR_LANGS, DetectedLanguage, detectLanguage(), parseSubtitles(), SubtitleCue

### Community 37 - "sync/capture.ts"
Cohesion: 0.20
Nodes (6): captureMiddleware, ChangeListener, listeners, newUid(), onLocalChange(), TABLE_KIND

### Community 38 - "update.test.ts"
Cohesion: 0.22
Nodes (9): fake-indexeddb, A, apple(), B, importWith(), meta, P, pear() (+1 more)

### Community 39 - "VocaMaster"
Cohesion: 0.14
Nodes (13): 10. Cấu trúc thư mục, 11. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Đồng bộ giữa các thiết bị (không bắt buộc), 6. Bắt câu (+5 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "Button"
Cohesion: 0.26
Nodes (13): hanzi-writer, Button(), charDataLoader(), HandwritingPractice(), loadWriter(), strokeColors(), StrokeOrder(), WriterCtor (+5 more)

### Community 42 - "App.tsx"
Cohesion: 0.07
Nodes (55): lucide-react, react-router, AddPage, ApiKeysPage, BackupPage, DataDecksPage, DialoguePage, DialoguesPage (+47 more)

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
Cohesion: 0.18
Nodes (10): exampleFor(), hanCount(), pickWritingRound(), ROUND_SIZE, now, WritingItem, DistractorCandidate, shuffle() (+2 more)

### Community 47 - "engine.ts"
Cohesion: 0.16
Nodes (7): SyncKind, restore(), start(), lastTouched(), SyncEngine, device(), KindAdapter

### Community 48 - "fsrs.ts"
Cohesion: 0.40
Nodes (5): ts-fsrs, isShortTerm(), reviewCard(), scheduler(), schedulers

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "WordCard"
Cohesion: 0.29
Nodes (6): ChoiceSpec, IntroSpec, ctx(), now, pool, sentence()

### Community 51 - "DataDecksPage.tsx"
Cohesion: 0.13
Nodes (32): LangMark(), ProgressBar(), buildSituationCards(), situationDeckId(), deckTitle(), importSituations(), importWordDeck(), loadManifest() (+24 more)

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - "types.ts"
Cohesion: 0.13
Nodes (24): dexie, VocaDB, Deck, Dialogue, DialogueLine, SentenceCard, Setting, StoredImage (+16 more)

### Community 54 - "add/store.ts"
Cohesion: 0.14
Nodes (26): NEW_STUDY_STATE, Register, enrichWordWithAi(), addInboxSentence(), approveSentence(), deleteSentence(), ensureDeck(), findExistingWordOrLemma() (+18 more)

### Community 55 - "findKeywordSpan"
Cohesion: 0.36
Nodes (5): Highlighted(), SentenceKeyword, escapeRegExp(), Span, splitBySpans()

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 57 - "Thiết kế: game Hangman tiếng Anh ("Mèo leo thang")"
Cohesion: 0.40
Nodes (4): Cách tiếp cận đã chọn, Mục đích, Thiết kế: game Hangman tiếng Anh ("Mèo leo thang"), Để người làm tự quyết

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 59 - "ai.ts"
Cohesion: 0.14
Nodes (27): @anthropic-ai/sdk@^1.3.0, @anthropic-ai/sdk, AI_PROVIDERS, AiError, AiProvider, AiSentenceInfo, aiSentenceInfo(), AiSpeakingFeedback (+19 more)

### Community 63 - "resilience.test.ts"
Cohesion: 0.18
Nodes (16): food, ACTIVE_SESSION_KEY, chain, clearActiveSession(), dayOf(), enqueue(), loadActiveSession(), newSessionId() (+8 more)

### Community 64 - "WordComposer"
Cohesion: 0.33
Nodes (11): DeckSelect(), deckTitleOf(), ensureDefaultDeck(), readLast(), useDeckChoice(), userWordDeck(), CustomExample(), WordComposer() (+3 more)

### Community 65 - "react"
Cohesion: 0.14
Nodes (25): react, FreeSpeakingPage, DiffView(), zhFont(), RecentWords(), applyHintCap(), bestOfAlternatives(), ratingFromSpeech() (+17 more)

### Community 66 - "TopicDetailPage.tsx"
Cohesion: 0.16
Nodes (23): isNewWord(), isStudyable(), FOUNDATION_IDS, foundationFits(), SET, topicSessionHref(), enabledWords(), foundationWords() (+15 more)

### Community 67 - "english.ts"
Cohesion: 0.27
Nodes (11): adjForms(), ADJS, englishWordForms(), MODALS, nounForms(), PLURALS, sForm(), shouldDouble() (+3 more)

### Community 68 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 69 - "ShareReceiverPage.tsx"
Cohesion: 0.34
Nodes (10): ShareReceiverPage, SentenceSource, addCaptured(), QuickAdd(), bookmarkletCode(), captureLanguage(), cleanCaptured(), isSingleWord() (+2 more)

### Community 70 - "NotFoundPage.tsx"
Cohesion: 0.27
Nodes (7): NotFoundPage, HASHES, KEYS, legacyUrl(), PATHS, VALUES, NotFoundPage()

### Community 71 - "Luyện viết chữ Hán Implementation Plan"
Cohesion: 0.33
Nodes (5): Global Constraints, Luyện viết chữ Hán Implementation Plan, Review Focus, Task 1: `pickWritingRound`, Task 2: `WritingPage` + route + link

### Community 72 - "plan.ts"
Cohesion: 0.39
Nodes (5): ManifestDeck, levelLadder(), ORDER, starterPlan(), decks

### Community 74 - "allowScripts"
Cohesion: 0.67
Nodes (3): allowScripts, esbuild@0.28.2, tesseract.js

### Community 77 - "queue.ts"
Cohesion: 0.73
Nodes (4): buildQueue(), mixByRatio(), reinsertOffset(), spread()

## Knowledge Gaps
- **1 isolated node(s):** `./tsconfig.app.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 439 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `dictionary.ts` to `study/store.ts`, `speech.ts`, `ImagePicker.tsx`, `Language`, `HomePage.tsx`, `LearnPage.tsx`, `time.ts`, `BackupPage.tsx`, `chinese.ts`, `normalize.ts`, `images.ts`, `package.json`, `lib/examples.ts`, `LibraryPage.tsx`, `score.ts`, `PlacementQuiz.tsx`, `useSpeechCapture.ts`, `SessionPage.tsx`, `manage/store.ts`, `WordComposer.tsx`, `Importers.tsx`, `update.test.ts`, `ActiveClock`, `writing.ts`, `WordCard`, `types.ts`, `add/store.ts`, `findKeywordSpan`, `ai.ts`, `resilience.test.ts`, `ShareReceiverPage.tsx`, `NotFoundPage.tsx`, `plan.ts`, `queue.ts`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `cloud.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14035087719298245 - nodes in this community are weakly interconnected._
- **Why does `Language` connect `types.ts` to `dictionary.ts`, `study/store.ts`, `speech.ts`, `ImagePicker.tsx`, `Language`, `cx`, `data-schema.ts`, `SettingsPage.tsx`, `validate.ts`, `Card`, `LearnPage.tsx`, `BackupPage.tsx`, `lib/examples.ts`, `LibraryPage.tsx`, `score.ts`, `spec.ts`, `HangmanPage.tsx`, `useSpeechCapture.ts`, `SessionPage.tsx`, `manage/store.ts`, `WordComposer.tsx`, `DataDecksPage.tsx`, `add/store.ts`, `findKeywordSpan`, `ai.ts`, `WordComposer`, `react`, `TopicDetailPage.tsx`, `ShareReceiverPage.tsx`, `plan.ts`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `dictionary.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11746031746031746 - nodes in this community are weakly interconnected._
- **Why does `cx()` connect `LibraryPage.tsx` to `dictionary.ts`, `speech.ts`, `ImagePicker.tsx`, `SettingsPage.tsx`, `Card`, `HomePage.tsx`, `LearnPage.tsx`, `BackupPage.tsx`, `HangmanPage.tsx`, `SessionPage.tsx`, `manage/store.ts`, `WordComposer.tsx`, `Importers.tsx`, `Button`, `App.tsx`, `DataDecksPage.tsx`, `add/store.ts`, `WordComposer`, `react`, `TopicDetailPage.tsx`, `ShareReceiverPage.tsx`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Should `study/store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10852713178294573 - nodes in this community are weakly interconnected._
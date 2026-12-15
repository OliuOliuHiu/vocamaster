# Graph Report - vocamaster  (2026-12-15)

## Corpus Check
- 711 files · ~4,851,058 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 1847 nodes · 6342 edges · 80 communities (75 shown, 5 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 66 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9b417bd9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- cx
- ImagePicker.tsx
- comprehensible.ts
- dependencies
- useSettings
- SettingsPage.tsx
- data-schema.ts
- db
- JourneyPage.tsx
- HomePage.tsx
- study/store.test.ts
- importer.test.ts
- score.ts
- OnboardingPage.tsx
- validate.ts
- tools
- vitest
- settings.ts
- kinds.ts
- chinese.ts
- normalize.ts
- prefill.ts
- devDependencies
- lib/examples.ts
- TopicDetailPage.tsx
- SessionPage
- compilerOptions
- spec.ts
- LookupProvider.tsx
- themes.ts
- Importers.tsx
- PlacementQuiz.tsx
- SessionPage.tsx
- ImagePicker.tsx
- english.ts
- compilerOptions
- ShareReceiverPage.tsx
- HanziWriterViews.tsx
- ui.tsx
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- Review Focus
- cx
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- WordComposer.tsx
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
- Luyện viết chữ Hán Implementation Plan
- vercel.json
- SyncEngine
- tsconfig.json
- CLAUDE.md
- dev-entrypoint.sh
- SpeechNotice.tsx
- comeback.ts
- sync/capture.ts
- FreeSpeakingPage.tsx
- engine.ts
- tsconfig.test.json
- App.tsx
- study/store.ts
- add/store.ts
- SpeechNotice.tsx
- foundation.ts
- allowScripts
- cloud.ts
- vite.config.ts
- Thiết kế: game Hangman tiếng Anh ("Mèo leo thang")
- 2026-12-06-hanzi-writing-design.md
- queue.ts

## God Nodes (most connected - your core abstractions)
1. `cx()` - 156 edges
2. `Button()` - 104 edges
3. `Card()` - 79 edges
4. `useSettings()` - 75 edges
5. `Language` - 67 edges
6. `react` - 60 edges
7. `vitest` - 60 edges
8. `SessionPage()` - 58 edges
9. `db` - 51 edges
10. `lucide-react` - 50 edges

## Surprising Connections (you probably didn't know these)
- `Task 2: `WritingPage` + route + link` --references--> `WritingPage()`  [INFERRED]
  docs/superpowers/plans/2026-12-06-hanzi-writing.md → src/pages/WritingPage.tsx
- `Cách tiếp cận đã chọn` --references--> `practiceHref()`  [INFERRED]
  docs/superpowers/specs/2026-11-30-hangman-design.md → src/features/study/items.ts
- `Task 1: `pickWritingRound`` --references--> `pickWritingRound()`  [INFERRED]
  docs/superpowers/plans/2026-12-06-hanzi-writing.md → src/features/games/writing.ts
- `Task 1: Game logic` --references--> `WordCard`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/db/types.ts
- `Review Focus` --references--> `useKeys()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/hooks/useKeys.ts

## Import Cycles
- 2-file cycle: `src/components/Mascot.tsx -> src/components/ui.tsx -> src/components/Mascot.tsx`

## Communities (80 total, 5 thin omitted)

### Community 0 - "cx"
Cohesion: 0.16
Nodes (21): DiffView(), zhFont(), shortMeaning(), splitKnown(), WordGloss(), KeywordPreviews(), HandwritingPractice(), AudioButton() (+13 more)

### Community 1 - "ImagePicker.tsx"
Cohesion: 0.10
Nodes (31): @anthropic-ai/sdk, TopicChoice, AI_PROVIDERS, AiError, AiProvider, AiSentenceInfo, aiSentenceInfo(), AiSpeakingFeedback (+23 more)

### Community 2 - "comprehensible.ts"
Cohesion: 0.33
Nodes (8): refreshCompanions(), coveredByKnown(), easiest(), isComprehensible(), known, unknownWords(), readable(), exampleForWord()

### Community 3 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, @anthropic-ai/sdk@^1.3.0, dexie-cloud-addon@^4.4.16, dexie-react-hooks@^4.4.0, emojilib@^4.0.3, hanzi-writer@^3.7.3, lucide-react@^1.64.0, pinyin-pro@^3.29.5 (+11 more)

### Community 4 - "useSettings"
Cohesion: 0.15
Nodes (28): CharReading, ChineseChars(), ChineseText(), HanVietLine(), loadPinyin(), PinyinFn, RadicalChips(), TONE_CLASS (+20 more)

### Community 5 - "SettingsPage.tsx"
Cohesion: 0.07
Nodes (60): InlineImageKey(), submit(), buildIcs(), isReminderDue(), localDayKey(), pad(), parseTime(), ReminderSettings() (+52 more)

### Community 6 - "data-schema.ts"
Cohesion: 0.06
Nodes (41): zod@^4.6.7, zod, AiExample, BATCH_DIR, batchInput(), BatchState, confirm(), EnBatch (+33 more)

### Community 7 - "db"
Cohesion: 0.13
Nodes (30): inputClass, db, defaultDeckTitle(), Deck, SentenceCard, defaultDeckId(), kindOf(), MoveBar() (+22 more)

### Community 8 - "JourneyPage.tsx"
Cohesion: 0.08
Nodes (61): COLORS, Confetti(), bossHp(), bossStars(), catReply(), chainQuestion(), chainStart(), choiceCount() (+53 more)

### Community 9 - "HomePage.tsx"
Cohesion: 0.07
Nodes (54): Brand(), Layout(), NAV, ProgressCard(), SideLink(), DayStamp(), RankSeal(), StreakFlame() (+46 more)

### Community 10 - "study/store.test.ts"
Cohesion: 0.25
Nodes (8): ts-fsrs, isShortTerm(), reviewCard(), scheduler(), schedulers, cancelAuto(), onRate(), countedMs()

### Community 11 - "importer.test.ts"
Cohesion: 0.33
Nodes (4): pinyin-pro, fakeFetcher(), publicData(), WordEntry

### Community 12 - "score.ts"
Cohesion: 0.07
Nodes (47): applyHintCap(), bestOfAlternatives(), CharPinyin, chineseNumber(), EN_ONES, EN_TENS, englishNumberWords(), NO_APOSTROPHE (+39 more)

### Community 13 - "OnboardingPage.tsx"
Cohesion: 0.08
Nodes (46): vitest, StatsPage, Highlighted(), DialogueLine, ReviewLog, SentenceKeyword, StudyState, LevelInfo (+38 more)

### Community 14 - "validate.ts"
Cohesion: 0.09
Nodes (40): { ctx, zhRaw }, proposals, raws, batchStates(), cachedIds(), collectBatches(), main(), pendingIds() (+32 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "vitest"
Cohesion: 0.17
Nodes (18): DailyCounts, counted(), DailyGoal, dailyGoal(), estimateSessionMinutes(), EXTRA_ROUND_SEC, forgetRate(), Log (+10 more)

### Community 17 - "settings.ts"
Cohesion: 0.09
Nodes (40): BackupPage, BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), chooseBackupDir(), DirHandle, filesToPrune() (+32 more)

### Community 18 - "kinds.ts"
Cohesion: 0.11
Nodes (15): diff(), Card, cardPersonal(), deckAdapter, DEVICE_ONLY_APP, imageAdapter, isEmpty(), isFullCard() (+7 more)

### Community 19 - "chinese.ts"
Cohesion: 0.21
Nodes (18): erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin(), syllablesInSentence(), buildCandidates(), check() (+10 more)

### Community 20 - "normalize.ts"
Cohesion: 0.19
Nodes (26): log(), readLines(), buildCedict(), buildChinese(), buildCvdictCompact(), buildEnglish(), CsvRow, cvKey() (+18 more)

### Community 21 - "prefill.ts"
Cohesion: 0.11
Nodes (30): linkKeywords(), relinkSentences(), aiPatch(), AiWordInfo, emptyDraft(), prefillWord(), resolveEnglishBase(), run (+22 more)

### Community 22 - "devDependencies"
Cohesion: 0.10
Nodes (26): devDependencies, csv-parse@^7.0.3, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, tsx@^4.23.15, @types/node@^26.6.6, @types/react@^19.3.0, @types/react-dom@^19.3.0 (+18 more)

### Community 23 - "lib/examples.ts"
Cohesion: 0.12
Nodes (26): gatherExamples(), norm(), now, countHanzi(), isHan(), containsEnglishWord(), englishMatchPatterns(), tokenizeEnglish() (+18 more)

### Community 24 - "TopicDetailPage.tsx"
Cohesion: 0.12
Nodes (32): dexie-react-hooks, ProgressBar(), isNewWord(), isStudyable(), foundationFits(), topicDetailHref(), topicSessionHref(), enabledWords() (+24 more)

### Community 25 - "SessionPage"
Cohesion: 0.15
Nodes (19): CharProgress, CharState, getCharProgress(), hanChars(), HandwritingMode, handwritingOn(), mark(), markTraced() (+11 more)

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "spec.ts"
Cohesion: 0.13
Nodes (28): WordTarget, buildSentenceSpec(), buildSpec(), buildWordSpec(), cap(), capabilities(), choice(), ChoiceSpec (+20 more)

### Community 28 - "LookupProvider.tsx"
Cohesion: 0.19
Nodes (17): DeckSelect(), deckTitleOf(), ensureDefaultDeck(), readLast(), useDeckChoice(), userWordDeck(), WordComposer(), BulkWords() (+9 more)

### Community 29 - "themes.ts"
Cohesion: 0.22
Nodes (11): parseTopicScope(), THEME_OVERRIDES, isThemeId(), LABEL_THEME, byId, data, FILES, Theme (+3 more)

### Community 30 - "Importers.tsx"
Cohesion: 0.12
Nodes (38): Task 1: Game logic, Task 2: Hangman page and route, Thiết kế, allRevealed(), comboMultiplier(), guessLetter(), guessWord(), Hint (+30 more)

### Community 31 - "PlacementQuiz.tsx"
Cohesion: 0.28
Nodes (9): knownBands(), pickPlacementQuestions(), PlacementWord, words, wordsInBands(), PlacementQuiz(), chooseDistractors(), DistractorCandidate (+1 more)

### Community 32 - "SessionPage.tsx"
Cohesion: 0.09
Nodes (37): CardType, LadderLevel, ExerciseResult, decodeItems(), encodeItems(), AnswerSignal, applyLadder(), availableExercises() (+29 more)

### Community 33 - "ImagePicker.tsx"
Cohesion: 0.13
Nodes (24): ImageRef, ImagePicker(), KEY_HELP, PendingImage, EmojiData, emojiKeywords(), loadEmojiData(), STOP (+16 more)

### Community 34 - "english.ts"
Cohesion: 0.27
Nodes (11): adjForms(), ADJS, englishWordForms(), MODALS, nounForms(), PLURALS, sForm(), shouldDouble() (+3 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "ShareReceiverPage.tsx"
Cohesion: 0.32
Nodes (10): addCaptured(), QuickAdd(), bookmarkletCode(), captureLanguage(), cleanCaptured(), isSingleWord(), splitSentences(), DetectedLanguage (+2 more)

### Community 37 - "HanziWriterViews.tsx"
Cohesion: 0.19
Nodes (15): hanzi-writer, WritingPage, charDataLoader(), loadWriter(), strokeColors(), StrokeOrder(), WriterCtor, WritingQuiz() (+7 more)

### Community 38 - "ui.tsx"
Cohesion: 0.19
Nodes (13): react, FlipCard(), StickyActions(), useIsMobile(), Variant, VARIANTS, HandsFreePage(), Item (+5 more)

### Community 39 - "VocaMaster"
Cohesion: 0.14
Nodes (13): 10. Cấu trúc thư mục, 11. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Đồng bộ giữa các thiết bị (không bắt buộc), 6. Bắt câu (+5 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "Review Focus"
Cohesion: 0.29
Nodes (6): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Review Focus, Task 3: Entry points, Task 4: Final check, Outcome

### Community 42 - "cx"
Cohesion: 0.18
Nodes (26): lucide-react, LangMark(), ToastMessage, useToast(), Button(), Card(), cx(), CustomExample() (+18 more)

### Community 43 - "ActiveClock"
Cohesion: 0.24
Nodes (5): ActiveClock, ACTIVITY, IDLE_GAP_MS, clockAt(), useActiveClock()

### Community 44 - "Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)"
Cohesion: 0.18
Nodes (10): EN A2 (20/1411), EN B1 (20/2445), EN B2 (20/2778), EN C1 (20/1064), Mẫu kiểm tra thủ công (20 mục/cấp, seed 42), ZH HSK1 (20/508), ZH HSK2 (20/752), ZH HSK3 (20/955) (+2 more)

### Community 45 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, data:enrich, data:fetch, data:normalize, data:validate, dev, preview (+3 more)

### Community 46 - "WordComposer.tsx"
Cohesion: 0.23
Nodes (12): clearComposerDraft(), ComposerDraft, loadComposerDraft(), saveComposerDraft(), ExampleOption, ImageChoice, WordDraft, Field() (+4 more)

### Community 47 - "LibraryPage.tsx"
Cohesion: 0.14
Nodes (14): DeckFilter(), SelectMark(), SelectToggle(), CardLink(), LibraryPage(), matchesWordFilter(), NoData(), REGISTER_LABEL (+6 more)

### Community 48 - "WordCard"
Cohesion: 0.23
Nodes (9): WordCard, exampleFor(), hanCount(), pickWritingRound(), ROUND_SIZE, now, Question, SpecContext (+1 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "chinese.ts"
Cohesion: 0.20
Nodes (12): FINAL_VI, FINALS, INITIAL_VI, INITIALS, MARK, PALATAL, placeTone(), RETROFLEX (+4 more)

### Community 51 - "Language"
Cohesion: 0.05
Nodes (69): BatchJob, DataDecksPage, OnboardingPage, buildSituationCards(), LinkableWord, NEW_STUDY_STATE, SENTENCE_PERSONAL_FIELDS, SITUATION_TITLES (+61 more)

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - "VocaDB"
Cohesion: 0.20
Nodes (6): VocaDB, Dialogue, Setting, StoredImage, SyncSeen, KindAdapter

### Community 54 - "LearnPage.tsx"
Cohesion: 0.16
Nodes (18): Mascot(), MascotName, urls, loadLevel(), loadProgress(), readJson(), Kbd(), TopicBanner() (+10 more)

### Community 55 - "legacyRoutes.ts"
Cohesion: 0.29
Nodes (7): EmptyState(), HASHES, KEYS, legacyUrl(), PATHS, VALUES, NotFoundPage()

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 57 - "Luyện viết chữ Hán Implementation Plan"
Cohesion: 0.33
Nodes (5): Global Constraints, Luyện viết chữ Hán Implementation Plan, Review Focus, Task 1: `pickWritingRound`, Task 2: `WritingPage` + route + link

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 59 - "SyncEngine"
Cohesion: 0.29
Nodes (3): SyncKind, lastTouched(), SyncEngine

### Community 63 - "SpeechNotice.tsx"
Cohesion: 0.15
Nodes (19): buildWordCard(), food, put(), ACTIVE_SESSION_KEY, chain, clearActiveSession(), dayOf(), enqueue() (+11 more)

### Community 64 - "comeback.ts"
Cohesion: 0.24
Nodes (11): byRisk(), dailyReviewCapacity(), forgetRisk(), isComeback(), RAMP, rampFactor(), now, pace (+3 more)

### Community 65 - "sync/capture.ts"
Cohesion: 0.15
Nodes (8): dexie@^4.4.7, dexie, captureMiddleware, ChangeListener, listeners, onLocalChange(), TABLE_KIND, device()

### Community 66 - "FreeSpeakingPage.tsx"
Cohesion: 0.50
Nodes (6): CopybookWord(), GridCell(), HanziGrid(), isHan(), candidateWords(), FreeSpeakingPage()

### Community 67 - "engine.ts"
Cohesion: 0.29
Nodes (6): SyncDB, Dirty, SyncItem, ADAPTERS, KIND_ORDER, Personal

### Community 68 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 69 - "App.tsx"
Cohesion: 0.06
Nodes (41): react-router, AddPage, ApiKeysPage, App(), FreeSpeakingPage, GuidePage, HandsFreePage, HangmanPage (+33 more)

### Community 70 - "study/store.ts"
Cohesion: 0.12
Nodes (29): companionContent(), learn(), rampLimit(), buildSessionQueue(), byRoute(), Candidate, Due, dueCards() (+21 more)

### Community 71 - "add/store.ts"
Cohesion: 0.15
Nodes (24): Register, SentenceSource, enrichWordWithAi(), addInboxSentence(), approveSentence(), deleteSentence(), ensureDeck(), findExistingWordOrLemma() (+16 more)

### Community 72 - "SpeechNotice.tsx"
Cohesion: 0.60
Nodes (5): HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice()

### Community 74 - "allowScripts"
Cohesion: 0.67
Nodes (3): allowScripts, esbuild@0.28.2, tesseract.js

### Community 75 - "cloud.ts"
Cohesion: 0.14
Nodes (15): errText(), initSync(), listeners, logout(), restore(), setStatus(), start(), status (+7 more)

### Community 76 - "vite.config.ts"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 77 - "Thiết kế: game Hangman tiếng Anh ("Mèo leo thang")"
Cohesion: 0.40
Nodes (4): Cách tiếp cận đã chọn, Mục đích, Thiết kế: game Hangman tiếng Anh ("Mèo leo thang"), Để người làm tự quyết

### Community 80 - "queue.ts"
Cohesion: 0.73
Nodes (4): buildQueue(), mixByRatio(), reinsertOffset(), spread()

## Knowledge Gaps
- **1 isolated node(s):** `./tsconfig.app.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 487 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `OnboardingPage.tsx` to `ImagePicker.tsx`, `comprehensible.ts`, `SettingsPage.tsx`, `db`, `JourneyPage.tsx`, `HomePage.tsx`, `importer.test.ts`, `score.ts`, `vitest`, `settings.ts`, `chinese.ts`, `prefill.ts`, `devDependencies`, `lib/examples.ts`, `TopicDetailPage.tsx`, `SessionPage`, `spec.ts`, `LookupProvider.tsx`, `themes.ts`, `Importers.tsx`, `PlacementQuiz.tsx`, `SessionPage.tsx`, `ImagePicker.tsx`, `ShareReceiverPage.tsx`, `ActiveClock`, `WordComposer.tsx`, `WordCard`, `chinese.ts`, `Language`, `legacyRoutes.ts`, `SpeechNotice.tsx`, `comeback.ts`, `sync/capture.ts`, `study/store.ts`, `add/store.ts`, `queue.ts`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ImagePicker.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10099573257467995 - nodes in this community are weakly interconnected._
- **Why does `Language` connect `Language` to `cx`, `ImagePicker.tsx`, `comprehensible.ts`, `useSettings`, `SettingsPage.tsx`, `data-schema.ts`, `db`, `score.ts`, `OnboardingPage.tsx`, `validate.ts`, `settings.ts`, `prefill.ts`, `lib/examples.ts`, `TopicDetailPage.tsx`, `spec.ts`, `LookupProvider.tsx`, `themes.ts`, `SessionPage.tsx`, `ShareReceiverPage.tsx`, `ui.tsx`, `WordComposer.tsx`, `LibraryPage.tsx`, `VocaDB`, `SpeechNotice.tsx`, `FreeSpeakingPage.tsx`, `App.tsx`, `study/store.ts`, `add/store.ts`, `SpeechNotice.tsx`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Why does `cx()` connect `cx` to `cx`, `useSettings`, `SettingsPage.tsx`, `db`, `JourneyPage.tsx`, `HomePage.tsx`, `score.ts`, `OnboardingPage.tsx`, `settings.ts`, `TopicDetailPage.tsx`, `SessionPage`, `LookupProvider.tsx`, `Importers.tsx`, `SessionPage.tsx`, `ImagePicker.tsx`, `ShareReceiverPage.tsx`, `HanziWriterViews.tsx`, `ui.tsx`, `WordComposer.tsx`, `LibraryPage.tsx`, `Language`, `LearnPage.tsx`, `FreeSpeakingPage.tsx`, `App.tsx`, `add/store.ts`, `SpeechNotice.tsx`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Should `SettingsPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06905370843989769 - nodes in this community are weakly interconnected._
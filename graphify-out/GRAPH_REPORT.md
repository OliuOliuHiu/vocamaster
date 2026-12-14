# Graph Report - vocamaster  (2026-12-14)

## Corpus Check
- 710 files · ~4,850,340 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 1836 nodes · 6308 edges · 76 communities (72 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 66 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `dcb872d4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- engine.test.ts
- ImagePicker.tsx
- study/store.ts
- dependencies
- speech.ts
- SettingsPage.tsx
- scripts/enrich.ts
- db
- JourneyPage.tsx
- MatchGamePage
- useSettings
- types.ts
- score.ts
- OnboardingPage.tsx
- resume.ts
- tools
- vitest
- settings.ts
- kinds.ts
- prefill.ts
- normalize.ts
- HandsFreePage.tsx
- devDependencies
- lib/examples.ts
- useSettings
- Exercises.tsx
- compilerOptions
- spec.ts
- LookupProvider.tsx
- english.ts
- Importers.tsx
- PlacementQuiz.tsx
- SessionPage.tsx
- TopicDetailPage.tsx
- data-schema.ts
- compilerOptions
- Importers.tsx
- WritingPage.tsx
- PageHeader
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- MatchGamePage.tsx
- plan.ts
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- Luyện viết chữ Hán Implementation Plan
- shuffle
- extras
- chinese.ts
- WordGloss.tsx
- reminder-sw.js
- types.ts
- add/store.ts
- keywords.ts
- Rà soát câu ví dụ (cập nhật 2026-11-15)
- vercel.json
- tsconfig.json
- CLAUDE.md
- dev-entrypoint.sh
- SpeechNotice.tsx
- LearnPage.tsx
- HanziWriterViews.tsx
- WordList
- tsconfig.test.json
- App.tsx
- study/store.test.ts
- InboxPanel.tsx
- pinyin.ts
- package.json
- react
- vite.config.ts
- 2026-12-06-hanzi-writing-design.md
- ui.tsx
- queue.ts
- legacyRoutes.ts

## God Nodes (most connected - your core abstractions)
1. `cx()` - 156 edges
2. `Button()` - 104 edges
3. `Card()` - 79 edges
4. `useSettings()` - 73 edges
5. `Language` - 65 edges
6. `vitest` - 60 edges
7. `react` - 60 edges
8. `SessionPage()` - 58 edges
9. `db` - 51 edges
10. `lucide-react` - 49 edges

## Surprising Connections (you probably didn't know these)
- `Task 1: `pickWritingRound`` --references--> `pickWritingRound()`  [INFERRED]
  docs/superpowers/plans/2026-12-06-hanzi-writing.md → src/features/games/writing.ts
- `Task 2: `WritingPage` + route + link` --references--> `WritingPage()`  [INFERRED]
  docs/superpowers/plans/2026-12-06-hanzi-writing.md → src/pages/WritingPage.tsx
- `Task 1: Game logic` --references--> `WordCard`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/db/types.ts
- `Task 2: Hangman page and route` --references--> `posLabel()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/lib/pos.ts
- `Review Focus` --references--> `useKeys()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/hooks/useKeys.ts

## Import Cycles
- 2-file cycle: `src/components/Mascot.tsx -> src/components/ui.tsx -> src/components/Mascot.tsx`

## Communities (76 total, 4 thin omitted)

### Community 0 - "engine.test.ts"
Cohesion: 0.23
Nodes (6): NEW_STUDY_STATE, loadManifest(), opened, needsImport(), missingBuiltinDecks(), restoreBuiltinDecks()

### Community 1 - "ImagePicker.tsx"
Cohesion: 0.06
Nodes (58): @anthropic-ai/sdk, ApiKeysPage, StoredImage(), ImageRef, ImagePicker(), InlineImageKey(), submit(), KEY_HELP (+50 more)

### Community 2 - "study/store.ts"
Cohesion: 0.08
Nodes (46): vitest, byRisk(), dailyReviewCapacity(), forgetRisk(), isComeback(), RAMP, rampFactor(), rampLimit() (+38 more)

### Community 3 - "dependencies"
Cohesion: 0.11
Nodes (18): dependencies, @anthropic-ai/sdk@^1.3.0, dexie@^4.4.7, dexie-react-hooks@^4.4.0, emojilib@^4.0.3, hanzi-writer@^3.7.3, lucide-react@^1.64.0, pinyin-pro@^3.29.5 (+10 more)

### Community 4 - "speech.ts"
Cohesion: 0.29
Nodes (15): canSpeak(), effectiveRate(), isRoboticVoice(), loadVoices(), matchesLanguage(), norm(), pickVoice(), prefs (+7 more)

### Community 5 - "SettingsPage.tsx"
Cohesion: 0.18
Nodes (21): SettingsPage, listVoices(), applyTheme(), getTheme(), media(), Theme, watchSystemTheme(), Fold() (+13 more)

### Community 6 - "scripts/enrich.ts"
Cohesion: 0.11
Nodes (25): AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, collectBatches(), confirm(), EnBatch (+17 more)

### Community 7 - "db"
Cohesion: 0.16
Nodes (18): fake-indexeddb, db, A, apple(), B, importWith(), meta, P (+10 more)

### Community 8 - "JourneyPage.tsx"
Cohesion: 0.07
Nodes (66): ViReading(), FlipCard(), bossHp(), bossStars(), catReply(), chainQuestion(), chainStart(), choiceCount() (+58 more)

### Community 9 - "MatchGamePage"
Cohesion: 0.18
Nodes (25): ProgressCard(), Mascot(), MascotName, urls, DayStamp(), RankSeal(), StreakFlame(), XpBar() (+17 more)

### Community 10 - "useSettings"
Cohesion: 0.20
Nodes (15): Brand(), Layout(), NAV, SideLink(), AutoBackupBanner(), AutoBackupState, BackupNudge(), snoozed() (+7 more)

### Community 11 - "types.ts"
Cohesion: 0.12
Nodes (22): buildWordCard(), companionContent(), LinkableWord, linkKeywords(), SENTENCE_PERSONAL_FIELDS, SITUATION_TITLES, SituationFile, SituationFileSchema (+14 more)

### Community 12 - "score.ts"
Cohesion: 0.07
Nodes (50): pinyin-pro, DiffView(), applyHintCap(), bestOfAlternatives(), CharPinyin, chineseNumber(), EN_ONES, EN_TENS (+42 more)

### Community 13 - "OnboardingPage.tsx"
Cohesion: 0.11
Nodes (38): ProgressBar(), getCharProgress(), LevelInfo, levelInfo(), RANKS, totalXp(), XP_CORRECT, XP_WRONG (+30 more)

### Community 14 - "resume.ts"
Cohesion: 0.10
Nodes (36): { ctx, zhRaw }, proposals, raws, batchStates(), cachedIds(), download(), main(), Source (+28 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "vitest"
Cohesion: 0.14
Nodes (22): isShortTerm(), cancelAuto(), onRate(), DailyCounts, counted(), countedMs(), DailyGoal, dailyGoal() (+14 more)

### Community 17 - "settings.ts"
Cohesion: 0.06
Nodes (59): ToastMessage, useToast(), BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), chooseBackupDir(), DirHandle (+51 more)

### Community 18 - "kinds.ts"
Cohesion: 0.07
Nodes (25): captureMiddleware, ChangeListener, listeners, onLocalChange(), TABLE_KIND, diff(), Dirty, SyncItem (+17 more)

### Community 19 - "prefill.ts"
Cohesion: 0.09
Nodes (38): clearComposerDraft(), ComposerDraft, loadComposerDraft(), saveComposerDraft(), ExampleOption, ImageChoice, aiPatch(), AiWordInfo (+30 more)

### Community 20 - "normalize.ts"
Cohesion: 0.18
Nodes (27): log(), readLines(), buildCedict(), buildChinese(), buildCvdictCompact(), buildEnglish(), CsvRow, cvKey() (+19 more)

### Community 21 - "HandsFreePage.tsx"
Cohesion: 0.26
Nodes (12): hasVoice(), sleep(), stopSpeaking(), HandsFreePage(), run(), stop(), Item, loadItems() (+4 more)

### Community 22 - "devDependencies"
Cohesion: 0.13
Nodes (15): devDependencies, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, @types/node@^26.6.6, @types/react@^19.3.0, @types/react-dom@^19.3.0, typescript@^7.0.2, unbzip2-stream@^1.4.3 (+7 more)

### Community 23 - "lib/examples.ts"
Cohesion: 0.13
Nodes (25): buildCandidates(), check(), gatherExamples(), norm(), now, countHanzi(), isHan(), containsEnglishWord() (+17 more)

### Community 24 - "useSettings"
Cohesion: 0.19
Nodes (19): CharReading, ChineseChars(), HanVietLine(), loadPinyin(), PinyinFn, RadicalChips(), useCharReadings(), InteractiveText() (+11 more)

### Community 25 - "Exercises.tsx"
Cohesion: 0.14
Nodes (18): AudioButton(), BaseProps, ChoiceExercise(), IntroExercise(), afterTrace(), next(), PromptView(), REGISTER (+10 more)

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "spec.ts"
Cohesion: 0.14
Nodes (27): WordTarget, chooseDistractors(), buildSentenceSpec(), buildSpec(), buildWordSpec(), cap(), capabilities(), choice() (+19 more)

### Community 28 - "LookupProvider.tsx"
Cohesion: 0.19
Nodes (19): inputClass, defaultDeckTitle(), DeckSelect(), deckTitleOf(), ensureDefaultDeck(), readLast(), useDeckChoice(), userWordDeck() (+11 more)

### Community 29 - "english.ts"
Cohesion: 0.27
Nodes (11): adjForms(), ADJS, englishWordForms(), MODALS, nounForms(), PLURALS, sForm(), shouldDouble() (+3 more)

### Community 30 - "Importers.tsx"
Cohesion: 0.12
Nodes (36): Task 1: Game logic, COLORS, Confetti(), allRevealed(), comboMultiplier(), guessLetter(), guessWord(), Hint (+28 more)

### Community 31 - "PlacementQuiz.tsx"
Cohesion: 0.36
Nodes (8): ChineseText(), knownBands(), pickPlacementQuestions(), PlacementWord, words, wordsInBands(), PlacementQuiz(), Question

### Community 32 - "SessionPage.tsx"
Cohesion: 0.06
Nodes (55): HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice(), CardType, LadderLevel, CharProgress (+47 more)

### Community 33 - "TopicDetailPage.tsx"
Cohesion: 0.22
Nodes (21): isNewWord(), isStudyable(), foundationFits(), topicSessionHref(), enabledWords(), foundationWords(), statsFor(), themeState() (+13 more)

### Community 34 - "data-schema.ts"
Cohesion: 0.11
Nodes (17): zod@^4.6.7, zod, CollocationSchema, EN_LEVELS, ExampleSchema, LanguageSchema, LEVEL_RANK, LevelSchema (+9 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "Importers.tsx"
Cohesion: 0.15
Nodes (25): lucide-react, Card(), importWordsCsv(), addCaptured(), CaptureGuide(), BulkWords(), Candidate, CandidateList() (+17 more)

### Community 37 - "WritingPage.tsx"
Cohesion: 0.29
Nodes (9): TONE_CLASS, GridCell(), HanziGrid(), isHan(), WritingItem, loadPool(), Result, Source (+1 more)

### Community 38 - "PageHeader"
Cohesion: 0.15
Nodes (17): dexie-react-hooks, react-router, GuidePage, SourcesPage, PageHeader(), selectClass, moveToDeck(), Field() (+9 more)

### Community 39 - "VocaMaster"
Cohesion: 0.14
Nodes (13): 10. Cấu trúc thư mục, 11. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Đồng bộ giữa các thiết bị (không bắt buộc), 6. Bắt câu (+5 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "MatchGamePage.tsx"
Cohesion: 0.14
Nodes (20): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Review Focus, Task 2: Hangman page and route, Task 4: Final check, Cách tiếp cận đã chọn, Mục đích, Thiết kế (+12 more)

### Community 42 - "plan.ts"
Cohesion: 0.39
Nodes (5): ManifestDeck, levelLadder(), ORDER, starterPlan(), decks

### Community 43 - "ActiveClock"
Cohesion: 0.24
Nodes (5): ActiveClock, ACTIVITY, IDLE_GAP_MS, clockAt(), useActiveClock()

### Community 44 - "Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)"
Cohesion: 0.18
Nodes (10): EN A2 (20/1411), EN B1 (20/2445), EN B2 (20/2778), EN C1 (20/1064), Mẫu kiểm tra thủ công (20 mục/cấp, seed 42), ZH HSK1 (20/508), ZH HSK2 (20/752), ZH HSK3 (20/955) (+2 more)

### Community 45 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, data:enrich, data:fetch, data:normalize, data:validate, dev, preview (+3 more)

### Community 46 - "Luyện viết chữ Hán Implementation Plan"
Cohesion: 0.33
Nodes (5): Global Constraints, Luyện viết chữ Hán Implementation Plan, Review Focus, Task 1: `pickWritingRound`, Task 2: `WritingPage` + route + link

### Community 48 - "shuffle"
Cohesion: 0.21
Nodes (8): exampleFor(), hanCount(), pickWritingRound(), ROUND_SIZE, now, DistractorCandidate, shuffle(), Example

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "chinese.ts"
Cohesion: 0.14
Nodes (21): applyTone(), containsChineseWord(), MARK_TO_TONE, numericToMarks(), segmentChinese(), splitTone(), TONE_MARKS, toneVariants() (+13 more)

### Community 51 - "WordGloss.tsx"
Cohesion: 0.12
Nodes (35): LangMark(), buildSituationCards(), situationDeckId(), deckTitle(), importSituations(), importWordDeck(), setDeckEnabled(), wordDeckId() (+27 more)

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - "types.ts"
Cohesion: 0.12
Nodes (28): dexie, VocaDB, Deck, Dialogue, DialogueLine, ReviewLog, SentenceCard, Setting (+20 more)

### Community 54 - "add/store.ts"
Cohesion: 0.22
Nodes (16): SentenceSource, addInboxSentence(), approveSentence(), ensureDeck(), knownWordsIn(), refreshCount(), saveUserWord(), SentenceEdits (+8 more)

### Community 55 - "keywords.ts"
Cohesion: 0.43
Nodes (4): Highlighted(), escapeRegExp(), Span, splitBySpans()

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 63 - "SpeechNotice.tsx"
Cohesion: 0.11
Nodes (19): food, put(), ACTIVE_SESSION_KEY, chain, clearActiveSession(), dayOf(), enqueue(), loadActiveSession() (+11 more)

### Community 64 - "LearnPage.tsx"
Cohesion: 0.08
Nodes (36): Task 3: Entry points, TopicsPage, DeckScope, deckScope(), isCompanionDeck(), Kbd(), Outcome, TopicBanner() (+28 more)

### Community 65 - "HanziWriterViews.tsx"
Cohesion: 0.30
Nodes (10): hanzi-writer, charDataLoader(), HandwritingPractice(), loadWriter(), strokeColors(), StrokeOrder(), WriterCtor, WritingQuiz() (+2 more)

### Community 66 - "WordList"
Cohesion: 0.15
Nodes (8): DeckFilter(), SelectMark(), CardLink(), matchesWordFilter(), NoData(), SentenceList(), useSelection(), WordList()

### Community 68 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 69 - "App.tsx"
Cohesion: 0.09
Nodes (22): AddPage, App(), BackupPage, DataDecksPage, FreeSpeakingPage, HandsFreePage, HangmanPage, JourneyPage (+14 more)

### Community 70 - "study/store.test.ts"
Cohesion: 0.21
Nodes (10): ts-fsrs, learn(), reviewCard(), scheduler(), schedulers, promote(), loadStudyCard(), promoteCard() (+2 more)

### Community 71 - "InboxPanel.tsx"
Cohesion: 0.20
Nodes (24): zhFont(), Badge(), Button(), deleteSentence(), findExistingWordOrLemma(), CustomExample(), Field(), RecentWords() (+16 more)

### Community 72 - "pinyin.ts"
Cohesion: 0.47
Nodes (7): erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin(), syllablesInSentence(), normalizePinyin()

### Community 74 - "package.json"
Cohesion: 0.14
Nodes (13): allowScripts, esbuild@0.28.2, tesseract.js, csv-parse@^7.0.3, tsx@^4.23.15, @types/unbzip2-stream@^1.4.3, name, private (+5 more)

### Community 75 - "react"
Cohesion: 0.05
Nodes (46): dexie-cloud-addon@^4.4.16, dexie-cloud-addon, react, SyncKind, errText(), initSync(), listeners, logout() (+38 more)

### Community 76 - "vite.config.ts"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 79 - "ui.tsx"
Cohesion: 0.31
Nodes (7): StickyActions(), useIsMobile(), Variant, VARIANTS, shortMeaning(), splitKnown(), WordGloss()

### Community 80 - "queue.ts"
Cohesion: 0.73
Nodes (4): buildQueue(), mixByRatio(), reinsertOffset(), spread()

### Community 81 - "legacyRoutes.ts"
Cohesion: 0.27
Nodes (7): NotFoundPage, HASHES, KEYS, legacyUrl(), PATHS, VALUES, NotFoundPage()

## Knowledge Gaps
- **1 isolated node(s):** `./tsconfig.app.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 482 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `study/store.ts` to `engine.test.ts`, `ImagePicker.tsx`, `speech.ts`, `db`, `JourneyPage.tsx`, `types.ts`, `score.ts`, `OnboardingPage.tsx`, `vitest`, `settings.ts`, `prefill.ts`, `devDependencies`, `lib/examples.ts`, `spec.ts`, `Importers.tsx`, `PlacementQuiz.tsx`, `SessionPage.tsx`, `data-schema.ts`, `Importers.tsx`, `plan.ts`, `ActiveClock`, `shuffle`, `chinese.ts`, `types.ts`, `add/store.ts`, `keywords.ts`, `SpeechNotice.tsx`, `LearnPage.tsx`, `study/store.test.ts`, `pinyin.ts`, `package.json`, `queue.ts`, `legacyRoutes.ts`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ImagePicker.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.056338028169014086 - nodes in this community are weakly interconnected._
- **Why does `Language` connect `types.ts` to `engine.test.ts`, `ImagePicker.tsx`, `study/store.ts`, `speech.ts`, `scripts/enrich.ts`, `db`, `types.ts`, `score.ts`, `resume.ts`, `settings.ts`, `prefill.ts`, `HandsFreePage.tsx`, `lib/examples.ts`, `useSettings`, `Exercises.tsx`, `spec.ts`, `LookupProvider.tsx`, `SessionPage.tsx`, `TopicDetailPage.tsx`, `data-schema.ts`, `Importers.tsx`, `WritingPage.tsx`, `MatchGamePage.tsx`, `plan.ts`, `WordGloss.tsx`, `add/store.ts`, `keywords.ts`, `LearnPage.tsx`, `InboxPanel.tsx`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `study/store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07581453634085213 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `ImagePicker.tsx`, `dependencies`, `SettingsPage.tsx`, `db`, `JourneyPage.tsx`, `useSettings`, `score.ts`, `OnboardingPage.tsx`, `settings.ts`, `prefill.ts`, `HandsFreePage.tsx`, `useSettings`, `Exercises.tsx`, `LookupProvider.tsx`, `Importers.tsx`, `PlacementQuiz.tsx`, `SessionPage.tsx`, `TopicDetailPage.tsx`, `Importers.tsx`, `WritingPage.tsx`, `PageHeader`, `MatchGamePage.tsx`, `ActiveClock`, `WordGloss.tsx`, `types.ts`, `LearnPage.tsx`, `HanziWriterViews.tsx`, `App.tsx`, `InboxPanel.tsx`, `package.json`, `ui.tsx`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
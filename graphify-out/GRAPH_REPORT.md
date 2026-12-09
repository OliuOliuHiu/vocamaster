# Graph Report - vol_app  (2026-12-09)

## Corpus Check
- 701 files · ~4,839,714 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 15 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 1702 nodes · 5864 edges · 69 communities (65 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 64 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `25a363c6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- TopicDetailPage.tsx
- types.ts
- study/store.ts
- dependencies
- speech.ts
- ai.ts
- update.test.ts
- validate.ts
- cx
- Exercises.tsx
- vitest
- importer.ts
- fsrs.ts
- HomePage.tsx
- scripts/enrich.ts
- tools
- LibraryPage.tsx
- BackupPage.tsx
- OnboardingPage.tsx
- lucide-react
- normalize.ts
- useSpeechCapture.ts
- package.json
- lib/examples.ts
- useSettings
- score.ts
- compilerOptions
- spec.ts
- images.ts
- HangmanPage.tsx
- TopicDetailPage.tsx
- SessionPage.tsx
- db
- WordComposer.tsx
- compilerOptions
- Importers.tsx
- Button
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- react
- Card
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- Luyện viết chữ Hán Implementation Plan
- SyncEngine
- WordCard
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
- cx
- topics/store.ts
- english.ts
- tsconfig.test.json
- ShareReceiverPage.tsx
- allowScripts
- queue.ts
- 2026-12-06-hanzi-writing-design.md

## God Nodes (most connected - your core abstractions)
1. `cx()` - 149 edges
2. `Button()` - 99 edges
3. `Card()` - 74 edges
4. `useSettings()` - 70 edges
5. `Language` - 64 edges
6. `SessionPage()` - 61 edges
7. `react` - 59 edges
8. `vitest` - 57 edges
9. `db` - 50 edges
10. `lucide-react` - 48 edges

## Surprising Connections (you probably didn't know these)
- `Task 2: `WritingPage` + route + link` --references--> `WritingPage()`  [INFERRED]
  docs/superpowers/plans/2026-12-06-hanzi-writing.md → src/pages/WritingPage.tsx
- `Task 1: `pickWritingRound`` --references--> `pickWritingRound()`  [INFERRED]
  docs/superpowers/plans/2026-12-06-hanzi-writing.md → src/features/games/writing.ts
- `Task 3: Entry points` --references--> `ModeGroup()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/pages/LearnPage.tsx
- `Task 1: Game logic` --references--> `WordCard`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/db/types.ts
- `Task 2: Hangman page and route` --references--> `practiceHref()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/features/study/items.ts

## Import Cycles
- 2-file cycle: `src/components/Mascot.tsx -> src/components/ui.tsx -> src/components/Mascot.tsx`

## Communities (69 total, 4 thin omitted)

### Community 0 - "TopicDetailPage.tsx"
Cohesion: 0.14
Nodes (17): errText(), initSync(), listeners, logout(), restore(), setStatus(), start(), status (+9 more)

### Community 1 - "types.ts"
Cohesion: 0.12
Nodes (26): fake-indexeddb, aiPatch(), AiWordInfo, prefillWord(), resolveEnglishBase(), run, swimming, tatoeba (+18 more)

### Community 2 - "study/store.ts"
Cohesion: 0.14
Nodes (27): RANK, starterRank(), ZH_STARTER, buildSessionQueue(), byRoute(), Candidate, Due, dueCards() (+19 more)

### Community 3 - "dependencies"
Cohesion: 0.10
Nodes (21): dependencies, @anthropic-ai/sdk@^1.3.0, dexie@^4.4.7, dexie-cloud-addon@^4.4.16, dexie-react-hooks@^4.4.0, emojilib@^4.0.3, hanzi-writer@^3.7.3, lucide-react@^1.64.0 (+13 more)

### Community 4 - "speech.ts"
Cohesion: 0.09
Nodes (45): App(), SpeechPrefsSync(), canSpeak(), effectiveRate(), hasVoice(), isRoboticVoice(), listVoices(), loadVoices() (+37 more)

### Community 5 - "ai.ts"
Cohesion: 0.15
Nodes (24): @anthropic-ai/sdk, AI_PROVIDERS, AiError, AiProvider, AiSentenceInfo, aiSentenceInfo(), AiSpeakingFeedback, aiSpeakingFeedback() (+16 more)

### Community 6 - "update.test.ts"
Cohesion: 0.15
Nodes (13): ManifestDeck, A, apple(), B, importWith(), meta, P, pear() (+5 more)

### Community 7 - "validate.ts"
Cohesion: 0.10
Nodes (36): { ctx, zhRaw }, proposals, raws, batchStates(), cachedIds(), download(), main(), Source (+28 more)

### Community 8 - "cx"
Cohesion: 0.11
Nodes (17): CollocationSchema, EN_LEVELS, Example, ExampleSchema, LanguageSchema, LEVEL_RANK, LevelSchema, RadicalBreakdown (+9 more)

### Community 9 - "Exercises.tsx"
Cohesion: 0.14
Nodes (29): DiffView(), zhFont(), StickyActions(), useIsMobile(), HandwritingPractice(), ratingFromSpeech(), loadCharPinyin(), micExplained() (+21 more)

### Community 10 - "vitest"
Cohesion: 0.19
Nodes (19): vitest, erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin(), syllablesInSentence(), check() (+11 more)

### Community 11 - "importer.ts"
Cohesion: 0.15
Nodes (22): pinyin-pro, buildSituationCards(), buildWordCard(), companionContent(), LinkableWord, linkKeywords(), SENTENCE_PERSONAL_FIELDS, situationDeckId() (+14 more)

### Community 12 - "fsrs.ts"
Cohesion: 0.33
Nodes (6): ts-fsrs@^6.0.0, ts-fsrs, isShortTerm(), reviewCard(), scheduler(), schedulers

### Community 13 - "HomePage.tsx"
Cohesion: 0.06
Nodes (63): ProgressCard(), Mascot(), MascotName, urls, DayStamp(), RankSeal(), StreakFlame(), XpBar() (+55 more)

### Community 14 - "scripts/enrich.ts"
Cohesion: 0.11
Nodes (25): AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, collectBatches(), confirm(), EnBatch (+17 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "LibraryPage.tsx"
Cohesion: 0.15
Nodes (20): DailyCounts, cardCosts(), counted(), countedMs(), DailyGoal, estimateSessionMinutes(), EXTRA_ROUND_SEC, forgetRate() (+12 more)

### Community 17 - "BackupPage.tsx"
Cohesion: 0.08
Nodes (43): ToastMessage, useToast(), BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), chooseBackupDir(), DirHandle (+35 more)

### Community 18 - "OnboardingPage.tsx"
Cohesion: 0.11
Nodes (15): diff(), Card, cardPersonal(), deckAdapter, DEVICE_ONLY_APP, imageAdapter, isEmpty(), isFullCard() (+7 more)

### Community 19 - "lucide-react"
Cohesion: 0.08
Nodes (47): Brand(), Layout(), NAV, SideLink(), shouldNudgeBackup(), AutoBackupBanner(), BackupNudge(), buildIcs() (+39 more)

### Community 20 - "normalize.ts"
Cohesion: 0.18
Nodes (27): log(), readLines(), buildCedict(), buildChinese(), buildCvdictCompact(), buildEnglish(), CsvRow, cvKey() (+19 more)

### Community 21 - "useSpeechCapture.ts"
Cohesion: 0.14
Nodes (14): createSilenceDetector(), SilenceEvent, SilenceOptions, run(), captureErrorMessage(), CaptureMode, CaptureStatus, RecognitionAlternative (+6 more)

### Community 22 - "package.json"
Cohesion: 0.08
Nodes (35): devDependencies, csv-parse@^7.0.3, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, @tailwindcss/vite@^4.3.3, tsx@^4.23.15, @types/node@^26.6.6, @types/react@^19.3.0 (+27 more)

### Community 23 - "lib/examples.ts"
Cohesion: 0.15
Nodes (21): buildCandidates(), gatherExamples(), norm(), now, isHan(), tokenizeEnglish(), buildSentenceIndex(), ExampleCandidate (+13 more)

### Community 24 - "useSettings"
Cohesion: 0.13
Nodes (35): CharReading, ChineseChars(), ChineseText(), HanVietLine(), loadPinyin(), PinyinFn, RadicalChips(), TONE_CLASS (+27 more)

### Community 25 - "score.ts"
Cohesion: 0.16
Nodes (25): applyHintCap(), bestOfAlternatives(), CharPinyin, chineseNumber(), EN_ONES, EN_TENS, englishNumberWords(), NO_APOSTROPHE (+17 more)

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "spec.ts"
Cohesion: 0.11
Nodes (32): ImageRef, PendingImage, WordTarget, chooseDistractors(), DistractorCandidate, shuffle(), buildSentenceSpec(), buildSpec() (+24 more)

### Community 28 - "images.ts"
Cohesion: 0.23
Nodes (12): attribution(), ImageProvider, ImageResult, ImageSearchError, normalizePexels(), normalizePixabay(), normalizeUnsplash(), PexelsJson (+4 more)

### Community 30 - "HangmanPage.tsx"
Cohesion: 0.07
Nodes (48): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Review Focus, Task 1: Game logic, Task 3: Entry points, Task 4: Final check, Cách tiếp cận đã chọn, Mục đích (+40 more)

### Community 31 - "TopicDetailPage.tsx"
Cohesion: 0.10
Nodes (33): react-router, LearnPage, TopicsPage, EmptyState(), Kbd(), TopicBanner(), topicDetailHref(), topicSessionHref() (+25 more)

### Community 32 - "SessionPage.tsx"
Cohesion: 0.08
Nodes (49): CardType, LadderLevel, learn(), CharProgress, CharState, hanChars(), HandwritingMode, handwritingOn() (+41 more)

### Community 33 - "db"
Cohesion: 0.15
Nodes (27): db, defaultDeckTitle(), DeckSelect(), deckTitleOf(), ensureDefaultDeck(), readLast(), useDeckChoice(), userWordDeck() (+19 more)

### Community 34 - "WordComposer.tsx"
Cohesion: 0.18
Nodes (17): clearComposerDraft(), ComposerDraft, loadComposerDraft(), saveComposerDraft(), ExampleOption, ImageChoice, SuggestableField, SuggestSource (+9 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "Importers.tsx"
Cohesion: 0.18
Nodes (14): AddPage, BulkWords(), Candidate, CandidateList(), inboxCount(), OCR_LANGS, OcrImport(), SubtitleImport() (+6 more)

### Community 38 - "Button"
Cohesion: 0.09
Nodes (39): dexie-react-hooks, lucide-react, react, ApiKeysPage, Button(), inputClass, selectClass, Variant (+31 more)

### Community 39 - "VocaMaster"
Cohesion: 0.14
Nodes (13): 10. Cấu trúc thư mục, 11. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Đồng bộ giữa các thiết bị (không bắt buộc), 6. Bắt câu (+5 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "react"
Cohesion: 0.36
Nodes (8): hanzi-writer, charDataLoader(), loadWriter(), strokeColors(), StrokeOrder(), WriterCtor, WritingQuiz(), WritingResult

### Community 42 - "Card"
Cohesion: 0.09
Nodes (29): BackupPage, DataDecksPage, FreeSpeakingPage, GuidePage, HangmanPage, LibraryPage, NotFoundPage, OnboardingPage (+21 more)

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

### Community 47 - "SyncEngine"
Cohesion: 0.15
Nodes (6): onLocalChange(), SyncKind, lastTouched(), SyncEngine, device(), KindAdapter

### Community 48 - "WordCard"
Cohesion: 0.15
Nodes (22): Task 2: Hangman page and route, Thiết kế, MatchGamePage, WordCard, exampleFor(), hanCount(), pickWritingRound(), ROUND_SIZE (+14 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "themes.ts"
Cohesion: 0.18
Nodes (14): TopicScope, parseTopicScope(), THEME_OVERRIDES, ThemeStats, isThemeId(), LABEL_THEME, byId, data (+6 more)

### Community 51 - "DataDecksPage.tsx"
Cohesion: 0.10
Nodes (36): LangMark(), deckTitle(), importWordDeck(), loadManifest(), Manifest, setDeckEnabled(), wordDeckId(), renameDeck() (+28 more)

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - "types.ts"
Cohesion: 0.12
Nodes (24): dexie, NEW_STUDY_STATE, VocaDB, Deck, Dialogue, DialogueLine, ReviewLog, SentenceCard (+16 more)

### Community 54 - "add/store.ts"
Cohesion: 0.14
Nodes (28): Register, enrichWordWithAi(), emptyDraft(), addInboxSentence(), approveSentence(), deleteSentence(), ensureDeck(), findExistingWordOrLemma() (+20 more)

### Community 55 - "SpeechNotice.tsx"
Cohesion: 0.60
Nodes (5): HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice()

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 57 - "comprehensible.ts"
Cohesion: 0.44
Nodes (7): coveredByKnown(), easiest(), isComprehensible(), known, unknownWords(), ensureCompanionSentence(), exampleForWord()

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 63 - "resilience.test.ts"
Cohesion: 0.17
Nodes (17): food, put(), ACTIVE_SESSION_KEY, chain, clearActiveSession(), dayOf(), enqueue(), loadActiveSession() (+9 more)

### Community 65 - "cx"
Cohesion: 0.10
Nodes (34): HandsFreePage, FlipCard(), cx(), SITUATION_TITLES, StudyState, SelectMark(), SelectToggle(), CardHeader() (+26 more)

### Community 66 - "topics/store.ts"
Cohesion: 0.22
Nodes (12): FOUNDATION_IDS, foundationFits(), interleaveFoundation(), SET, enabledWords(), foundationWords(), statsFor(), themeWords() (+4 more)

### Community 67 - "english.ts"
Cohesion: 0.17
Nodes (17): Highlighted(), adjForms(), ADJS, containsEnglishWord(), englishMatchPatterns(), englishWordForms(), MODALS, nounForms() (+9 more)

### Community 68 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 69 - "ShareReceiverPage.tsx"
Cohesion: 0.34
Nodes (10): ShareReceiverPage, SentenceSource, addCaptured(), QuickAdd(), bookmarkletCode(), captureLanguage(), cleanCaptured(), isSingleWord() (+2 more)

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

- **Why does `Language` connect `types.ts` to `types.ts`, `study/store.ts`, `speech.ts`, `ai.ts`, `update.test.ts`, `validate.ts`, `cx`, `Exercises.tsx`, `importer.ts`, `scripts/enrich.ts`, `BackupPage.tsx`, `useSpeechCapture.ts`, `lib/examples.ts`, `useSettings`, `score.ts`, `spec.ts`, `TopicDetailPage.tsx`, `SessionPage.tsx`, `db`, `Button`, `WordCard`, `themes.ts`, `DataDecksPage.tsx`, `add/store.ts`, `SpeechNotice.tsx`, `comprehensible.ts`, `cx`, `topics/store.ts`, `english.ts`, `ShareReceiverPage.tsx`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `TopicDetailPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1422924901185771 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `types.ts`, `study/store.ts`, `speech.ts`, `ai.ts`, `update.test.ts`, `importer.ts`, `HomePage.tsx`, `LibraryPage.tsx`, `BackupPage.tsx`, `lucide-react`, `useSpeechCapture.ts`, `package.json`, `lib/examples.ts`, `score.ts`, `spec.ts`, `images.ts`, `HangmanPage.tsx`, `TopicDetailPage.tsx`, `SessionPage.tsx`, `db`, `WordComposer.tsx`, `Importers.tsx`, `Button`, `ActiveClock`, `WordCard`, `themes.ts`, `DataDecksPage.tsx`, `types.ts`, `add/store.ts`, `comprehensible.ts`, `resilience.test.ts`, `cx`, `topics/store.ts`, `english.ts`, `ShareReceiverPage.tsx`, `queue.ts`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **Should `types.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11931818181818182 - nodes in this community are weakly interconnected._
- **Why does `cx()` connect `cx` to `speech.ts`, `Exercises.tsx`, `HomePage.tsx`, `BackupPage.tsx`, `lucide-react`, `useSettings`, `HangmanPage.tsx`, `TopicDetailPage.tsx`, `SessionPage.tsx`, `db`, `WordComposer.tsx`, `Importers.tsx`, `Button`, `react`, `Card`, `WordCard`, `DataDecksPage.tsx`, `add/store.ts`, `SpeechNotice.tsx`, `ShareReceiverPage.tsx`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `study/store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14022988505747128 - nodes in this community are weakly interconnected._
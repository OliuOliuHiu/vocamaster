# Graph Report - vocamaster  (2026-12-02)

## Corpus Check
- 694 files · ~4,837,118 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 1784 nodes · 5878 edges · 67 communities (64 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 61 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `64a1db37`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Layout.tsx
- dictionary.ts
- study/store.ts
- dependencies
- speech.ts
- ImagePicker.tsx
- importer.ts
- scripts/enrich.ts
- SyncEngine
- MatchGamePage
- SyncWelcome.tsx
- types.ts
- status.ts
- OnboardingPage.tsx
- resume.ts
- tools
- vitest
- backup.ts
- kinds.ts
- chinese.ts
- normalize.ts
- HangmanPage.tsx
- devDependencies
- lib/examples.ts
- score.ts
- useSettings
- compilerOptions
- spec.ts
- LookupProvider.tsx
- Task 2: Hangman page and route
- Importers.tsx
- queue.ts
- SessionPage.tsx
- package.json
- useSpeechCapture.ts
- compilerOptions
- vite.config.ts
- cloud.ts
- FreeSpeakingPage.tsx
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- cx
- importer.ts
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- HangmanPage.tsx
- SyncEngine
- HanziWriterViews.tsx
- extras
- HomePage.tsx
- WordGloss.tsx
- reminder-sw.js
- sync/capture.ts
- .reconcileChunk
- WordComposer.tsx
- Rà soát câu ví dụ (cập nhật 2026-11-15)
- TopicDetailPage.tsx
- vercel.json
- engine.ts
- tsconfig.json
- CLAUDE.md
- dev-entrypoint.sh
- SpeechNotice.tsx
- Exercises.tsx
- tesseract.js
- TopicDetailPage.tsx

## God Nodes (most connected - your core abstractions)
1. `cx()` - 147 edges
2. `Button()` - 98 edges
3. `Card()` - 78 edges
4. `useSettings()` - 71 edges
5. `Language` - 70 edges
6. `react` - 59 edges
7. `SessionPage()` - 57 edges
8. `vitest` - 54 edges
9. `lucide-react` - 50 edges
10. `db` - 50 edges

## Surprising Connections (you probably didn't know these)
- `Task 1: Game logic` --references--> `WordCard`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/db/types.ts
- `Task 2: Hangman page and route` --references--> `pickRound()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/features/games/hangman.ts
- `Task 2: Hangman page and route` --references--> `guessWord()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/features/games/hangman.ts
- `Cách tiếp cận đã chọn` --references--> `practiceHref()`  [INFERRED]
  docs/superpowers/specs/2026-11-30-hangman-design.md → src/features/study/items.ts
- `Task 1: Game logic` --references--> `meaningOf()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/features/study/spec.ts

## Import Cycles
- None detected.

## Communities (67 total, 3 thin omitted)

### Community 0 - "Layout.tsx"
Cohesion: 0.06
Nodes (56): react-dom@^19.3.1, react-dom, App(), SpeechPrefsSync(), Brand(), Layout(), NAV, ProgressCard() (+48 more)

### Community 1 - "dictionary.ts"
Cohesion: 0.15
Nodes (18): resolveEnglishBase(), known(), findExistingWord(), lookupWord(), clean(), shortViMeaning(), SKIP, cache (+10 more)

### Community 2 - "study/store.ts"
Cohesion: 0.07
Nodes (39): A, apple(), B, importWith(), learn(), meta, P, pear() (+31 more)

### Community 3 - "dependencies"
Cohesion: 0.14
Nodes (14): dependencies, @anthropic-ai/sdk@^1.3.0, dexie-cloud-addon@^4.4.16, dexie-react-hooks@^4.4.0, emojilib@^4.0.3, hanzi-writer@^3.7.3, lucide-react@^1.64.0, react@^19.3.1 (+6 more)

### Community 4 - "speech.ts"
Cohesion: 0.06
Nodes (66): SettingsPage, buildIcs(), isReminderDue(), localDayKey(), pad(), parseTime(), ReminderSettings(), toggle() (+58 more)

### Community 5 - "ImagePicker.tsx"
Cohesion: 0.08
Nodes (35): ImageRef, ImagePicker(), choose(), fromFile(), search(), InlineImageKey(), submit(), KEY_HELP (+27 more)

### Community 6 - "importer.ts"
Cohesion: 0.05
Nodes (60): dexie@^4.4.7, dexie, OnboardingPage, buildSituationCards(), buildWordCard(), companionContent(), LinkableWord, linkKeywords() (+52 more)

### Community 7 - "scripts/enrich.ts"
Cohesion: 0.10
Nodes (26): AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, collectBatches(), cands(), confirm() (+18 more)

### Community 8 - "SyncEngine"
Cohesion: 0.23
Nodes (14): @anthropic-ai/sdk, runAi(), AiError, AiSentenceInfo, aiSentenceInfo(), AiSpeakingFeedback, aiSpeakingFeedback(), checkClaudeKey() (+6 more)

### Community 9 - "MatchGamePage"
Cohesion: 0.11
Nodes (21): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Review Focus, Task 2: Hangman page and route, Task 3: Entry points, Task 4: Final check, Cách tiếp cận đã chọn, Mục đích (+13 more)

### Community 10 - "SyncWelcome.tsx"
Cohesion: 0.10
Nodes (36): { ctx, zhRaw }, proposals, raws, batchStates(), cachedIds(), download(), main(), Source (+28 more)

### Community 11 - "types.ts"
Cohesion: 0.11
Nodes (45): dexie-react-hooks, lucide-react, react, inputClass, selectClass, NEW_STUDY_STATE, SITUATION_TITLES, SituationFile (+37 more)

### Community 12 - "status.ts"
Cohesion: 0.24
Nodes (8): ts-fsrs, CardStatus, isLeech(), LEECH_LAPSES, sentenceStatus(), STATUS_LABEL, base, matchesWordFilter()

### Community 13 - "OnboardingPage.tsx"
Cohesion: 0.05
Nodes (67): vitest, ReviewLog, getCharProgress(), LevelInfo, levelInfo(), RANKS, totalXp(), XP_CORRECT (+59 more)

### Community 14 - "resume.ts"
Cohesion: 0.20
Nodes (15): CardType, ACTIVE_SESSION_KEY, chain, clearActiveSession(), dayOf(), enqueue(), loadActiveSession(), peekActiveSession() (+7 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "vitest"
Cohesion: 0.07
Nodes (26): zod@^4.6.7, zod, THEME_OVERRIDES, LABEL_THEME, byId, data, FILES, THEME_IDS (+18 more)

### Community 17 - "backup.ts"
Cohesion: 0.07
Nodes (46): ToastMessage, useToast(), BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), chooseBackupDir(), DirHandle (+38 more)

### Community 18 - "kinds.ts"
Cohesion: 0.11
Nodes (18): diff(), Card, cardAdapter(), table(), cardPersonal(), deckAdapter, DEVICE_ONLY_APP, imageAdapter (+10 more)

### Community 19 - "chinese.ts"
Cohesion: 0.16
Nodes (21): pinyin-pro@^3.29.5, pinyin-pro, erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin(), syllablesInSentence() (+13 more)

### Community 20 - "normalize.ts"
Cohesion: 0.16
Nodes (28): log(), readLines(), ROOT, buildCedict(), buildChinese(), buildCvdictCompact(), buildEnglish(), CsvRow (+20 more)

### Community 21 - "HangmanPage.tsx"
Cohesion: 0.11
Nodes (37): Task 1: Game logic, COLORS, Confetti(), allRevealed(), comboMultiplier(), guessLetter(), guessWord(), Hint (+29 more)

### Community 22 - "devDependencies"
Cohesion: 0.13
Nodes (15): devDependencies, csv-parse@^7.0.3, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, tsx@^4.23.15, @types/react@^19.3.0, @types/react-dom@^19.3.0, unbzip2-stream@^1.4.3 (+7 more)

### Community 23 - "lib/examples.ts"
Cohesion: 0.13
Nodes (23): gatherExamples(), push(), norm(), now, isHan(), containsEnglishWord(), englishMatchPatterns(), tokenizeEnglish() (+15 more)

### Community 24 - "score.ts"
Cohesion: 0.15
Nodes (25): applyHintCap(), bestOfAlternatives(), CharPinyin, chineseNumber(), EN_ONES, EN_TENS, englishNumberWords(), NO_APOSTROPHE (+17 more)

### Community 25 - "useSettings"
Cohesion: 0.18
Nodes (25): CharReading, ChineseChars(), ChineseText(), HanVietLine(), loadPinyin(), PinyinFn, RadicalChips(), TONE_CLASS (+17 more)

### Community 26 - "compilerOptions"
Cohesion: 0.07
Nodes (28): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+20 more)

### Community 27 - "spec.ts"
Cohesion: 0.10
Nodes (31): WordTarget, shuffle(), buildSentenceSpec(), buildSpec(), buildWordSpec(), cap(), capabilities(), choice() (+23 more)

### Community 28 - "LookupProvider.tsx"
Cohesion: 0.14
Nodes (21): fake-indexeddb, defaultDeckTitle(), ensureDefaultDeck(), readLast(), useDeckChoice(), target(), userWordDeck(), LookupContext (+13 more)

### Community 29 - "Task 2: Hangman page and route"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 30 - "Importers.tsx"
Cohesion: 0.12
Nodes (27): AddPage, ShareReceiverPage, addInboxSentence(), importWordsCsv(), CaptureGuide(), BulkWords(), Candidate, CandidateList() (+19 more)

### Community 31 - "queue.ts"
Cohesion: 0.22
Nodes (10): isShortTerm(), reviewCard(), scheduler(), schedulers, buildQueue(), mixByRatio(), reinsertOffset(), spread() (+2 more)

### Community 32 - "SessionPage.tsx"
Cohesion: 0.07
Nodes (54): LangMark(), StickyActions(), useIsMobile(), LadderLevel, CharProgress, CharState, hanChars(), HandwritingMode (+46 more)

### Community 33 - "package.json"
Cohesion: 0.14
Nodes (13): allowScripts, esbuild@0.28.2, tesseract.js, @types/node@^26.6.6, @types/unbzip2-stream@^1.4.3, typescript@^7.0.2, name, private (+5 more)

### Community 34 - "useSpeechCapture.ts"
Cohesion: 0.13
Nodes (14): createSilenceDetector(), SilenceEvent, SilenceOptions, run(), captureErrorMessage(), CaptureMode, CaptureStatus, RecognitionAlternative (+6 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "vite.config.ts"
Cohesion: 0.20
Nodes (18): enrichWordWithAi(), aiPatch(), AiWordInfo, emptyDraft(), prefillWord(), run, swimming, tatoeba (+10 more)

### Community 37 - "cloud.ts"
Cohesion: 0.23
Nodes (12): errText(), initSync(), onUser(), listeners, logout(), restore(), setStatus(), start() (+4 more)

### Community 38 - "FreeSpeakingPage.tsx"
Cohesion: 0.10
Nodes (26): Highlighted(), Register, SentenceKeyword, SentenceSource, approveSentence(), deleteSentence(), ensureDeck(), findExistingWordOrLemma() (+18 more)

### Community 39 - "VocaMaster"
Cohesion: 0.14
Nodes (13): 10. Cấu trúc thư mục, 11. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Đồng bộ giữa các thiết bị (không bắt buộc), 6. Bắt câu (+5 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "cx"
Cohesion: 0.10
Nodes (29): zhFont(), Button(), Card(), cx(), setDeckEnabled(), RecentWords(), InboxWord(), DeckFilter() (+21 more)

### Community 42 - "importer.ts"
Cohesion: 0.07
Nodes (38): react-router, ApiKeysPage, BackupPage, DataDecksPage, DialoguePage, DialoguesPage, FreeSpeakingPage, GuidePage (+30 more)

### Community 43 - "ActiveClock"
Cohesion: 0.23
Nodes (4): ActiveClock, ACTIVITY, IDLE_GAP_MS, clockAt()

### Community 44 - "Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)"
Cohesion: 0.18
Nodes (10): EN A2 (20/1411), EN B1 (20/2445), EN B2 (20/2778), EN C1 (20/1064), Mẫu kiểm tra thủ công (20 mục/cấp, seed 42), ZH HSK1 (20/508), ZH HSK2 (20/752), ZH HSK3 (20/955) (+2 more)

### Community 45 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, data:enrich, data:fetch, data:normalize, data:validate, dev, preview (+3 more)

### Community 46 - "HangmanPage.tsx"
Cohesion: 0.24
Nodes (11): adjForms(), ADJS, englishWordForms(), MODALS, nounForms(), PLURALS, sForm(), shouldDouble() (+3 more)

### Community 47 - "SyncEngine"
Cohesion: 0.30
Nodes (4): onLocalChange(), SyncKind, SyncEngine, device()

### Community 48 - "HanziWriterViews.tsx"
Cohesion: 0.27
Nodes (10): hanzi-writer, charDataLoader(), HandwritingPractice(), loadWriter(), strokeColors(), StrokeOrder(), WriterCtor, WritingQuiz() (+2 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "HomePage.tsx"
Cohesion: 0.24
Nodes (7): ProgressBar(), Ring(), DeckScope, deckScope(), isCompanionDeck(), Goal(), WEEKDAY

### Community 51 - "WordGloss.tsx"
Cohesion: 0.23
Nodes (9): shortMeaning(), splitKnown(), WordGloss(), AudioButton(), ChoiceExercise(), IntroExercise(), afterTrace(), next() (+1 more)

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - "sync/capture.ts"
Cohesion: 0.20
Nodes (8): appLevel(), afterCommit(), captureMiddleware, captureTable(), ChangeListener, listeners, newUid(), TABLE_KIND

### Community 54 - ".reconcileChunk"
Cohesion: 0.23
Nodes (3): agree(), putRow(), KindAdapter

### Community 55 - "WordComposer.tsx"
Cohesion: 0.12
Nodes (23): Badge(), DeckSelect(), deckTitleOf(), clearComposerDraft(), ComposerDraft, loadComposerDraft(), saveComposerDraft(), fakeStorage() (+15 more)

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 57 - "TopicDetailPage.tsx"
Cohesion: 0.21
Nodes (11): knownBands(), pickPlacementQuestions(), PlacementWord, words, wordsInBands(), PlacementQuiz(), answer(), Question (+3 more)

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 59 - "engine.ts"
Cohesion: 0.25
Nodes (7): SyncDB, Dirty, lastTouched(), SyncItem, ADAPTERS, KIND_ORDER, Personal

### Community 63 - "SpeechNotice.tsx"
Cohesion: 0.60
Nodes (5): HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice()

### Community 64 - "Exercises.tsx"
Cohesion: 0.11
Nodes (27): DiffView(), ratingFromSpeech(), SpeechScore, loadCharPinyin(), micExplained(), Props, SpeechOutcome, speechOutcome() (+19 more)

### Community 65 - "tesseract.js"
Cohesion: 0.67
Nodes (3): tesseract.js@^7.0.0, tesseract.js, run()

### Community 66 - "TopicDetailPage.tsx"
Cohesion: 0.10
Nodes (42): LearnPage, TopicsPage, Kbd(), DailyCounts, isNewWord(), isStudyable(), TopicScope, foundationFits() (+34 more)

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Language` connect `types.ts` to `dictionary.ts`, `study/store.ts`, `speech.ts`, `ImagePicker.tsx`, `importer.ts`, `scripts/enrich.ts`, `SyncEngine`, `SyncWelcome.tsx`, `vitest`, `backup.ts`, `lib/examples.ts`, `score.ts`, `useSettings`, `spec.ts`, `LookupProvider.tsx`, `Importers.tsx`, `SessionPage.tsx`, `useSpeechCapture.ts`, `vite.config.ts`, `FreeSpeakingPage.tsx`, `importer.ts`, `WordComposer.tsx`, `SpeechNotice.tsx`, `Exercises.tsx`, `TopicDetailPage.tsx`?**
  _High betweenness centrality (0.086) - this node is a cross-community bridge._
- **Should `Layout.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05835010060362173 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `OnboardingPage.tsx` to `dictionary.ts`, `study/store.ts`, `speech.ts`, `ImagePicker.tsx`, `importer.ts`, `types.ts`, `status.ts`, `vitest`, `backup.ts`, `chinese.ts`, `HangmanPage.tsx`, `devDependencies`, `lib/examples.ts`, `score.ts`, `spec.ts`, `LookupProvider.tsx`, `Importers.tsx`, `queue.ts`, `SessionPage.tsx`, `package.json`, `useSpeechCapture.ts`, `vite.config.ts`, `FreeSpeakingPage.tsx`, `ActiveClock`, `HomePage.tsx`, `sync/capture.ts`, `WordComposer.tsx`, `TopicDetailPage.tsx`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **Should `study/store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06516290726817042 - nodes in this community are weakly interconnected._
- **Why does `cx()` connect `cx` to `Layout.tsx`, `speech.ts`, `ImagePicker.tsx`, `importer.ts`, `MatchGamePage`, `types.ts`, `OnboardingPage.tsx`, `backup.ts`, `HangmanPage.tsx`, `useSettings`, `LookupProvider.tsx`, `Importers.tsx`, `SessionPage.tsx`, `vite.config.ts`, `FreeSpeakingPage.tsx`, `importer.ts`, `HanziWriterViews.tsx`, `HomePage.tsx`, `WordGloss.tsx`, `WordComposer.tsx`, `SpeechNotice.tsx`, `Exercises.tsx`, `TopicDetailPage.tsx`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Should `speech.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.059125085440874914 - nodes in this community are weakly interconnected._
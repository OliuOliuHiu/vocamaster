# Graph Report - vocamaster  (2026-12-02)

## Corpus Check
- 693 files · ~4,834,956 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 1758 nodes · 5801 edges · 76 communities (73 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 61 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f7a29c85`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ai.ts
- App.tsx
- LearnPage.tsx
- dependencies
- speech.ts
- ImagePicker.tsx
- types.ts
- themes.ts
- StatsPage.tsx
- HangmanPage.tsx
- SyncWelcome.tsx
- dictionary.ts
- data-schema.ts
- HanziWriterViews.tsx
- resume.ts
- tools
- useProgress.ts
- backup.ts
- kinds.ts
- validate.ts
- normalize.ts
- importer.ts
- devDependencies
- lib/examples.ts
- ladder.ts
- cx
- compilerOptions
- spec.ts
- db
- comprehensible.ts
- TopicDetailPage.tsx
- cloud.ts
- add/store.ts
- Layout.tsx
- SpeechPractice.tsx
- compilerOptions
- vite.config.ts
- Exercises.tsx
- english.ts
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- HomePage.tsx
- settings.ts
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- HandsFreePage.tsx
- time.ts
- ui.tsx
- extras
- Task 2: Hangman page and route
- pinyin.ts
- reminder-sw.js
- ApiKeysPage.tsx
- Button
- useSettings
- Rà soát câu ví dụ (cập nhật 2026-11-15)
- LibraryPage.tsx
- vercel.json
- WordComposer.tsx
- tsconfig.json
- CLAUDE.md
- dev-entrypoint.sh
- Button
- SessionPage.tsx
- cloud.ts
- queue.ts
- useStudyReminder.ts
- engine.test.ts
- update.test.ts
- sync/capture.ts
- legacyRoutes.ts
- Language
- lucide-react
- main.tsx
- allowScripts

## God Nodes (most connected - your core abstractions)
1. `cx()` - 144 edges
2. `Button()` - 99 edges
3. `Card()` - 84 edges
4. `useSettings()` - 71 edges
5. `Language` - 70 edges
6. `react` - 59 edges
7. `SessionPage()` - 57 edges
8. `vitest` - 53 edges
9. `lucide-react` - 50 edges
10. `db` - 50 edges

## Surprising Connections (you probably didn't know these)
- `Task 1: Game logic` --references--> `WordCard`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/db/types.ts
- `Thiết kế` --references--> `useSpeak()`  [INFERRED]
  docs/superpowers/specs/2026-11-30-hangman-design.md → src/hooks/useSpeak.ts
- `Task 2: Hangman page and route` --references--> `MatchGamePage()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/pages/MatchGamePage.tsx
- `Task 2: Hangman page and route` --references--> `guessWord()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/features/games/hangman.ts
- `Task 2: Hangman page and route` --references--> `pickRound()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/features/games/hangman.ts

## Import Cycles
- None detected.

## Communities (76 total, 3 thin omitted)

### Community 0 - "ai.ts"
Cohesion: 0.15
Nodes (21): @anthropic-ai/sdk, enrichWordWithAi(), runAi(), runAi(), LookupResult, LookupContext, add(), Open (+13 more)

### Community 1 - "App.tsx"
Cohesion: 0.08
Nodes (33): react-router, App(), DialoguesPage, FreeSpeakingPage, GuidePage, HangmanPage, LibraryPage, NotFoundPage (+25 more)

### Community 2 - "LearnPage.tsx"
Cohesion: 0.13
Nodes (21): Task 3: Entry points, LearnPage, Kbd(), Outcome, TopicBanner(), buildSessionQueue(), dueCards(), enabledDeckIds() (+13 more)

### Community 3 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, @anthropic-ai/sdk@^1.3.0, dexie@^4.4.7, dexie-cloud-addon@^4.4.16, dexie-react-hooks@^4.4.0, emojilib@^4.0.3, lucide-react@^1.64.0, pinyin-pro@^3.29.5 (+11 more)

### Community 4 - "speech.ts"
Cohesion: 0.25
Nodes (15): canSpeak(), effectiveRate(), isRoboticVoice(), listVoices(), loadVoices(), matchesLanguage(), norm(), pickVoice() (+7 more)

### Community 5 - "ImagePicker.tsx"
Cohesion: 0.16
Nodes (17): choose(), fromFile(), search(), attribution(), downloadImage(), ImageProvider, ImageResult, ImageSearchError (+9 more)

### Community 6 - "types.ts"
Cohesion: 0.26
Nodes (15): VocaDB, Deck, Dialogue, DialogueLine, ReviewLog, SentenceCard, Setting, StoredImage (+7 more)

### Community 7 - "themes.ts"
Cohesion: 0.15
Nodes (16): TopicScope, parseTopicScope(), THEME_OVERRIDES, ThemeStats, ICON, TONE, isThemeId(), LABEL_THEME (+8 more)

### Community 8 - "StatsPage.tsx"
Cohesion: 0.18
Nodes (23): getCharProgress(), addDays(), dayKey(), forecast(), HeatCell, heatmap(), isKnownWord(), levelProgress() (+15 more)

### Community 9 - "HangmanPage.tsx"
Cohesion: 0.12
Nodes (34): Task 1: Game logic, COLORS, Confetti(), allRevealed(), comboMultiplier(), guessLetter(), guessWord(), Hint (+26 more)

### Community 10 - "SyncWelcome.tsx"
Cohesion: 0.22
Nodes (18): Shell(), SyncNudge(), dismiss(), SyncWelcome(), skip(), useSyncNudge(), useWelcomeGate(), Cloud (+10 more)

### Community 11 - "dictionary.ts"
Cohesion: 0.12
Nodes (23): emptyDraft(), prefillWord(), findExistingWord(), loadTatoebaIndex(), lookup(), importWordsCsv(), run(), lookupWord() (+15 more)

### Community 12 - "data-schema.ts"
Cohesion: 0.05
Nodes (43): zod@^4.6.7, zod, AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, confirm() (+35 more)

### Community 13 - "HanziWriterViews.tsx"
Cohesion: 0.27
Nodes (9): hanzi-writer@^3.7.3, hanzi-writer, charDataLoader(), loadWriter(), strokeColors(), StrokeOrder(), WriterCtor, WritingQuiz() (+1 more)

### Community 14 - "resume.ts"
Cohesion: 0.12
Nodes (19): food, put(), ACTIVE_SESSION_KEY, chain, clearActiveSession(), dayOf(), enqueue(), loadActiveSession() (+11 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "useProgress.ts"
Cohesion: 0.19
Nodes (15): vitest, LevelInfo, levelInfo(), RANKS, totalXp(), XP_CORRECT, XP_WRONG, xpForLevel() (+7 more)

### Community 17 - "backup.ts"
Cohesion: 0.08
Nodes (34): BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), DirHandle, filesToPrune(), folderBackupSupported(), forgetBackupDir() (+26 more)

### Community 18 - "kinds.ts"
Cohesion: 0.09
Nodes (24): SyncDB, diff(), Dirty, SyncItem, ADAPTERS, Card, cardAdapter(), table() (+16 more)

### Community 19 - "validate.ts"
Cohesion: 0.09
Nodes (40): { ctx, zhRaw }, proposals, raws, batchStates(), cachedIds(), collectBatches(), cands(), main() (+32 more)

### Community 20 - "normalize.ts"
Cohesion: 0.19
Nodes (25): log(), readLines(), buildCedict(), buildChinese(), buildCvdictCompact(), buildEnglish(), CsvRow, cvKey() (+17 more)

### Community 21 - "importer.ts"
Cohesion: 0.11
Nodes (31): buildSituationCards(), buildWordCard(), LinkableWord, linkKeywords(), SENTENCE_PERSONAL_FIELDS, SITUATION_TITLES, situationDeckId(), SituationFile (+23 more)

### Community 22 - "devDependencies"
Cohesion: 0.10
Nodes (25): devDependencies, csv-parse@^7.0.3, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, tsx@^4.23.15, @types/node@^26.6.6, @types/react@^19.3.0, @types/react-dom@^19.3.0 (+17 more)

### Community 23 - "lib/examples.ts"
Cohesion: 0.11
Nodes (30): check(), now, applyTone(), containsChineseWord(), countHanzi(), isHan(), MARK_TO_TONE, numericToMarks() (+22 more)

### Community 24 - "ladder.ts"
Cohesion: 0.07
Nodes (40): CardType, LadderLevel, ExerciseResult, reviewCard(), scheduler(), schedulers, AnswerSignal, CardCapabilities (+32 more)

### Community 25 - "cx"
Cohesion: 0.14
Nodes (27): DataDecksPage, zhFont(), Badge(), Card(), cx(), Manifest, setDeckEnabled(), DeckSelect() (+19 more)

### Community 26 - "compilerOptions"
Cohesion: 0.07
Nodes (28): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+20 more)

### Community 27 - "spec.ts"
Cohesion: 0.11
Nodes (30): WordTarget, chooseDistractors(), buildSentenceSpec(), buildSpec(), buildWordSpec(), cap(), capabilities(), choice() (+22 more)

### Community 28 - "db"
Cohesion: 0.16
Nodes (25): defaultDeckTitle(), ensureDefaultDeck(), userWordDeck(), defaultDeckId(), kindOf(), MoveBar(), move(), Table (+17 more)

### Community 29 - "comprehensible.ts"
Cohesion: 0.25
Nodes (11): companionContent(), refreshCompanions(), coveredByKnown(), easiest(), isComprehensible(), known, unknownWords(), ensureCompanionSentence() (+3 more)

### Community 30 - "TopicDetailPage.tsx"
Cohesion: 0.20
Nodes (21): meaningOf(), isNewWord(), isStudyable(), foundationFits(), topicSessionHref(), enabledWords(), foundationWords(), statsFor() (+13 more)

### Community 31 - "cloud.ts"
Cohesion: 0.15
Nodes (9): SyncKind, restore(), start(), lastTouched(), SyncEngine, agree(), putRow(), device() (+1 more)

### Community 32 - "add/store.ts"
Cohesion: 0.16
Nodes (19): Register, SentenceSource, addInboxSentence(), approveSentence(), deleteSentence(), ensureDeck(), knownWordsIn(), refreshCount() (+11 more)

### Community 33 - "Layout.tsx"
Cohesion: 0.24
Nodes (14): Brand(), Layout(), NAV, ProgressCard(), SideLink(), RankSeal(), StreakFlame(), XpBar() (+6 more)

### Community 34 - "SpeechPractice.tsx"
Cohesion: 0.06
Nodes (54): pinyin-pro, DiffView(), applyHintCap(), bestOfAlternatives(), CharPinyin, chineseNumber(), EN_ONES, EN_TENS (+46 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "vite.config.ts"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 37 - "Exercises.tsx"
Cohesion: 0.16
Nodes (22): CopybookWord(), StoredImage(), shortMeaning(), splitKnown(), WordGloss(), HandwritingPractice(), AudioButton(), BaseProps (+14 more)

### Community 38 - "english.ts"
Cohesion: 0.27
Nodes (10): adjForms(), ADJS, englishWordForms(), nounForms(), PLURALS, sForm(), shouldDouble(), table() (+2 more)

### Community 39 - "VocaMaster"
Cohesion: 0.14
Nodes (13): 10. Cấu trúc thư mục, 11. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Đồng bộ giữa các thiết bị (không bắt buộc), 6. Bắt câu (+5 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "HomePage.tsx"
Cohesion: 0.18
Nodes (14): DayStamp(), Ring(), DeckScope, deckScope(), isCompanionDeck(), ladderDistribution(), LADDER_LABEL, Goal() (+6 more)

### Community 42 - "settings.ts"
Cohesion: 0.15
Nodes (23): LangMark(), ProgressBar(), applyPlacement(), PLACEMENT_BANDS, PlacementOutcome, PlacementQuiz(), TopicChoice, AppSettings (+15 more)

### Community 43 - "ActiveClock"
Cohesion: 0.23
Nodes (4): ActiveClock, ACTIVITY, IDLE_GAP_MS, clockAt()

### Community 44 - "Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)"
Cohesion: 0.18
Nodes (10): EN A2 (20/1411), EN B1 (20/2445), EN B2 (20/2778), EN C1 (20/1064), Mẫu kiểm tra thủ công (20 mục/cấp, seed 42), ZH HSK1 (20/508), ZH HSK2 (20/752), ZH HSK3 (20/955) (+2 more)

### Community 45 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, data:enrich, data:fetch, data:normalize, data:validate, dev, preview (+3 more)

### Community 46 - "HandsFreePage.tsx"
Cohesion: 0.09
Nodes (31): DialoguePage, HandsFreePage, MatchGamePage, FlipCard(), DistractorCandidate, shuffle(), defaultLanguage(), useDefaultLanguage() (+23 more)

### Community 47 - "time.ts"
Cohesion: 0.13
Nodes (22): DailyCounts, planSession(), studyClock(), cardCosts(), counted(), DailyGoal, dailyGoal(), estimateSessionMinutes() (+14 more)

### Community 48 - "ui.tsx"
Cohesion: 0.14
Nodes (18): dexie-react-hooks, react, inputClass, selectClass, Variant, VARIANTS, db, readLast() (+10 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "Task 2: Hangman page and route"
Cohesion: 0.14
Nodes (18): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Review Focus, Task 2: Hangman page and route, Task 4: Final check, Cách tiếp cận đã chọn, Mục đích, Thiết kế (+10 more)

### Community 51 - "pinyin.ts"
Cohesion: 0.36
Nodes (8): erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin(), syllablesInSentence(), buildCandidates(), normalizePinyin()

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - "ApiKeysPage.tsx"
Cohesion: 0.17
Nodes (11): ApiKeysPage, InlineImageKey(), submit(), checkApiKey(), KeyName, LABEL, ApiKeysPage(), setKey() (+3 more)

### Community 54 - "Button"
Cohesion: 0.14
Nodes (22): AddPage, ShareReceiverPage, CaptureGuide(), Candidate, CandidateList(), inboxCount(), OCR_LANGS, OcrImport() (+14 more)

### Community 55 - "useSettings"
Cohesion: 0.17
Nodes (22): CharReading, ChineseChars(), ChineseText(), HanVietLine(), loadPinyin(), PinyinFn, RadicalChips(), TONE_CLASS (+14 more)

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 57 - "LibraryPage.tsx"
Cohesion: 0.09
Nodes (25): DeckFilter(), SelectMark(), SelectToggle(), posLabel(), ZH_POS, CardStatus, isLeech(), LEECH_LAPSES (+17 more)

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 59 - "WordComposer.tsx"
Cohesion: 0.16
Nodes (15): ImageRef, clearComposerDraft(), ComposerDraft, loadComposerDraft(), saveComposerDraft(), fakeStorage(), ExampleOption, ImageChoice (+7 more)

### Community 63 - "Button"
Cohesion: 0.18
Nodes (16): SettingsPage, Button(), newCardsForMinutes(), LinkRow(), NumberField(), RoboticVoiceHint(), Section(), SettingsPage() (+8 more)

### Community 64 - "SessionPage.tsx"
Cohesion: 0.08
Nodes (44): HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice(), StickyActions(), useIsMobile(), CharProgress (+36 more)

### Community 65 - "cloud.ts"
Cohesion: 0.17
Nodes (13): errText(), initSync(), onUser(), listeners, logout(), setStatus(), status, stop() (+5 more)

### Community 66 - "queue.ts"
Cohesion: 0.57
Nodes (4): buildQueue(), mixByRatio(), reinsertOffset(), spread()

### Community 67 - "useStudyReminder.ts"
Cohesion: 0.26
Nodes (15): buildIcs(), isReminderDue(), localDayKey(), pad(), parseTime(), ReminderSettings(), toggle(), checkNow() (+7 more)

### Community 68 - "engine.test.ts"
Cohesion: 0.19
Nodes (8): dexie, fake-indexeddb, NEW_STUDY_STATE, loadManifest(), opened, needsImport(), missingBuiltinDecks(), restoreBuiltinDecks()

### Community 69 - "update.test.ts"
Cohesion: 0.15
Nodes (13): ManifestDeck, A, apple(), B, learn(), meta, P, pear() (+5 more)

### Community 70 - "sync/capture.ts"
Cohesion: 0.24
Nodes (8): afterCommit(), captureMiddleware, captureTable(), ChangeListener, listeners, newUid(), onLocalChange(), TABLE_KIND

### Community 71 - "legacyRoutes.ts"
Cohesion: 0.17
Nodes (11): knownBands(), pickPlacementQuestions(), PlacementWord, words, wordsInBands(), answer(), HASHES, KEYS (+3 more)

### Community 72 - "Language"
Cohesion: 0.25
Nodes (10): Highlighted(), gatherExamples(), push(), norm(), Language, SentenceIndex, escapeRegExp(), findKeywordSpan() (+2 more)

### Community 73 - "lucide-react"
Cohesion: 0.27
Nodes (10): lucide-react, BackupPage, ToastMessage, useToast(), chooseBackupDir(), exportAnki(), AutoBackupCard(), BackupPage() (+2 more)

### Community 74 - "main.tsx"
Cohesion: 0.27
Nodes (7): react-dom@^19.3.1, react-dom, applyTheme(), getTheme(), media(), Theme, watchSystemTheme()

### Community 75 - "allowScripts"
Cohesion: 0.67
Nodes (3): allowScripts, esbuild@0.28.2, tesseract.js

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Language` connect `Language` to `ai.ts`, `App.tsx`, `speech.ts`, `types.ts`, `themes.ts`, `dictionary.ts`, `data-schema.ts`, `backup.ts`, `validate.ts`, `importer.ts`, `lib/examples.ts`, `ladder.ts`, `cx`, `spec.ts`, `db`, `comprehensible.ts`, `TopicDetailPage.tsx`, `add/store.ts`, `SpeechPractice.tsx`, `Exercises.tsx`, `settings.ts`, `HandsFreePage.tsx`, `ui.tsx`, `Button`, `useSettings`, `LibraryPage.tsx`, `WordComposer.tsx`, `Button`, `SessionPage.tsx`, `engine.test.ts`, `update.test.ts`?**
  _High betweenness centrality (0.095) - this node is a cross-community bridge._
- **Should `App.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07897793263646923 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `useProgress.ts` to `speech.ts`, `ImagePicker.tsx`, `themes.ts`, `StatsPage.tsx`, `HangmanPage.tsx`, `dictionary.ts`, `data-schema.ts`, `resume.ts`, `backup.ts`, `importer.ts`, `devDependencies`, `lib/examples.ts`, `ladder.ts`, `spec.ts`, `db`, `comprehensible.ts`, `TopicDetailPage.tsx`, `add/store.ts`, `SpeechPractice.tsx`, `HomePage.tsx`, `ActiveClock`, `HandsFreePage.tsx`, `time.ts`, `ui.tsx`, `pinyin.ts`, `ApiKeysPage.tsx`, `Button`, `LibraryPage.tsx`, `WordComposer.tsx`, `SessionPage.tsx`, `queue.ts`, `useStudyReminder.ts`, `engine.test.ts`, `update.test.ts`, `legacyRoutes.ts`, `Language`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **Should `LearnPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12535612535612536 - nodes in this community are weakly interconnected._
- **Why does `cx()` connect `cx` to `App.tsx`, `LearnPage.tsx`, `themes.ts`, `StatsPage.tsx`, `HangmanPage.tsx`, `HanziWriterViews.tsx`, `ladder.ts`, `db`, `TopicDetailPage.tsx`, `add/store.ts`, `Layout.tsx`, `SpeechPractice.tsx`, `Exercises.tsx`, `HomePage.tsx`, `settings.ts`, `HandsFreePage.tsx`, `ui.tsx`, `ApiKeysPage.tsx`, `Button`, `useSettings`, `LibraryPage.tsx`, `WordComposer.tsx`, `Button`, `SessionPage.tsx`, `useStudyReminder.ts`, `lucide-react`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Should `HangmanPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11538461538461539 - nodes in this community are weakly interconnected._
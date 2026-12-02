# Graph Report - vocamaster  (2026-12-02)

## Corpus Check
- 693 files · ~4,835,017 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 1764 nodes · 5811 edges · 73 communities (69 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 61 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0d374672`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ai.ts
- App.tsx
- study/store.ts
- dependencies
- speech.ts
- ImagePicker.tsx
- types.ts
- data-schema.ts
- SyncEngine
- hangman.ts
- SyncWelcome.tsx
- dictionary.ts
- data-schema.ts
- OnboardingPage.tsx
- resume.ts
- tools
- vitest
- backup.ts
- kinds.ts
- common.ts
- normalize.ts
- WordComposer
- devDependencies
- lib/examples.ts
- ladder.ts
- BackupPage.tsx
- compilerOptions
- spec.ts
- db
- Task 2: Hangman page and route
- engine.test.ts
- cloud.ts
- add/store.ts
- LearnPage.tsx
- SpeechPractice.tsx
- compilerOptions
- vite.config.ts
- Language
- FreeSpeakingPage.tsx
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- cx
- importer.ts
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- HangmanPage.tsx
- time.ts
- themes.ts
- extras
- autoBackup.ts
- pinyin.ts
- reminder-sw.js
- ui.tsx
- Button
- Exercises.tsx
- Rà soát câu ví dụ (cập nhật 2026-11-15)
- TopicDetailPage.tsx
- vercel.json
- DataDecksPage.tsx
- tsconfig.json
- CLAUDE.md
- dev-entrypoint.sh
- Layout.tsx
- SessionPage.tsx
- WordEditor.tsx
- queue.ts
- useStudyReminder.ts
- Importers.tsx
- settings.ts
- plan.ts
- fakeStorage
- package.json

## God Nodes (most connected - your core abstractions)
1. `cx()` - 146 edges
2. `Button()` - 98 edges
3. `Card()` - 78 edges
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
- `Review Focus` --references--> `useKeys()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/hooks/useKeys.ts
- `Thiết kế` --references--> `useKeys()`  [INFERRED]
  docs/superpowers/specs/2026-11-30-hangman-design.md → src/hooks/useKeys.ts
- `Thiết kế` --references--> `useSpeak()`  [INFERRED]
  docs/superpowers/specs/2026-11-30-hangman-design.md → src/hooks/useSpeak.ts
- `Task 1: Game logic` --references--> `meaningOf()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/features/study/spec.ts

## Import Cycles
- None detected.

## Communities (73 total, 4 thin omitted)

### Community 0 - "ai.ts"
Cohesion: 0.22
Nodes (16): @anthropic-ai/sdk, enrichWordWithAi(), toPinyin(), AiError, aiSentenceInfo(), AiSpeakingFeedback, aiSpeakingFeedback(), AiWordInfo (+8 more)

### Community 1 - "App.tsx"
Cohesion: 0.08
Nodes (35): react-router, AddPage, App(), BackupPage, DialoguePage, DialoguesPage, GuidePage, HangmanPage (+27 more)

### Community 2 - "study/store.ts"
Cohesion: 0.10
Nodes (35): LadderLevel, coveredByKnown(), easiest(), isComprehensible(), known, unknownWords(), LadderResult, RANK (+27 more)

### Community 3 - "dependencies"
Cohesion: 0.11
Nodes (18): dependencies, @anthropic-ai/sdk@^1.3.0, dexie@^4.4.7, dexie-cloud-addon@^4.4.16, dexie-react-hooks@^4.4.0, hanzi-writer@^3.7.3, lucide-react@^1.64.0, pinyin-pro@^3.29.5 (+10 more)

### Community 4 - "speech.ts"
Cohesion: 0.08
Nodes (51): newCardsForMinutes(), canSpeak(), effectiveRate(), hasVoice(), isRoboticVoice(), listVoices(), loadVoices(), matchesLanguage() (+43 more)

### Community 5 - "ImagePicker.tsx"
Cohesion: 0.08
Nodes (38): emojilib@^4.0.3, emojilib, ImageRef, ImagePicker(), choose(), fromFile(), search(), InlineImageKey() (+30 more)

### Community 6 - "types.ts"
Cohesion: 0.12
Nodes (22): dexie, VocaDB, Deck, Dialogue, DialogueLine, ReviewLog, SentenceCard, SentenceKeyword (+14 more)

### Community 7 - "data-schema.ts"
Cohesion: 0.07
Nodes (35): pinyin-pro, { ctx, zhRaw }, proposals, raws, NORMALIZED_DIR, TatoebaData, Ctx, ExampleOverrides (+27 more)

### Community 8 - "SyncEngine"
Cohesion: 0.15
Nodes (8): onLocalChange(), SyncKind, lastTouched(), SyncEngine, agree(), putRow(), device(), KindAdapter

### Community 9 - "hangman.ts"
Cohesion: 0.16
Nodes (22): Task 1: Game logic, allRevealed(), comboMultiplier(), guessLetter(), guessWord(), Hint, HINT_COST, isHangmanWord() (+14 more)

### Community 10 - "SyncWelcome.tsx"
Cohesion: 0.17
Nodes (22): SyncPhase, EmailLoginForm(), PHASE_LABEL, SyncPanel(), Shell(), SyncNudge(), dismiss(), SyncWelcome() (+14 more)

### Community 11 - "dictionary.ts"
Cohesion: 0.14
Nodes (24): emptyDraft(), prefillWord(), findExistingWord(), run(), LookupResult, lookupWord(), LookupContext, LookupProvider() (+16 more)

### Community 12 - "data-schema.ts"
Cohesion: 0.09
Nodes (39): zod@^4.6.7, zod, AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, batchStates() (+31 more)

### Community 13 - "OnboardingPage.tsx"
Cohesion: 0.14
Nodes (25): LangMark(), ProgressBar(), deckTitle(), loadManifest(), knownBands(), pickPlacementQuestions(), PlacementWord, words (+17 more)

### Community 14 - "resume.ts"
Cohesion: 0.11
Nodes (18): food, put(), ACTIVE_SESSION_KEY, chain, dayOf(), enqueue(), newSessionId(), peekActiveSession() (+10 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "vitest"
Cohesion: 0.08
Nodes (43): vitest, getCharProgress(), LevelInfo, levelInfo(), RANKS, totalXp(), XP_CORRECT, XP_WRONG (+35 more)

### Community 17 - "backup.ts"
Cohesion: 0.16
Nodes (16): BACKUP_FORMAT, BACKUP_VERSION, BackupFile, blobToDataUrl(), dataUrlToBlob(), DATE_KEYS, exportBackup(), importBackup() (+8 more)

### Community 18 - "kinds.ts"
Cohesion: 0.11
Nodes (18): diff(), Card, cardAdapter(), table(), cardPersonal(), deckAdapter, DEVICE_ONLY_APP, imageAdapter (+10 more)

### Community 19 - "common.ts"
Cohesion: 0.18
Nodes (10): download(), main(), Source, SOURCES, ENRICHED_DIR, ensureDir(), parseArgs(), PUBLIC_DATA_DIR (+2 more)

### Community 20 - "normalize.ts"
Cohesion: 0.17
Nodes (27): log(), readLines(), buildCandidates(), buildCedict(), buildChinese(), buildCvdictCompact(), buildEnglish(), CsvRow (+19 more)

### Community 21 - "WordComposer"
Cohesion: 0.17
Nodes (18): clearComposerDraft(), ComposerDraft, loadComposerDraft(), saveComposerDraft(), ExampleOption, ImageChoice, loadTatoebaIndex(), WordDraft (+10 more)

### Community 22 - "devDependencies"
Cohesion: 0.13
Nodes (15): devDependencies, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, @types/node@^26.6.6, @types/react@^19.3.0, @types/react-dom@^19.3.0, @types/unbzip2-stream@^1.4.3, typescript@^7.0.2 (+7 more)

### Community 23 - "lib/examples.ts"
Cohesion: 0.11
Nodes (29): countHanzi(), isHan(), adjForms(), ADJS, containsEnglishWord(), englishMatchPatterns(), englishWordForms(), nounForms() (+21 more)

### Community 24 - "ladder.ts"
Cohesion: 0.08
Nodes (31): CardType, learn(), ExerciseResult, isShortTerm(), reviewCard(), scheduler(), schedulers, AnswerSignal (+23 more)

### Community 25 - "BackupPage.tsx"
Cohesion: 0.18
Nodes (17): ApiKeysPage, selectClass, backupWithGesture(), chooseBackupDir(), folderBackupSupported(), getBackupDir(), markBackupDone(), exportAnki() (+9 more)

### Community 26 - "compilerOptions"
Cohesion: 0.07
Nodes (28): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+20 more)

### Community 27 - "spec.ts"
Cohesion: 0.10
Nodes (31): WordTarget, chooseDistractors(), DistractorCandidate, shuffle(), buildSentenceSpec(), buildSpec(), buildWordSpec(), cap() (+23 more)

### Community 28 - "db"
Cohesion: 0.18
Nodes (20): db, defaultDeckTitle(), DeckSelect(), deckTitleOf(), ensureDefaultDeck(), readLast(), useDeckChoice(), target() (+12 more)

### Community 29 - "Task 2: Hangman page and route"
Cohesion: 0.16
Nodes (16): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Review Focus, Task 2: Hangman page and route, Task 4: Final check, Cách tiếp cận đã chọn, Mục đích, Thiết kế (+8 more)

### Community 30 - "engine.test.ts"
Cohesion: 0.14
Nodes (11): NEW_STUDY_STATE, SyncSeen, SyncDB, Dirty, SyncItem, opened, ADAPTERS, KIND_ORDER (+3 more)

### Community 31 - "cloud.ts"
Cohesion: 0.15
Nodes (15): errText(), initSync(), onUser(), listeners, logout(), restore(), setStatus(), start() (+7 more)

### Community 32 - "add/store.ts"
Cohesion: 0.14
Nodes (20): Register, SentenceSource, addInboxSentence(), approveSentence(), deleteSentence(), ensureDeck(), knownWordsIn(), refreshCount() (+12 more)

### Community 33 - "LearnPage.tsx"
Cohesion: 0.12
Nodes (19): Task 3: Entry points, LearnPage, DeckScope, deckScope(), isCompanionDeck(), Kbd(), Outcome, TopicBanner() (+11 more)

### Community 34 - "SpeechPractice.tsx"
Cohesion: 0.06
Nodes (52): DiffView(), applyHintCap(), bestOfAlternatives(), CharPinyin, chineseNumber(), EN_ONES, EN_TENS, englishNumberWords() (+44 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "vite.config.ts"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 37 - "Language"
Cohesion: 0.26
Nodes (9): Highlighted(), gatherExamples(), push(), norm(), SentenceIndex, escapeRegExp(), findKeywordSpan(), Span (+1 more)

### Community 38 - "FreeSpeakingPage.tsx"
Cohesion: 0.19
Nodes (11): MatchGamePage, meaningOf(), sameLangMeaning(), isStudyable(), defaultLanguage(), useDefaultLanguage(), firstMeaning(), bestTimes() (+3 more)

### Community 39 - "VocaMaster"
Cohesion: 0.14
Nodes (13): 10. Cấu trúc thư mục, 11. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Đồng bộ giữa các thiết bị (không bắt buộc), 6. Bắt câu (+5 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "cx"
Cohesion: 0.18
Nodes (21): FreeSpeakingPage, ProgressCard(), DayStamp(), RankSeal(), StreakFlame(), XpBar(), Badge(), cx() (+13 more)

### Community 42 - "importer.ts"
Cohesion: 0.10
Nodes (32): fake-indexeddb, buildSituationCards(), buildWordCard(), companionContent(), LinkableWord, linkKeywords(), SENTENCE_PERSONAL_FIELDS, situationDeckId() (+24 more)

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
Cohesion: 0.18
Nodes (15): COLORS, Confetti(), newWordState(), isLeech(), CatLadder(), escapeRe(), HangmanPage(), nextWord() (+7 more)

### Community 47 - "time.ts"
Cohesion: 0.14
Nodes (19): cardCosts(), counted(), countedMs(), DailyGoal, estimateSessionMinutes(), EXTRA_ROUND_SEC, forgetRate(), Log (+11 more)

### Community 48 - "themes.ts"
Cohesion: 0.18
Nodes (14): TopicScope, parseTopicScope(), THEME_OVERRIDES, ThemeStats, isThemeId(), LABEL_THEME, byId, data (+6 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "autoBackup.ts"
Cohesion: 0.19
Nodes (11): BACKUP_DIR_KEY, backupFileName(), BackupFrequency, DirHandle, filesToPrune(), forgetBackupDir(), INTERVAL, isBackupDue() (+3 more)

### Community 51 - "pinyin.ts"
Cohesion: 0.20
Nodes (17): erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin(), syllablesInSentence(), check(), applyTone() (+9 more)

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - "ui.tsx"
Cohesion: 0.15
Nodes (12): HandsFreePage, FlipCard(), StickyActions(), useIsMobile(), Variant, VARIANTS, ICON, TONE (+4 more)

### Community 54 - "Button"
Cohesion: 0.18
Nodes (24): lucide-react, react, ToastMessage, useToast(), Button(), Card(), CaptureGuide(), BulkWords() (+16 more)

### Community 55 - "Exercises.tsx"
Cohesion: 0.06
Nodes (68): hanzi-writer, CharReading, ChineseChars(), ChineseText(), HanVietLine(), loadPinyin(), PinyinFn, RadicalChips() (+60 more)

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 57 - "TopicDetailPage.tsx"
Cohesion: 0.14
Nodes (26): ts-fsrs@^6.0.0, ts-fsrs, isNewWord(), foundationFits(), topicSessionHref(), enabledWords(), foundationWords(), statsFor() (+18 more)

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 59 - "DataDecksPage.tsx"
Cohesion: 0.20
Nodes (16): DataDecksPage, Manifest, setDeckEnabled(), wordDeckId(), deleteDeck(), renameDeck(), coverOf(), DataDecksPage() (+8 more)

### Community 63 - "Layout.tsx"
Cohesion: 0.21
Nodes (12): Brand(), Layout(), NAV, SideLink(), AutoBackupBanner(), AutoBackupState, BackupNudge(), snoozed() (+4 more)

### Community 64 - "SessionPage.tsx"
Cohesion: 0.09
Nodes (41): HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice(), CharProgress, CharState, hanChars() (+33 more)

### Community 65 - "WordEditor.tsx"
Cohesion: 0.18
Nodes (12): dexie-react-hooks, inputClass, SentenceEditor(), field(), save(), deleteSentenceCard(), deleteWord(), resetProgress() (+4 more)

### Community 66 - "queue.ts"
Cohesion: 0.57
Nodes (4): buildQueue(), mixByRatio(), reinsertOffset(), spread()

### Community 67 - "useStudyReminder.ts"
Cohesion: 0.29
Nodes (14): buildIcs(), isReminderDue(), localDayKey(), pad(), parseTime(), ReminderSettings(), toggle(), checkNow() (+6 more)

### Community 68 - "Importers.tsx"
Cohesion: 0.20
Nodes (8): importWordsCsv(), Candidate, OCR_LANGS, load(), DetectedLanguage, detectLanguage(), parseSubtitles(), SubtitleCue

### Community 69 - "settings.ts"
Cohesion: 0.20
Nodes (8): TopicChoice, KeyName, LABEL, AppSettings, DEFAULT_SETTINGS, emit(), listeners, optimistic

### Community 70 - "plan.ts"
Cohesion: 0.39
Nodes (5): ManifestDeck, levelLadder(), ORDER, starterPlan(), decks

### Community 74 - "package.json"
Cohesion: 0.14
Nodes (13): allowScripts, esbuild@0.28.2, tesseract.js, csv-parse@^7.0.3, tsx@^4.23.15, unbzip2-stream@^1.4.3, name, private (+5 more)

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Language` connect `dictionary.ts` to `ai.ts`, `App.tsx`, `study/store.ts`, `speech.ts`, `ImagePicker.tsx`, `types.ts`, `data-schema.ts`, `data-schema.ts`, `OnboardingPage.tsx`, `backup.ts`, `WordComposer`, `lib/examples.ts`, `spec.ts`, `db`, `engine.test.ts`, `add/store.ts`, `SpeechPractice.tsx`, `Language`, `FreeSpeakingPage.tsx`, `cx`, `importer.ts`, `themes.ts`, `ui.tsx`, `Button`, `Exercises.tsx`, `TopicDetailPage.tsx`, `DataDecksPage.tsx`, `SessionPage.tsx`, `Importers.tsx`, `settings.ts`, `plan.ts`?**
  _High betweenness centrality (0.093) - this node is a cross-community bridge._
- **Should `App.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08013937282229965 - nodes in this community are weakly interconnected._
- **Why does `cx()` connect `cx` to `App.tsx`, `speech.ts`, `ImagePicker.tsx`, `SyncWelcome.tsx`, `OnboardingPage.tsx`, `vitest`, `WordComposer`, `ladder.ts`, `BackupPage.tsx`, `db`, `add/store.ts`, `LearnPage.tsx`, `SpeechPractice.tsx`, `FreeSpeakingPage.tsx`, `HangmanPage.tsx`, `ui.tsx`, `Button`, `Exercises.tsx`, `TopicDetailPage.tsx`, `DataDecksPage.tsx`, `Layout.tsx`, `SessionPage.tsx`, `WordEditor.tsx`, `useStudyReminder.ts`, `Importers.tsx`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `study/store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Button` to `App.tsx`, `dependencies`, `speech.ts`, `ImagePicker.tsx`, `SyncWelcome.tsx`, `dictionary.ts`, `OnboardingPage.tsx`, `vitest`, `WordComposer`, `BackupPage.tsx`, `db`, `cloud.ts`, `add/store.ts`, `LearnPage.tsx`, `SpeechPractice.tsx`, `FreeSpeakingPage.tsx`, `cx`, `ActiveClock`, `HangmanPage.tsx`, `ui.tsx`, `Exercises.tsx`, `TopicDetailPage.tsx`, `DataDecksPage.tsx`, `Layout.tsx`, `SessionPage.tsx`, `WordEditor.tsx`, `useStudyReminder.ts`, `Importers.tsx`, `settings.ts`, `package.json`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Should `speech.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07562008469449485 - nodes in this community are weakly interconnected._
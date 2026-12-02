# Graph Report - vol_app  (2026-12-02)

## Corpus Check
- 697 files · ~4,837,541 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 15 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 1671 nodes · 5766 edges · 71 communities (66 shown, 5 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 62 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6d198ed0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- cloud.ts
- dictionary.ts
- study/store.ts
- dependencies
- SettingsPage.tsx
- ImagePicker.tsx
- importer.ts
- cx
- InboxPanel.tsx
- Card
- validate.ts
- manage/store.ts
- HandsFreePage.tsx
- StatsPage.tsx
- SyncWelcome.tsx
- tools
- time.ts
- BackupPage.tsx
- OnboardingPage.tsx
- pinyin.ts
- normalize.ts
- images.ts
- package.json
- lib/examples.ts
- score.ts
- useSettings
- compilerOptions
- spec.ts
- english.ts
- vite.config.ts
- autoBackup.ts
- react
- SessionPage.tsx
- LibraryPage.tsx
- resilience.test.ts
- compilerOptions
- useSpeechCapture.ts
- .reconcileChunk
- WordComposer.tsx
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- LearnPage.tsx
- App.tsx
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- Importers.tsx
- engine.ts
- Button
- extras
- main.tsx
- DataDecksPage.tsx
- reminder-sw.js
- types.ts
- InboxPanel.tsx
- WordComposer.tsx
- Rà soát câu ví dụ (cập nhật 2026-11-15)
- settings.ts
- vercel.json
- tsconfig.json
- CLAUDE.md
- dev-entrypoint.sh
- useStudyReminder.ts
- ladder.ts
- TopicDetailPage.tsx
- lucide-react
- tsconfig.test.json
- legacyRoutes.ts
- SpeechNotice.tsx
- allowScripts
- queue.ts

## God Nodes (most connected - your core abstractions)
1. `cx()` - 149 edges
2. `Button()` - 98 edges
3. `Card()` - 78 edges
4. `useSettings()` - 71 edges
5. `Language` - 65 edges
6. `SessionPage()` - 60 edges
7. `react` - 59 edges
8. `vitest` - 55 edges
9. `db` - 51 edges
10. `lucide-react` - 49 edges

## Surprising Connections (you probably didn't know these)
- `Task 2: Hangman page and route` --references--> `MatchGamePage()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/pages/MatchGamePage.tsx
- `Task 1: Game logic` --references--> `WordCard`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/db/types.ts
- `Cách tiếp cận đã chọn` --references--> `practiceHref()`  [INFERRED]
  docs/superpowers/specs/2026-11-30-hangman-design.md → src/features/study/items.ts
- `Task 2: Hangman page and route` --references--> `posLabel()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/lib/pos.ts
- `Task 2: Hangman page and route` --references--> `isLeech()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/lib/status.ts

## Import Cycles
- 2-file cycle: `src/components/Mascot.tsx -> src/components/ui.tsx -> src/components/Mascot.tsx`

## Communities (71 total, 5 thin omitted)

### Community 0 - "cloud.ts"
Cohesion: 0.17
Nodes (14): errText(), initSync(), listeners, logout(), restore(), setStatus(), start(), status (+6 more)

### Community 1 - "dictionary.ts"
Cohesion: 0.17
Nodes (16): linkKeywords(), findExistingWord(), lookupWord(), clean(), shortViMeaning(), SKIP, cache, DECK_FILES (+8 more)

### Community 2 - "study/store.ts"
Cohesion: 0.11
Nodes (34): learn(), coveredByKnown(), easiest(), isComprehensible(), known, unknownWords(), RANK, starterRank() (+26 more)

### Community 3 - "dependencies"
Cohesion: 0.10
Nodes (21): dependencies, dexie@^4.4.7, dexie-cloud-addon@^4.4.16, dexie-react-hooks@^4.4.0, emojilib@^4.0.3, hanzi-writer@^3.7.3, lucide-react@^1.64.0, pinyin-pro@^3.29.5 (+13 more)

### Community 4 - "SettingsPage.tsx"
Cohesion: 0.12
Nodes (36): newCardsForMinutes(), canSpeak(), effectiveRate(), isRoboticVoice(), listVoices(), loadVoices(), matchesLanguage(), norm() (+28 more)

### Community 5 - "ImagePicker.tsx"
Cohesion: 0.09
Nodes (36): ImageRef, ImagePicker(), InlineImageKey(), submit(), KEY_HELP, PendingImage, deleteWord(), resetProgress() (+28 more)

### Community 6 - "importer.ts"
Cohesion: 0.10
Nodes (30): buildSituationCards(), buildWordCard(), companionContent(), LinkableWord, SENTENCE_PERSONAL_FIELDS, situationDeckId(), SituationFile, SituationFileSchema (+22 more)

### Community 7 - "cx"
Cohesion: 0.06
Nodes (44): AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, batchStates(), collectBatches(), confirm() (+36 more)

### Community 8 - "InboxPanel.tsx"
Cohesion: 0.23
Nodes (14): @anthropic-ai/sdk@^1.3.0, @anthropic-ai/sdk, AiError, AiSentenceInfo, aiSentenceInfo(), AiSpeakingFeedback, aiSpeakingFeedback(), checkClaudeKey() (+6 more)

### Community 9 - "Card"
Cohesion: 0.17
Nodes (24): DiffView(), zhFont(), Card(), RecentWords(), KeywordPreviews(), applyHintCap(), ratingFromSpeech(), speechHint() (+16 more)

### Community 10 - "validate.ts"
Cohesion: 0.09
Nodes (37): { ctx, zhRaw }, proposals, raws, cachedIds(), download(), main(), Source, SOURCES (+29 more)

### Community 11 - "manage/store.ts"
Cohesion: 0.45
Nodes (9): defaultDeckTitle(), defaultDeckId(), kindOf(), MoveBar(), move(), Table, useDecks(), createDeck() (+1 more)

### Community 12 - "HandsFreePage.tsx"
Cohesion: 0.13
Nodes (21): HandsFreePage, MatchGamePage, FlipCard(), defaultLanguage(), useDefaultLanguage(), hasVoice(), sleep(), stopSpeaking() (+13 more)

### Community 13 - "StatsPage.tsx"
Cohesion: 0.07
Nodes (59): ProgressCard(), Mascot(), MascotName, urls, DayStamp(), RankSeal(), StreakFlame(), XpBar() (+51 more)

### Community 14 - "SyncWelcome.tsx"
Cohesion: 0.17
Nodes (22): alertText(), EmailLoginForm(), SyncInteractionDialog(), TITLES, PHASE_LABEL, SyncPanel(), Shell(), SyncNudge() (+14 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "time.ts"
Cohesion: 0.16
Nodes (19): DailyCounts, cardCosts(), counted(), DailyGoal, estimateSessionMinutes(), EXTRA_ROUND_SEC, forgetRate(), Log (+11 more)

### Community 17 - "BackupPage.tsx"
Cohesion: 0.14
Nodes (23): chooseBackupDir(), forgetBackupDir(), BACKUP_FORMAT, BACKUP_VERSION, BackupFile, blobToDataUrl(), dataUrlToBlob(), DATE_KEYS (+15 more)

### Community 18 - "OnboardingPage.tsx"
Cohesion: 0.10
Nodes (17): diff(), ADAPTERS, Card, cardPersonal(), deckAdapter, DEVICE_ONLY_APP, imageAdapter, isEmpty() (+9 more)

### Community 19 - "pinyin.ts"
Cohesion: 0.42
Nodes (8): erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin(), syllablesInSentence(), buildCandidates(), normalizePinyin()

### Community 20 - "normalize.ts"
Cohesion: 0.20
Nodes (25): log(), readLines(), buildCedict(), buildChinese(), buildCvdictCompact(), buildEnglish(), CsvRow, cvKey() (+17 more)

### Community 21 - "images.ts"
Cohesion: 0.08
Nodes (51): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Review Focus, Task 1: Game logic, Task 2: Hangman page and route, Task 4: Final check, Cách tiếp cận đã chọn, Mục đích (+43 more)

### Community 22 - "package.json"
Cohesion: 0.10
Nodes (25): devDependencies, csv-parse@^7.0.3, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, tsx@^4.23.15, @types/node@^26.6.6, @types/react@^19.3.0, @types/react-dom@^19.3.0 (+17 more)

### Community 23 - "lib/examples.ts"
Cohesion: 0.14
Nodes (28): check(), applyTone(), containsChineseWord(), countHanzi(), isHan(), MARK_TO_TONE, numericToMarks(), segmentChinese() (+20 more)

### Community 24 - "score.ts"
Cohesion: 0.17
Nodes (23): bestOfAlternatives(), CharPinyin, chineseNumber(), EN_ONES, EN_TENS, englishNumberWords(), NO_APOSTROPHE, normalizeSpokenChinese() (+15 more)

### Community 25 - "useSettings"
Cohesion: 0.12
Nodes (42): pinyin-pro, CharReading, ChineseChars(), ChineseText(), HanVietLine(), loadPinyin(), PinyinFn, RadicalChips() (+34 more)

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "spec.ts"
Cohesion: 0.06
Nodes (58): OnboardingPage, deckTitle(), Manifest, ManifestDeck, levelLadder(), ORDER, starterPlan(), decks (+50 more)

### Community 28 - "english.ts"
Cohesion: 0.27
Nodes (11): adjForms(), ADJS, englishWordForms(), MODALS, nounForms(), PLURALS, sForm(), shouldDouble() (+3 more)

### Community 29 - "vite.config.ts"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 30 - "autoBackup.ts"
Cohesion: 0.19
Nodes (15): BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), DirHandle, filesToPrune(), folderBackupSupported(), getBackupDir() (+7 more)

### Community 31 - "react"
Cohesion: 0.26
Nodes (12): react, Brand(), Layout(), NAV, SideLink(), AutoBackupBanner(), AutoBackupState, BackupNudge() (+4 more)

### Community 32 - "SessionPage.tsx"
Cohesion: 0.08
Nodes (48): CharProgress, CharState, getCharProgress(), hanChars(), HandwritingMode, handwritingOn(), mark(), markTraced() (+40 more)

### Community 33 - "LibraryPage.tsx"
Cohesion: 0.16
Nodes (26): cx(), inputClass, DeckFilter(), SelectMark(), SelectToggle(), SentenceEditor(), deleteSentenceCard(), updateSentence() (+18 more)

### Community 34 - "resilience.test.ts"
Cohesion: 0.20
Nodes (4): food, put(), FOUNDATION_IDS, SET

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "useSpeechCapture.ts"
Cohesion: 0.13
Nodes (11): createSilenceDetector(), SilenceEvent, SilenceOptions, run(), captureErrorMessage(), CaptureMode, CaptureStatus, RecognitionAlternative (+3 more)

### Community 38 - "WordComposer.tsx"
Cohesion: 0.17
Nodes (20): fake-indexeddb, db, relinkSentences(), Register, SentenceSource, enrichWordWithAi(), addInboxSentence(), approveSentence() (+12 more)

### Community 39 - "VocaMaster"
Cohesion: 0.14
Nodes (13): 10. Cấu trúc thư mục, 11. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Đồng bộ giữa các thiết bị (không bắt buộc), 6. Bắt câu (+5 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "LearnPage.tsx"
Cohesion: 0.18
Nodes (16): Task 3: Entry points, DeckScope, deckScope(), isCompanionDeck(), Kbd(), Outcome, TopicBanner(), enabledDeckIds() (+8 more)

### Community 42 - "App.tsx"
Cohesion: 0.07
Nodes (44): dexie-react-hooks, react-router, ApiKeysPage, App(), BackupPage, DialoguePage, DialoguesPage, FreeSpeakingPage (+36 more)

### Community 43 - "ActiveClock"
Cohesion: 0.26
Nodes (4): ActiveClock, ACTIVITY, IDLE_GAP_MS, clockAt()

### Community 44 - "Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)"
Cohesion: 0.18
Nodes (10): EN A2 (20/1411), EN B1 (20/2445), EN B2 (20/2778), EN C1 (20/1064), Mẫu kiểm tra thủ công (20 mục/cấp, seed 42), ZH HSK1 (20/508), ZH HSK2 (20/752), ZH HSK3 (20/955) (+2 more)

### Community 45 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, data:enrich, data:fetch, data:normalize, data:validate, dev, preview (+3 more)

### Community 46 - "Importers.tsx"
Cohesion: 0.24
Nodes (6): Candidate, OCR_LANGS, DetectedLanguage, detectLanguage(), parseSubtitles(), SubtitleCue

### Community 47 - "engine.ts"
Cohesion: 0.30
Nodes (3): SyncKind, SyncEngine, device()

### Community 48 - "Button"
Cohesion: 0.33
Nodes (10): hanzi-writer, Button(), charDataLoader(), HandwritingPractice(), loadWriter(), strokeColors(), StrokeOrder(), WriterCtor (+2 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 51 - "DataDecksPage.tsx"
Cohesion: 0.18
Nodes (15): DataDecksPage, LangMark(), setDeckEnabled(), deleteDeck(), renameDeck(), CardHeader(), StarButton(), coverOf() (+7 more)

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - "types.ts"
Cohesion: 0.11
Nodes (28): dexie, NEW_STUDY_STATE, VocaDB, Deck, Dialogue, DialogueLine, SentenceCard, Setting (+20 more)

### Community 54 - "InboxPanel.tsx"
Cohesion: 0.14
Nodes (33): DeckSelect(), deckTitleOf(), ensureDefaultDeck(), readLast(), useDeckChoice(), aiPatch(), AiWordInfo, emptyDraft() (+25 more)

### Community 55 - "WordComposer.tsx"
Cohesion: 0.11
Nodes (25): vitest, Highlighted(), clearComposerDraft(), ComposerDraft, loadComposerDraft(), saveComposerDraft(), ExampleOption, gatherExamples() (+17 more)

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 57 - "settings.ts"
Cohesion: 0.33
Nodes (6): TopicChoice, AppSettings, DEFAULT_SETTINGS, emit(), listeners, optimistic

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 63 - "useStudyReminder.ts"
Cohesion: 0.27
Nodes (15): buildIcs(), isReminderDue(), localDayKey(), pad(), parseTime(), ReminderSettings(), toggle(), checkNow() (+7 more)

### Community 64 - "ladder.ts"
Cohesion: 0.09
Nodes (27): ts-fsrs, CardType, LadderLevel, ExerciseResult, reviewCard(), scheduler(), schedulers, AnswerSignal (+19 more)

### Community 66 - "TopicDetailPage.tsx"
Cohesion: 0.10
Nodes (39): isNewWord(), isStudyable(), foundationFits(), parseTopicScope(), topicDetailHref(), topicSessionHref(), THEME_OVERRIDES, enabledWords() (+31 more)

### Community 67 - "lucide-react"
Cohesion: 0.20
Nodes (19): lucide-react, AddPage, ToastMessage, useToast(), addCaptured(), CaptureGuide(), CandidateList(), inboxCount() (+11 more)

### Community 68 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 69 - "legacyRoutes.ts"
Cohesion: 0.33
Nodes (5): HASHES, KEYS, legacyUrl(), PATHS, VALUES

### Community 70 - "SpeechNotice.tsx"
Cohesion: 0.60
Nodes (5): HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice()

### Community 74 - "allowScripts"
Cohesion: 0.67
Nodes (3): allowScripts, esbuild@0.28.2, tesseract.js

### Community 75 - "queue.ts"
Cohesion: 0.73
Nodes (4): buildQueue(), mixByRatio(), reinsertOffset(), spread()

## Knowledge Gaps
- **1 isolated node(s):** `./tsconfig.app.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 429 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Language` connect `types.ts` to `dictionary.ts`, `study/store.ts`, `SettingsPage.tsx`, `ImagePicker.tsx`, `importer.ts`, `cx`, `InboxPanel.tsx`, `Card`, `validate.ts`, `manage/store.ts`, `HandsFreePage.tsx`, `BackupPage.tsx`, `lib/examples.ts`, `score.ts`, `useSettings`, `spec.ts`, `SessionPage.tsx`, `useSpeechCapture.ts`, `WordComposer.tsx`, `Importers.tsx`, `DataDecksPage.tsx`, `InboxPanel.tsx`, `WordComposer.tsx`, `settings.ts`, `TopicDetailPage.tsx`, `lucide-react`, `SpeechNotice.tsx`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `study/store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11336032388663968 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `WordComposer.tsx` to `dictionary.ts`, `study/store.ts`, `SettingsPage.tsx`, `ImagePicker.tsx`, `importer.ts`, `HandsFreePage.tsx`, `StatsPage.tsx`, `time.ts`, `BackupPage.tsx`, `pinyin.ts`, `images.ts`, `package.json`, `lib/examples.ts`, `score.ts`, `spec.ts`, `autoBackup.ts`, `SessionPage.tsx`, `LibraryPage.tsx`, `resilience.test.ts`, `useSpeechCapture.ts`, `WordComposer.tsx`, `LearnPage.tsx`, `ActiveClock`, `Importers.tsx`, `types.ts`, `InboxPanel.tsx`, `useStudyReminder.ts`, `ladder.ts`, `TopicDetailPage.tsx`, `lucide-react`, `legacyRoutes.ts`, `queue.ts`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Why does `cx()` connect `LibraryPage.tsx` to `SettingsPage.tsx`, `ImagePicker.tsx`, `Card`, `manage/store.ts`, `HandsFreePage.tsx`, `StatsPage.tsx`, `SyncWelcome.tsx`, `BackupPage.tsx`, `images.ts`, `useSettings`, `spec.ts`, `react`, `SessionPage.tsx`, `LearnPage.tsx`, `App.tsx`, `Importers.tsx`, `Button`, `DataDecksPage.tsx`, `InboxPanel.tsx`, `WordComposer.tsx`, `useStudyReminder.ts`, `ladder.ts`, `TopicDetailPage.tsx`, `lucide-react`, `SpeechNotice.tsx`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Should `SettingsPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11923076923076924 - nodes in this community are weakly interconnected._
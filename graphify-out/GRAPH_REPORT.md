# Graph Report - vocamaster  (2026-12-15)

## Corpus Check
- 722 files · ~4,863,805 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 1959 nodes · 6727 edges · 84 communities (80 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 71 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c5123718`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- cx
- ai.ts
- comprehensible.ts
- dependencies
- useSettings
- SettingsPage.tsx
- scripts/enrich.ts
- db
- JourneyPage.tsx
- react
- study/store.test.ts
- ui.tsx
- lessons-data.test.ts
- StatsPage.tsx
- common.ts
- tools
- vitest
- settings.ts
- kinds.ts
- pinyin.ts
- normalize.ts
- TopicDetailPage.tsx
- devDependencies
- lib/examples.ts
- cx
- SessionPage
- compilerOptions
- spec.ts
- BulkMove.tsx
- data-schema.ts
- Importers.tsx
- InboxPanel.tsx
- SessionPage.tsx
- InboxPanel.tsx
- english.ts
- compilerOptions
- Importers.tsx
- HanziWriterViews.tsx
- HandsFreePage.tsx
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- practiceHref
- cx
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- vitest
- LibraryPage.tsx
- WordCard
- extras
- chinese.ts
- Language
- reminder-sw.js
- .reconcileChunk
- LearnPage.tsx
- WordCard
- Rà soát câu ví dụ (cập nhật 2026-11-15)
- lessons-data.test.ts
- vercel.json
- SyncEngine
- tsconfig.json
- CLAUDE.md
- dev-entrypoint.sh
- SpeechNotice.tsx
- saveSettings
- db.ts
- vitest
- engine.ts
- tsconfig.test.json
- Card
- WordCard
- legacyRoutes.ts
- Review Focus
- foundation.ts
- package.json
- cloud.ts
- vite.config.ts
- backup.ts
- 2026-12-06-hanzi-writing-design.md
- Layout.tsx
- db/types.ts
- engine.test.ts
- findKeywordSpan
- status.ts

## God Nodes (most connected - your core abstractions)
1. `cx()` - 167 edges
2. `Button()` - 110 edges
3. `Card()` - 84 edges
4. `useSettings()` - 77 edges
5. `Language` - 73 edges
6. `vitest` - 63 edges
7. `react` - 62 edges
8. `SessionPage()` - 58 edges
9. `db` - 53 edges
10. `lucide-react` - 52 edges

## Surprising Connections (you probably didn't know these)
- `Task 2: `WritingPage` + route + link` --references--> `WritingPage()`  [INFERRED]
  docs/superpowers/plans/2026-12-06-hanzi-writing.md → src/pages/WritingPage.tsx
- `Task 1: `pickWritingRound`` --references--> `pickWritingRound()`  [INFERRED]
  docs/superpowers/plans/2026-12-06-hanzi-writing.md → src/features/games/writing.ts
- `Task 3: Entry points` --references--> `ModeGroup()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/pages/LearnPage.tsx
- `Task 1: Game logic` --references--> `WordCard`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/db/types.ts
- `Review Focus` --references--> `useKeys()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/hooks/useKeys.ts

## Import Cycles
- 2-file cycle: `src/components/Mascot.tsx -> src/components/ui.tsx -> src/components/Mascot.tsx`

## Communities (84 total, 4 thin omitted)

### Community 0 - "cx"
Cohesion: 0.17
Nodes (22): pinyin-pro, DiffView(), zhFont(), ratingFromSpeech(), SpeechScore, loadCharPinyin(), micExplained(), MicIntro() (+14 more)

### Community 1 - "ai.ts"
Cohesion: 0.05
Nodes (57): @anthropic-ai/sdk, ApiKeysPage, FreeSpeakingPage, InlineImageKey(), submit(), createSilenceDetector(), SilenceEvent, SilenceOptions (+49 more)

### Community 2 - "comprehensible.ts"
Cohesion: 0.25
Nodes (11): companionContent(), refreshCompanions(), coveredByKnown(), easiest(), isComprehensible(), known, unknownWords(), ensureCompanionSentence() (+3 more)

### Community 3 - "dependencies"
Cohesion: 0.10
Nodes (20): dependencies, @anthropic-ai/sdk@^1.3.0, dexie@^4.4.7, dexie-cloud-addon@^4.4.16, dexie-react-hooks@^4.4.0, emojilib@^4.0.3, hanzi-writer@^3.7.3, lucide-react@^1.64.0 (+12 more)

### Community 4 - "useSettings"
Cohesion: 0.15
Nodes (32): dexie-react-hooks, CharReading, ChineseChars(), ChineseText(), HanVietLine(), loadPinyin(), PinyinFn, RadicalChips() (+24 more)

### Community 5 - "SettingsPage.tsx"
Cohesion: 0.17
Nodes (21): SettingsPage, listVoices(), applyTheme(), getTheme(), media(), Theme, watchSystemTheme(), Fold() (+13 more)

### Community 6 - "scripts/enrich.ts"
Cohesion: 0.11
Nodes (25): AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, collectBatches(), confirm(), EnBatch (+17 more)

### Community 7 - "db"
Cohesion: 0.21
Nodes (17): db, SentenceEditor(), deleteDeck(), deleteSentenceCard(), deleteWord(), moveCardsToDeck(), moveToDeck(), resetProgress() (+9 more)

### Community 8 - "JourneyPage.tsx"
Cohesion: 0.07
Nodes (66): FlipCard(), bossHp(), bossStars(), catReply(), chainQuestion(), chainStart(), choiceCount(), continuations() (+58 more)

### Community 9 - "react"
Cohesion: 0.13
Nodes (24): react, loadCloud(), SYNC_URL, alertText(), EmailLoginForm(), SyncInteractionDialog(), TITLES, PHASE_LABEL (+16 more)

### Community 10 - "study/store.test.ts"
Cohesion: 0.15
Nodes (14): ts-fsrs, learn(), isShortTerm(), reviewCard(), scheduler(), schedulers, applyLadder(), promote() (+6 more)

### Community 11 - "ui.tsx"
Cohesion: 0.06
Nodes (66): MascotName, urls, inputClass, StickyActions(), useIsMobile(), Variant, VARIANTS, dayNumber() (+58 more)

### Community 12 - "lessons-data.test.ts"
Cohesion: 0.07
Nodes (52): blankReading(), canonicalEnglish(), englishParts(), gradeChinese(), GradedToken, gradeEnglish(), gradeLine(), hanziWithReadings() (+44 more)

### Community 13 - "StatsPage.tsx"
Cohesion: 0.17
Nodes (27): ProgressBar(), ReviewLog, getCharProgress(), addDays(), dayKey(), forecast(), HeatCell, heatmap() (+19 more)

### Community 14 - "common.ts"
Cohesion: 0.09
Nodes (37): { ctx, zhRaw }, proposals, raws, batchStates(), cachedIds(), download(), main(), Source (+29 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "vitest"
Cohesion: 0.16
Nodes (20): studyClock(), counted(), countedMs(), DailyGoal, estimateSessionMinutes(), EXTRA_ROUND_SEC, forgetRate(), Log (+12 more)

### Community 17 - "settings.ts"
Cohesion: 0.15
Nodes (23): ToastMessage, useToast(), BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), chooseBackupDir(), DirHandle (+15 more)

### Community 18 - "kinds.ts"
Cohesion: 0.12
Nodes (12): Card, cardPersonal(), deckAdapter, DEVICE_ONLY_APP, imageAdapter, isEmpty(), isFullCard(), OPTIONAL_FIELDS (+4 more)

### Community 19 - "pinyin.ts"
Cohesion: 0.42
Nodes (8): erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin(), syllablesInSentence(), buildCandidates(), normalizePinyin()

### Community 20 - "normalize.ts"
Cohesion: 0.18
Nodes (27): log(), readLines(), buildCedict(), buildChinese(), buildCvdictCompact(), buildEnglish(), CsvRow, cvKey() (+19 more)

### Community 21 - "TopicDetailPage.tsx"
Cohesion: 0.10
Nodes (33): linkKeywords(), relinkSentences(), enrichWordWithAi(), aiPatch(), AiWordInfo, emptyDraft(), prefillWord(), resolveEnglishBase() (+25 more)

### Community 22 - "devDependencies"
Cohesion: 0.10
Nodes (25): devDependencies, csv-parse@^7.0.3, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, tsx@^4.23.15, @types/node@^26.6.6, @types/react@^19.3.0, @types/react-dom@^19.3.0 (+17 more)

### Community 23 - "lib/examples.ts"
Cohesion: 0.15
Nodes (22): check(), gatherExamples(), norm(), now, countHanzi(), containsEnglishWord(), englishMatchPatterns(), tokenizeEnglish() (+14 more)

### Community 24 - "cx"
Cohesion: 0.13
Nodes (34): Props, BaseProps, isNewWord(), TopicScope, foundationFits(), parseTopicScope(), topicSessionHref(), enabledWords() (+26 more)

### Community 25 - "SessionPage"
Cohesion: 0.13
Nodes (21): CharProgress, CharState, hanChars(), HandwritingMode, handwritingOn(), mark(), markTraced(), markWritten() (+13 more)

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "spec.ts"
Cohesion: 0.11
Nodes (32): SentenceCard, WordTarget, buildSentenceSpec(), buildSpec(), buildWordSpec(), cap(), capabilities(), choice() (+24 more)

### Community 28 - "BulkMove.tsx"
Cohesion: 0.24
Nodes (17): defaultDeckTitle(), Deck, DeckSelect(), deckTitleOf(), ensureDefaultDeck(), readLast(), useDeckChoice(), userSentenceDeck() (+9 more)

### Community 29 - "data-schema.ts"
Cohesion: 0.07
Nodes (25): zod@^4.6.7, zod, THEME_OVERRIDES, LABEL_THEME, byId, data, FILES, appLevel() (+17 more)

### Community 30 - "Importers.tsx"
Cohesion: 0.11
Nodes (35): Task 1: Game logic, COLORS, Confetti(), allRevealed(), comboMultiplier(), guessLetter(), guessWord(), Hint (+27 more)

### Community 31 - "InboxPanel.tsx"
Cohesion: 0.17
Nodes (19): Badge(), approveSentence(), deleteSentence(), findExistingWordOrLemma(), knownWordsIn(), Field(), SuggestBadge(), InboxSentence() (+11 more)

### Community 32 - "SessionPage.tsx"
Cohesion: 0.11
Nodes (28): CardType, ExerciseResult, AnswerSignal, availableExercises(), CardCapabilities, EXERCISE_LABEL, ExerciseKind, FAST_MS (+20 more)

### Community 33 - "InboxPanel.tsx"
Cohesion: 0.13
Nodes (24): StoredImage(), ImageRef, ImagePicker(), KEY_HELP, PendingImage, EmojiData, loadEmojiData(), STOP (+16 more)

### Community 34 - "english.ts"
Cohesion: 0.27
Nodes (11): adjForms(), ADJS, englishWordForms(), MODALS, nounForms(), PLURALS, sForm(), shouldDouble() (+3 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "Importers.tsx"
Cohesion: 0.20
Nodes (8): selectClass, importWordsCsv(), Candidate, OCR_LANGS, DetectedLanguage, detectLanguage(), parseSubtitles(), SubtitleCue

### Community 37 - "HanziWriterViews.tsx"
Cohesion: 0.26
Nodes (13): hanzi-writer, Button(), charDataLoader(), HandwritingPractice(), loadWriter(), strokeColors(), StrokeOrder(), WriterCtor (+5 more)

### Community 38 - "HandsFreePage.tsx"
Cohesion: 0.12
Nodes (36): HandsFreePage, altVoice(), canSpeak(), effectiveRate(), hasVoice(), isRoboticVoice(), loadVoices(), matchesLanguage() (+28 more)

### Community 39 - "VocaMaster"
Cohesion: 0.14
Nodes (13): 10. Cấu trúc thư mục, 11. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Đồng bộ giữa các thiết bị (không bắt buộc), 6. Bắt câu (+5 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "practiceHref"
Cohesion: 0.14
Nodes (12): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Review Focus, Task 3: Entry points, Task 4: Final check, Cách tiếp cận đã chọn, Mục đích, Thiết kế: game Hangman tiếng Anh ("Mèo leo thang") (+4 more)

### Community 42 - "cx"
Cohesion: 0.23
Nodes (21): ProgressCard(), Mascot(), DayStamp(), RankSeal(), StreakFlame(), XpBar(), cx(), Ring() (+13 more)

### Community 43 - "ActiveClock"
Cohesion: 0.26
Nodes (4): ActiveClock, ACTIVITY, IDLE_GAP_MS, clockAt()

### Community 44 - "Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)"
Cohesion: 0.18
Nodes (10): EN A2 (20/1411), EN B1 (20/2445), EN B2 (20/2778), EN C1 (20/1064), Mẫu kiểm tra thủ công (20 mục/cấp, seed 42), ZH HSK1 (20/508), ZH HSK2 (20/752), ZH HSK3 (20/955) (+2 more)

### Community 45 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, data:enrich, data:fetch, data:normalize, data:validate, dev, preview (+3 more)

### Community 46 - "vitest"
Cohesion: 0.25
Nodes (12): clearComposerDraft(), ComposerDraft, loadComposerDraft(), saveComposerDraft(), ExampleOption, ImageChoice, WordDraft, RecentWords() (+4 more)

### Community 47 - "LibraryPage.tsx"
Cohesion: 0.12
Nodes (17): DeckScope, deckScope(), isCompanionDeck(), DeckFilter(), SelectMark(), SelectToggle(), CardLink(), LibraryPage() (+9 more)

### Community 48 - "WordCard"
Cohesion: 0.20
Nodes (9): exampleFor(), hanCount(), pickWritingRound(), ROUND_SIZE, now, chooseDistractors(), DistractorCandidate, shuffle() (+1 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "chinese.ts"
Cohesion: 0.15
Nodes (20): applyTone(), containsChineseWord(), MARK_TO_TONE, numericToMarks(), segmentChinese(), splitTone(), TONE_MARKS, toneVariants() (+12 more)

### Community 51 - "Language"
Cohesion: 0.05
Nodes (73): DataDecksPage, OnboardingPage, PlacementPage, LangMark(), buildSituationCards(), buildWordCard(), LinkableWord, SENTENCE_PERSONAL_FIELDS (+65 more)

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - ".reconcileChunk"
Cohesion: 0.19
Nodes (5): diff(), lastTouched(), KindAdapter, same(), stable()

### Community 54 - "LearnPage.tsx"
Cohesion: 0.24
Nodes (13): LearnPage, Kbd(), TopicBanner(), DailyCounts, topicDetailHref(), ThemeIcon(), themeById(), LearnPage() (+5 more)

### Community 55 - "WordCard"
Cohesion: 0.13
Nodes (27): Task 2: Hangman page and route, Thiết kế, react-router, EmptyState(), PageHeader(), WordCard, WritingItem, HASHES (+19 more)

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 57 - "lessons-data.test.ts"
Cohesion: 0.33
Nodes (5): Global Constraints, Luyện viết chữ Hán Implementation Plan, Review Focus, Task 1: `pickWritingRound`, Task 2: `WritingPage` + route + link

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 59 - "SyncEngine"
Cohesion: 0.30
Nodes (4): onLocalChange(), SyncKind, SyncEngine, device()

### Community 63 - "SpeechNotice.tsx"
Cohesion: 0.18
Nodes (16): food, ACTIVE_SESSION_KEY, chain, clearActiveSession(), dayOf(), enqueue(), loadActiveSession(), newSessionId() (+8 more)

### Community 64 - "saveSettings"
Cohesion: 0.23
Nodes (17): buildIcs(), isReminderDue(), localDayKey(), pad(), parseTime(), ReminderSettings(), toggle(), checkNow() (+9 more)

### Community 65 - "db.ts"
Cohesion: 0.18
Nodes (11): dexie, VocaDB, Dialogue, Setting, StoredImage, SyncSeen, captureMiddleware, ChangeListener (+3 more)

### Community 66 - "vitest"
Cohesion: 0.21
Nodes (14): vitest, LevelInfo, levelInfo(), RANKS, totalXp(), XP_CORRECT, XP_WRONG, xpForLevel() (+6 more)

### Community 67 - "engine.ts"
Cohesion: 0.29
Nodes (6): SyncDB, Dirty, SyncItem, ADAPTERS, KIND_ORDER, Personal

### Community 68 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 69 - "Card"
Cohesion: 0.08
Nodes (45): lucide-react, AddPage, App(), BackupPage, DictationLessonPage, DictationPage, GuidePage, HangmanPage (+37 more)

### Community 70 - "WordCard"
Cohesion: 0.11
Nodes (29): LadderLevel, byRisk(), dailyReviewCapacity(), forgetRisk(), isComeback(), RAMP, rampFactor(), rampLimit() (+21 more)

### Community 71 - "legacyRoutes.ts"
Cohesion: 0.19
Nodes (15): fake-indexeddb, Register, SentenceSource, addInboxSentence(), ensureDeck(), refreshCount(), saveUserWord(), SentenceEdits (+7 more)

### Community 72 - "Review Focus"
Cohesion: 0.60
Nodes (5): HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice()

### Community 73 - "foundation.ts"
Cohesion: 0.13
Nodes (11): RANK, starterRank(), ZH_STARTER, byRoute(), inScope(), newCards(), isBase(), FOUNDATION_IDS (+3 more)

### Community 74 - "package.json"
Cohesion: 0.67
Nodes (3): allowScripts, esbuild@0.28.2, tesseract.js

### Community 75 - "cloud.ts"
Cohesion: 0.20
Nodes (13): errText(), initSync(), listeners, logout(), restore(), setStatus(), start(), status (+5 more)

### Community 76 - "vite.config.ts"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 77 - "backup.ts"
Cohesion: 0.16
Nodes (16): BACKUP_FORMAT, BACKUP_VERSION, BackupFile, blobToDataUrl(), dataUrlToBlob(), DATE_KEYS, importBackup(), LOCAL_ONLY_SETTINGS (+8 more)

### Community 79 - "Layout.tsx"
Cohesion: 0.22
Nodes (13): Brand(), Layout(), NAV, SideLink(), shouldNudgeBackup(), AutoBackupBanner(), AutoBackupState, BackupNudge() (+5 more)

### Community 80 - "db/types.ts"
Cohesion: 0.33
Nodes (7): DialogueLine, StudyState, buildQueue(), mixByRatio(), reinsertOffset(), spread(), planSession()

### Community 81 - "engine.test.ts"
Cohesion: 0.23
Nodes (6): NEW_STUDY_STATE, loadManifest(), opened, needsImport(), missingBuiltinDecks(), restoreBuiltinDecks()

### Community 82 - "findKeywordSpan"
Cohesion: 0.31
Nodes (7): Highlighted(), SentenceKeyword, CustomExample(), escapeRegExp(), findKeywordSpan(), Span, splitBySpans()

### Community 83 - "status.ts"
Cohesion: 0.33
Nodes (5): CardStatus, LEECH_LAPSES, sentenceStatus(), STATUS_LABEL, base

## Knowledge Gaps
- **1 isolated node(s):** `./tsconfig.app.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 520 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `ai.ts`, `comprehensible.ts`, `db`, `JourneyPage.tsx`, `study/store.test.ts`, `ui.tsx`, `lessons-data.test.ts`, `StatsPage.tsx`, `vitest`, `settings.ts`, `pinyin.ts`, `TopicDetailPage.tsx`, `devDependencies`, `lib/examples.ts`, `SessionPage`, `spec.ts`, `data-schema.ts`, `Importers.tsx`, `SessionPage.tsx`, `InboxPanel.tsx`, `Importers.tsx`, `HandsFreePage.tsx`, `ActiveClock`, `vitest`, `LibraryPage.tsx`, `WordCard`, `chinese.ts`, `Language`, `WordCard`, `SpeechNotice.tsx`, `saveSettings`, `db.ts`, `Card`, `WordCard`, `legacyRoutes.ts`, `foundation.ts`, `backup.ts`, `db/types.ts`, `engine.test.ts`, `findKeywordSpan`, `status.ts`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ai.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05045045045045045 - nodes in this community are weakly interconnected._
- **Why does `Language` connect `cx` to `cx`, `ai.ts`, `comprehensible.ts`, `useSettings`, `SettingsPage.tsx`, `scripts/enrich.ts`, `db`, `ui.tsx`, `lessons-data.test.ts`, `common.ts`, `TopicDetailPage.tsx`, `lib/examples.ts`, `spec.ts`, `BulkMove.tsx`, `data-schema.ts`, `Importers.tsx`, `InboxPanel.tsx`, `SessionPage.tsx`, `HandsFreePage.tsx`, `vitest`, `LibraryPage.tsx`, `Language`, `WordCard`, `db.ts`, `Card`, `WordCard`, `legacyRoutes.ts`, `Review Focus`, `backup.ts`, `db/types.ts`, `engine.test.ts`, `findKeywordSpan`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Why does `cx()` connect `cx` to `cx`, `ai.ts`, `useSettings`, `SettingsPage.tsx`, `db`, `JourneyPage.tsx`, `react`, `ui.tsx`, `StatsPage.tsx`, `settings.ts`, `TopicDetailPage.tsx`, `cx`, `SessionPage`, `BulkMove.tsx`, `Importers.tsx`, `InboxPanel.tsx`, `SessionPage.tsx`, `InboxPanel.tsx`, `Importers.tsx`, `HanziWriterViews.tsx`, `HandsFreePage.tsx`, `vitest`, `LibraryPage.tsx`, `Language`, `LearnPage.tsx`, `WordCard`, `saveSettings`, `Card`, `Review Focus`, `Layout.tsx`, `findKeywordSpan`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Should `useSettings` be split into smaller, more focused modules?**
  _Cohesion score 0.14709851551956815 - nodes in this community are weakly interconnected._
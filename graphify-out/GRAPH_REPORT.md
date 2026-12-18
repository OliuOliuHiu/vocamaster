# Graph Report - vocamaster  (2026-12-18)

## Corpus Check
- 733 files · ~4,898,184 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 2124 nodes · 7220 edges · 80 communities (76 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 74 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `bc9162c3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- add/store.ts
- HomePage.tsx
- SessionPage.tsx
- dependencies
- useSettings
- SettingsPage.tsx
- Importers.tsx
- topics/store.ts
- JourneyPage.tsx
- saveSettings
- getDailyCounts
- vitest
- useSpeechCapture.ts
- vitest
- data-schema.ts
- tools
- TopicDetailPage.tsx
- Button
- kinds.ts
- data-schema.ts
- normalize.ts
- dictionary.ts
- devDependencies
- cloud.ts
- ui.tsx
- ShareReceiverPage.tsx
- compilerOptions
- spec.ts
- Button
- ui.tsx
- hangman.ts
- resilience.test.ts
- comprehensible.ts
- ImagePicker.tsx
- english.ts
- compilerOptions
- DictationPage.tsx
- InboxPanel.tsx
- DataDecksPage.tsx
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- HandsFreePage.tsx
- ShareReceiverPage.tsx
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- allowScripts
- importer.ts
- fsrs.ts
- extras
- chinese.ts
- grade.ts
- reminder-sw.js
- BackupPage.tsx
- StickyActions
- cx
- Rà soát câu ví dụ (cập nhật 2026-11-15)
- YouTubeTab.tsx
- vercel.json
- db/types.ts
- tsconfig.json
- CLAUDE.md
- dev-entrypoint.sh
- TopicDetailPage.tsx
- vite.config.ts
- tsconfig.test.json
- Card
- lessons-data.test.ts
- dictation/store.ts
- fsrs.ts
- package.json
- PlacementQuiz.tsx
- answers.ts
- transcript.ts
- 2026-12-06-hanzi-writing-design.md
- dictation/types.ts
- TopicDetailPage.tsx
- keywords.ts
- SpeechNotice.tsx
- HomePage.tsx

## God Nodes (most connected - your core abstractions)
1. `cx()` - 174 edges
2. `Button()` - 113 edges
3. `Card()` - 86 edges
4. `useSettings()` - 80 edges
5. `Language` - 74 edges
6. `vitest` - 68 edges
7. `react` - 65 edges
8. `SessionPage()` - 59 edges
9. `lucide-react` - 54 edges
10. `db` - 54 edges

## Surprising Connections (you probably didn't know these)
- `Task 2: `WritingPage` + route + link` --references--> `WritingPage()`  [INFERRED]
  docs/superpowers/plans/2026-12-06-hanzi-writing.md → src/pages/WritingPage.tsx
- `Task 1: Game logic` --references--> `WordCard`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/db/types.ts
- `Task 1: Game logic` --references--> `meaningOf()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/features/study/spec.ts
- `Review Focus` --references--> `useKeys()`  [INFERRED]
  docs/superpowers/plans/2026-11-30-hangman-game.md → src/hooks/useKeys.ts
- `Thiết kế` --references--> `useKeys()`  [INFERRED]
  docs/superpowers/specs/2026-11-30-hangman-design.md → src/hooks/useKeys.ts

## Import Cycles
- 2-file cycle: `src/components/Mascot.tsx -> src/components/ui.tsx -> src/components/Mascot.tsx`

## Communities (80 total, 4 thin omitted)

### Community 0 - "add/store.ts"
Cohesion: 0.19
Nodes (17): fake-indexeddb, NEW_STUDY_STATE, relinkSentences(), Register, SentenceSource, addInboxSentence(), approveSentence(), findExistingWordOrLemma() (+9 more)

### Community 1 - "HomePage.tsx"
Cohesion: 0.12
Nodes (32): Brand(), Layout(), NAV, SideLink(), AutoBackupBanner(), AutoBackupState, BackupNudge(), snoozed() (+24 more)

### Community 2 - "SessionPage.tsx"
Cohesion: 0.06
Nodes (58): HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice(), learn(), CharProgress, CharState (+50 more)

### Community 3 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, @anthropic-ai/sdk@^1.3.0, dexie@^4.4.7, dexie-cloud-addon@^4.4.16, dexie-react-hooks@^4.4.0, emojilib@^4.0.3, hanzi-writer@^3.7.3, lucide-react@^1.64.0 (+11 more)

### Community 4 - "useSettings"
Cohesion: 0.16
Nodes (29): CharReading, ChineseChars(), ChineseText(), HanVietLine(), loadPinyin(), PinyinFn, RadicalChips(), useCharReadings() (+21 more)

### Community 5 - "SettingsPage.tsx"
Cohesion: 0.08
Nodes (50): parseBoundedInt(), altVoice(), canSpeak(), effectiveRate(), hasVoice(), isRoboticVoice(), listVoices(), loadVoices() (+42 more)

### Community 6 - "Importers.tsx"
Cohesion: 0.19
Nodes (15): DeckSelect(), deckTitleOf(), ensureDefaultDeck(), readLast(), useDeckChoice(), userWordDeck(), BulkWords(), Candidate (+7 more)

### Community 7 - "topics/store.ts"
Cohesion: 0.16
Nodes (17): promote(), isNewWord(), isStudyable(), promoteCard(), FOUNDATION_IDS, foundationFits(), interleaveFoundation(), SET (+9 more)

### Community 8 - "JourneyPage.tsx"
Cohesion: 0.07
Nodes (72): bossHp(), bossStars(), catReply(), chainQuestion(), chainStart(), choiceCount(), continuations(), CONTRAST (+64 more)

### Community 9 - "saveSettings"
Cohesion: 0.23
Nodes (13): ApiKeysPage, InlineImageKey(), submit(), checkApiKey(), emit(), saveSettings(), ApiKeysPage(), DefaultModel() (+5 more)

### Community 10 - "getDailyCounts"
Cohesion: 0.08
Nodes (37): LadderLevel, byRisk(), dailyReviewCapacity(), forgetRisk(), isComeback(), RAMP, rampFactor(), rampLimit() (+29 more)

### Community 11 - "vitest"
Cohesion: 0.14
Nodes (23): db, defaultDeckTitle(), ensureDeck(), userSentenceDeck(), defaultDeckId(), kindOf(), MoveBar(), move() (+15 more)

### Community 12 - "useSpeechCapture.ts"
Cohesion: 0.14
Nodes (14): createSilenceDetector(), SilenceEvent, SilenceOptions, run(), captureErrorMessage(), CaptureMode, CaptureStatus, RecognitionAlternative (+6 more)

### Community 13 - "vitest"
Cohesion: 0.08
Nodes (46): vitest, ReviewLog, LevelInfo, levelInfo(), RANKS, totalXp(), XP_CORRECT, XP_WRONG (+38 more)

### Community 14 - "data-schema.ts"
Cohesion: 0.06
Nodes (40): AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, confirm(), EnBatch, EnItem (+32 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "TopicDetailPage.tsx"
Cohesion: 0.16
Nodes (19): studyClock(), counted(), countedMs(), DailyGoal, estimateSessionMinutes(), EXTRA_ROUND_SEC, forgetRate(), Log (+11 more)

### Community 17 - "Button"
Cohesion: 0.14
Nodes (24): DiffView(), applyHintCap(), bestOfAlternatives(), CharPinyin, chineseNumber(), EN_ONES, EN_TENS, englishNumberWords() (+16 more)

### Community 18 - "kinds.ts"
Cohesion: 0.07
Nodes (25): diff(), lastTouched(), Card, cardAdapter(), table(), cardPersonal(), deckAdapter, DEVICE_ONLY_APP (+17 more)

### Community 19 - "data-schema.ts"
Cohesion: 0.09
Nodes (40): { ctx, zhRaw }, proposals, raws, batchStates(), cachedIds(), collectBatches(), main(), pendingIds() (+32 more)

### Community 20 - "normalize.ts"
Cohesion: 0.20
Nodes (25): log(), readLines(), buildCedict(), buildChinese(), buildCvdictCompact(), buildEnglish(), CsvRow, cvKey() (+17 more)

### Community 21 - "dictionary.ts"
Cohesion: 0.11
Nodes (28): aiPatch(), AiWordInfo, emptyDraft(), prefillWord(), resolveEnglishBase(), run, swimming, tatoeba (+20 more)

### Community 22 - "devDependencies"
Cohesion: 0.12
Nodes (17): devDependencies, csv-parse@^7.0.3, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, tsx@^4.23.15, @types/react@^19.3.0, @types/unbzip2-stream@^1.4.3, typescript@^7.0.2 (+9 more)

### Community 23 - "cloud.ts"
Cohesion: 0.13
Nodes (17): SyncKind, errText(), initSync(), listeners, logout(), restore(), setStatus(), start() (+9 more)

### Community 24 - "ui.tsx"
Cohesion: 0.17
Nodes (19): dexie-react-hooks, lucide-react, react, BackupPage, TONE_CLASS, ToastMessage, useToast(), inputClass (+11 more)

### Community 25 - "ShareReceiverPage.tsx"
Cohesion: 0.10
Nodes (21): CardType, AnswerSignal, applyLadder(), availableExercises(), CardCapabilities, EXERCISE_LABEL, FAST_MS, LADDER_LABEL (+13 more)

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "spec.ts"
Cohesion: 0.06
Nodes (52): Global Constraints, Luyện viết chữ Hán Implementation Plan, Review Focus, Task 1: `pickWritingRound`, Task 2: `WritingPage` + route + link, WordCard, exampleFor(), hanCount() (+44 more)

### Community 28 - "Button"
Cohesion: 0.11
Nodes (34): hanzi-writer, HanziGrid(), isHan(), Button(), StickyActions(), useIsMobile(), charDataLoader(), HandwritingPractice() (+26 more)

### Community 29 - "ui.tsx"
Cohesion: 0.07
Nodes (30): react-router, AddPage, App(), DictationLessonPage, DictationPage, FreeSpeakingPage, GuidePage, HangmanPage (+22 more)

### Community 30 - "hangman.ts"
Cohesion: 0.07
Nodes (52): Global Constraints, Hangman ("Mèo leo thang") Implementation Plan, Review Focus, Task 1: Game logic, Task 2: Hangman page and route, Task 3: Entry points, Task 4: Final check, Cách tiếp cận đã chọn (+44 more)

### Community 31 - "resilience.test.ts"
Cohesion: 0.12
Nodes (20): GridCell(), cx(), DeckFilter(), SelectMark(), SelectToggle(), SentenceEditor(), updateSentence(), isThemeId() (+12 more)

### Community 32 - "comprehensible.ts"
Cohesion: 0.33
Nodes (9): coveredByKnown(), easiest(), isComprehensible(), known, unknownWords(), ensureCompanionSentence(), readable(), exampleForWord() (+1 more)

### Community 33 - "ImagePicker.tsx"
Cohesion: 0.14
Nodes (28): @anthropic-ai/sdk, enrichWordWithAi(), toPinyin(), askAi(), AI_PROVIDERS, AiError, AiProvider, AiSentenceInfo (+20 more)

### Community 34 - "english.ts"
Cohesion: 0.14
Nodes (24): buildCandidates(), check(), gatherExamples(), norm(), now, countHanzi(), containsEnglishWord(), englishMatchPatterns() (+16 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "DictationPage.tsx"
Cohesion: 0.15
Nodes (18): estimateSeconds(), LevelSuggestion, levelSuggestion(), unitsOf(), isSnoozed(), loadLessons(), usableProgress(), KIND_SHORT (+10 more)

### Community 37 - "InboxPanel.tsx"
Cohesion: 0.32
Nodes (12): zhFont(), deleteSentence(), knownWordsIn(), SuggestBadge(), InboxPanel(), InboxSentence(), InboxWord(), KeywordPreview (+4 more)

### Community 38 - "DataDecksPage.tsx"
Cohesion: 0.13
Nodes (32): DataDecksPage, OnboardingPage, LangMark(), deckTitle(), importWordDeck(), loadManifest(), Manifest, setDeckEnabled() (+24 more)

### Community 39 - "VocaMaster"
Cohesion: 0.14
Nodes (13): 10. Cấu trúc thư mục, 11. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Đồng bộ giữa các thiết bị (không bắt buộc), 6. Bắt câu (+5 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "HandsFreePage.tsx"
Cohesion: 0.14
Nodes (23): HandsFreePage, FlipCard(), EmptyState(), PageHeader(), Feedback(), meaningOf(), useDefaultLanguage(), isLeech() (+15 more)

### Community 42 - "ShareReceiverPage.tsx"
Cohesion: 0.25
Nodes (15): buildIcs(), isReminderDue(), localDayKey(), pad(), parseTime(), ReminderSettings(), toggle(), checkNow() (+7 more)

### Community 43 - "ActiveClock"
Cohesion: 0.24
Nodes (5): ActiveClock, ACTIVITY, IDLE_GAP_MS, clockAt(), useActiveClock()

### Community 44 - "Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)"
Cohesion: 0.18
Nodes (10): EN A2 (20/1411), EN B1 (20/2445), EN B2 (20/2778), EN C1 (20/1064), Mẫu kiểm tra thủ công (20 mục/cấp, seed 42), ZH HSK1 (20/508), ZH HSK2 (20/752), ZH HSK3 (20/955) (+2 more)

### Community 45 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, data:enrich, data:fetch, data:normalize, data:validate, dev, preview (+3 more)

### Community 46 - "allowScripts"
Cohesion: 0.67
Nodes (3): allowScripts, esbuild@0.28.2, tesseract.js

### Community 47 - "importer.ts"
Cohesion: 0.12
Nodes (24): Highlighted(), buildSituationCards(), buildWordCard(), companionContent(), LinkableWord, linkKeywords(), SENTENCE_PERSONAL_FIELDS, SITUATION_TITLES (+16 more)

### Community 48 - "fsrs.ts"
Cohesion: 0.12
Nodes (18): clozeParts(), dayNumber(), Gap, gapCandidates(), gapsReading(), hintText(), LessonResult, pickGaps() (+10 more)

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "chinese.ts"
Cohesion: 0.14
Nodes (21): applyTone(), containsChineseWord(), MARK_TO_TONE, numericToMarks(), segmentChinese(), splitTone(), TONE_MARKS, toneVariants() (+13 more)

### Community 51 - "grade.ts"
Cohesion: 0.16
Nodes (21): attemptScore(), blankReading(), canonicalEnglish(), englishParts(), gradeChinese(), GradedToken, gradeEnglish(), gradeLine() (+13 more)

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 53 - "BackupPage.tsx"
Cohesion: 0.09
Nodes (32): BACKUP_DIR_KEY, backupFileName(), BackupFrequency, backupWithGesture(), DirHandle, filesToPrune(), folderBackupSupported(), forgetBackupDir() (+24 more)

### Community 54 - "StickyActions"
Cohesion: 0.10
Nodes (28): formatDuration(), lineSeed(), findLesson(), nextLineIndex(), renameVideoLesson(), saveLinesToLibrary(), useDictationState(), levelLabel() (+20 more)

### Community 55 - "cx"
Cohesion: 0.09
Nodes (29): ImageRef, ImagePicker(), KEY_HELP, PendingImage, Prompt, TopicChoice, KeyName, LABEL (+21 more)

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 57 - "YouTubeTab.tsx"
Cohesion: 0.12
Nodes (33): defaultLevel(), RenameForm(), save(), buildVideoLesson(), cleanTitle(), fetchVideoTitle(), formatClock(), guessDuration() (+25 more)

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 59 - "db/types.ts"
Cohesion: 0.09
Nodes (30): dexie, VocaDB, Deck, Dialogue, DialogueLine, SentenceCard, Setting, StoredImage (+22 more)

### Community 64 - "TopicDetailPage.tsx"
Cohesion: 0.15
Nodes (13): ManifestDeck, A, apple(), B, importWith(), meta, P, pear() (+5 more)

### Community 67 - "vite.config.ts"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 68 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 69 - "Card"
Cohesion: 0.23
Nodes (17): ShareReceiverPage, Card(), CaptureGuide(), CandidateList(), inboxCount(), OcrImport(), SubtitleImport(), QuickAdd() (+9 more)

### Community 70 - "lessons-data.test.ts"
Cohesion: 0.14
Nodes (15): pinyin-pro, all, DATA, EN_ORDER, enCoverage(), enLowest, enWords, files (+7 more)

### Community 71 - "dictation/store.ts"
Cohesion: 0.16
Nodes (23): LineGrade, cache, capVideos(), clearLessonProgress(), createdAt(), deleteVideoLesson(), EMPTY, freshProgress() (+15 more)

### Community 73 - "fsrs.ts"
Cohesion: 0.13
Nodes (19): ts-fsrs@^6.0.0, ts-fsrs, FIRST_REVIEW_MAX_DAYS, isShortTerm(), LEARNING_STEPS, RELEARNING_STEPS, reviewCard(), scheduler() (+11 more)

### Community 74 - "package.json"
Cohesion: 0.18
Nodes (10): zod@^4.6.7, @types/node@^26.6.6, @types/react-dom@^19.3.0, name, private, type, version, @types/node (+2 more)

### Community 75 - "PlacementQuiz.tsx"
Cohesion: 0.27
Nodes (11): adjForms(), ADJS, englishWordForms(), MODALS, nounForms(), PLURALS, sForm(), shouldDouble() (+3 more)

### Community 76 - "answers.ts"
Cohesion: 0.26
Nodes (14): alignmentScore(), alignTokens(), checkSentence(), checkWord(), CONTRACTIONS, isNearMiss(), levenshtein(), normalizeEnglishWords() (+6 more)

### Community 77 - "transcript.ts"
Cohesion: 0.16
Nodes (22): autoBlank(), buildManualLesson(), cleanCaption(), clockParts(), clockText(), Cue, cuesToSentences(), join() (+14 more)

### Community 81 - "dictation/types.ts"
Cohesion: 0.08
Nodes (18): ALL_LEVELS, DICTATION_LEVELS, DictationFile, DictationFileSchema, DictationLesson, DictationLessonSchema, DictationLine, DictationLineSchema (+10 more)

### Community 82 - "TopicDetailPage.tsx"
Cohesion: 0.10
Nodes (32): LearnPage, TopicDetailPage, TopicsPage, ProgressBar(), Kbd(), DailyCounts, topicDetailHref(), themeState() (+24 more)

### Community 83 - "keywords.ts"
Cohesion: 0.16
Nodes (18): clearComposerDraft(), ComposerDraft, loadComposerDraft(), saveComposerDraft(), ExampleOption, ImageChoice, WordDraft, CustomExample() (+10 more)

### Community 86 - "SpeechNotice.tsx"
Cohesion: 0.47
Nodes (7): erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin(), syllablesInSentence(), normalizePinyin()

### Community 87 - "HomePage.tsx"
Cohesion: 0.14
Nodes (24): ProgressCard(), Mascot(), MascotName, urls, DayStamp(), RankSeal(), StreakFlame(), XpBar() (+16 more)

## Knowledge Gaps
- **1 isolated node(s):** `./tsconfig.app.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 564 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cx()` connect `resilience.test.ts` to `HomePage.tsx`, `SessionPage.tsx`, `useSettings`, `SettingsPage.tsx`, `Importers.tsx`, `JourneyPage.tsx`, `saveSettings`, `vitest`, `vitest`, `Button`, `ui.tsx`, `ShareReceiverPage.tsx`, `Button`, `ui.tsx`, `hangman.ts`, `DictationPage.tsx`, `InboxPanel.tsx`, `DataDecksPage.tsx`, `HandsFreePage.tsx`, `ShareReceiverPage.tsx`, `fsrs.ts`, `StickyActions`, `cx`, `YouTubeTab.tsx`, `Card`, `TopicDetailPage.tsx`, `keywords.ts`, `HomePage.tsx`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `HomePage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11794871794871795 - nodes in this community are weakly interconnected._
- **Why does `Language` connect `db/types.ts` to `add/store.ts`, `SessionPage.tsx`, `useSettings`, `SettingsPage.tsx`, `Importers.tsx`, `topics/store.ts`, `JourneyPage.tsx`, `getDailyCounts`, `vitest`, `useSpeechCapture.ts`, `data-schema.ts`, `Button`, `data-schema.ts`, `dictionary.ts`, `ui.tsx`, `spec.ts`, `Button`, `comprehensible.ts`, `ImagePicker.tsx`, `english.ts`, `DictationPage.tsx`, `DataDecksPage.tsx`, `HandsFreePage.tsx`, `importer.ts`, `fsrs.ts`, `grade.ts`, `BackupPage.tsx`, `cx`, `YouTubeTab.tsx`, `TopicDetailPage.tsx`, `Card`, `dictation/store.ts`, `answers.ts`, `transcript.ts`, `dictation/types.ts`, `TopicDetailPage.tsx`, `keywords.ts`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Should `SessionPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06479113384484228 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `add/store.ts`, `SessionPage.tsx`, `SettingsPage.tsx`, `Importers.tsx`, `topics/store.ts`, `JourneyPage.tsx`, `getDailyCounts`, `vitest`, `useSpeechCapture.ts`, `TopicDetailPage.tsx`, `Button`, `dictionary.ts`, `devDependencies`, `ShareReceiverPage.tsx`, `spec.ts`, `hangman.ts`, `comprehensible.ts`, `ImagePicker.tsx`, `english.ts`, `ShareReceiverPage.tsx`, `ActiveClock`, `importer.ts`, `fsrs.ts`, `chinese.ts`, `grade.ts`, `BackupPage.tsx`, `cx`, `YouTubeTab.tsx`, `db/types.ts`, `TopicDetailPage.tsx`, `Card`, `lessons-data.test.ts`, `dictation/store.ts`, `fsrs.ts`, `package.json`, `answers.ts`, `transcript.ts`, `TopicDetailPage.tsx`, `keywords.ts`, `SpeechNotice.tsx`, `HomePage.tsx`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
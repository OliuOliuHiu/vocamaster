# Graph Report - vol_app  (2026-11-30)

## Corpus Check
- 665 files · ~4,811,032 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 15 file(s) not represented in the graph (top: (none) 10, .example 1, .prod 1)

## Summary
- 1406 nodes · 4827 edges · 61 communities (58 shown, 3 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 22 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a69b9b8a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- HandsFreePage.tsx
- prefill.ts
- study/store.ts
- dependencies
- SettingsPage.tsx
- images.ts
- TopicDetailPage.tsx
- score.ts
- types.ts
- ui.tsx
- validate.ts
- data-schema.ts
- scripts/enrich.ts
- StatsPage.tsx
- SessionPage.tsx
- tools
- useSpeechCapture.ts
- backup.ts
- db.ts
- main.tsx
- normalize.ts
- comprehensible.ts
- package.json
- lib/examples.ts
- ladder.ts
- pinyin.ts
- compilerOptions
- importer.test.ts
- add/store.ts
- vite.config.ts
- cx
- spec.ts
- WordEditor.tsx
- ai.ts
- Exercises.tsx
- compilerOptions
- resume.ts
- SpeechPractice.tsx
- NotFoundPage.tsx
- VocaMaster
- Báo cáo dữ liệu VocaMaster
- PlacementQuiz
- App.tsx
- ActiveClock
- Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)
- scripts
- queue.ts
- spec.test.ts
- extras
- tsconfig.test.json
- reminder-sw.js
- english.ts
- useSettings
- Rà soát câu ví dụ (cập nhật 2026-11-15)
- vercel.json
- allowScripts
- tsconfig.json
- CLAUDE.md
- dev-entrypoint.sh
- LearnPage.tsx
- SettingsPage.tsx

## God Nodes (most connected - your core abstractions)
1. `cx()` - 128 edges
2. `Button()` - 83 edges
3. `Card()` - 79 edges
4. `useSettings()` - 68 edges
5. `Language` - 59 edges
6. `SessionPage()` - 59 edges
7. `react` - 52 edges
8. `lucide-react` - 46 edges
9. `vitest` - 45 edges
10. `db` - 43 edges

## Surprising Connections (you probably didn't know these)
- `BatchJob` --references--> `Language`  [EXTRACTED]
  scripts/enrich.ts → src/lib/data-schema.ts
- `TatoebaData` --references--> `TatoebaSentence`  [EXTRACTED]
  scripts/normalize.ts → src/lib/data-schema.ts
- `main()` --calls--> `sentenceLength()`  [EXTRACTED]
  scripts/validate.ts → src/lib/examples.ts
- `main()` --calls--> `levelRank()`  [EXTRACTED]
  scripts/enrich.ts → src/lib/data-schema.ts
- `buildChinese()` --calls--> `normalizePinyin()`  [EXTRACTED]
  scripts/normalize.ts → src/lib/chinese.ts

## Import Cycles
- None detected.

## Communities (61 total, 3 thin omitted)

### Community 0 - "HandsFreePage.tsx"
Cohesion: 0.23
Nodes (8): FlipCard(), defaultLanguage(), useDefaultLanguage(), Item, loadItems(), Source, Step, STEP_LABEL

### Community 1 - "prefill.ts"
Cohesion: 0.18
Nodes (18): emptyDraft(), prefillWord(), findExistingWord(), lookupWord(), clean(), shortViMeaning(), SKIP, cache (+10 more)

### Community 2 - "study/store.ts"
Cohesion: 0.16
Nodes (25): RANK, starterRank(), ZH_STARTER, buildSessionQueue(), byRoute(), Candidate, Due, dueCards() (+17 more)

### Community 3 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, @anthropic-ai/sdk@^1.3.0, dexie@^4.4.7, dexie-react-hooks@^4.4.0, emojilib@^4.0.3, hanzi-writer@^3.7.3, lucide-react@^1.64.0, react@^19.3.1 (+11 more)

### Community 4 - "SettingsPage.tsx"
Cohesion: 0.19
Nodes (22): canSpeak(), effectiveRate(), hasVoice(), loadVoices(), matchesLanguage(), norm(), pickVoice(), prefs (+14 more)

### Community 5 - "images.ts"
Cohesion: 0.14
Nodes (23): StoredImage(), ImagePicker(), PendingImage, EmojiData, emojiKeywords(), loadEmojiData(), STOP, suggestEmojis() (+15 more)

### Community 6 - "TopicDetailPage.tsx"
Cohesion: 0.18
Nodes (24): Feedback(), meaningOf(), isNewWord(), isStudyable(), foundationFits(), topicSessionHref(), enabledWords(), foundationWords() (+16 more)

### Community 7 - "score.ts"
Cohesion: 0.20
Nodes (21): bestOfAlternatives(), EN_ONES, EN_TENS, NO_APOSTROPHE, normalizeSpokenChinese(), normalizeSpokenEnglish(), scoreSpeech(), SpeechScore (+13 more)

### Community 8 - "types.ts"
Cohesion: 0.19
Nodes (18): shortMeaning(), splitKnown(), WordGloss(), VocaDB, Deck, Dialogue, DialogueLine, ImageRef (+10 more)

### Community 9 - "ui.tsx"
Cohesion: 0.14
Nodes (31): dexie-react-hooks, lucide-react, react, react-router, ChineseText(), loadPinyin(), PinyinFn, TONE_CLASS (+23 more)

### Community 10 - "validate.ts"
Cohesion: 0.11
Nodes (30): { ctx, zhRaw }, proposals, raws, batchStates(), cachedIds(), EnrichCacheFile, pendingIds(), fileExists() (+22 more)

### Community 11 - "data-schema.ts"
Cohesion: 0.11
Nodes (18): zod@^4.6.7, zod, CollocationSchema, EN_LEVELS, Example, ExampleSchema, LanguageSchema, LEVEL_RANK (+10 more)

### Community 12 - "scripts/enrich.ts"
Cohesion: 0.09
Nodes (32): AiExample, BATCH_DIR, batchInput(), BatchJob, BatchState, collectBatches(), confirm(), EnBatch (+24 more)

### Community 13 - "StatsPage.tsx"
Cohesion: 0.07
Nodes (57): vitest, ReviewLog, LevelInfo, levelInfo(), RANKS, totalXp(), XP_CORRECT, XP_WRONG (+49 more)

### Community 14 - "SessionPage.tsx"
Cohesion: 0.08
Nodes (48): COLORS, Confetti(), LangMark(), HOW_TO, readDismissed(), RoboticVoiceNotice(), saveDismissed(), SpeechNotice() (+40 more)

### Community 15 - "tools"
Cohesion: 0.07
Nodes (39): build, command, env_file, environment, image, ports, volumes, working_dir (+31 more)

### Community 16 - "useSpeechCapture.ts"
Cohesion: 0.14
Nodes (14): createSilenceDetector(), SilenceEvent, SilenceOptions, run(), captureErrorMessage(), CaptureMode, CaptureStatus, RecognitionAlternative (+6 more)

### Community 17 - "backup.ts"
Cohesion: 0.05
Nodes (69): Brand(), Layout(), NAV, SideLink(), ToastMessage, useToast(), BACKUP_DIR_KEY, backupFileName() (+61 more)

### Community 18 - "db.ts"
Cohesion: 0.07
Nodes (50): buildSituationCards(), buildWordCard(), LinkableWord, linkKeywords(), SENTENCE_PERSONAL_FIELDS, SITUATION_TITLES, situationDeckId(), SituationFile (+42 more)

### Community 19 - "main.tsx"
Cohesion: 0.36
Nodes (5): applyTheme(), getTheme(), media(), Theme, watchSystemTheme()

### Community 20 - "normalize.ts"
Cohesion: 0.16
Nodes (27): readLines(), ROOT, buildCedict(), buildChinese(), buildCvdictCompact(), buildEnglish(), CsvRow, cvKey() (+19 more)

### Community 21 - "comprehensible.ts"
Cohesion: 0.36
Nodes (9): companionContent(), refreshCompanions(), coveredByKnown(), easiest(), isComprehensible(), known, unknownWords(), ensureCompanionSentence() (+1 more)

### Community 22 - "package.json"
Cohesion: 0.10
Nodes (26): devDependencies, csv-parse@^7.0.3, fake-indexeddb@^6.2.6, tailwindcss@^4.3.3, tsx@^4.23.15, @types/node@^26.6.6, @types/react@^19.3.0, @types/react-dom@^19.3.0 (+18 more)

### Community 23 - "lib/examples.ts"
Cohesion: 0.12
Nodes (30): check(), gatherExamples(), norm(), now, applyTone(), containsChineseWord(), countHanzi(), MARK_TO_TONE (+22 more)

### Community 24 - "ladder.ts"
Cohesion: 0.11
Nodes (18): LadderLevel, AnswerSignal, applyLadder(), availableExercises(), CardCapabilities, EXERCISE_LABEL, FAST_MS, LADDER_LABEL (+10 more)

### Community 25 - "pinyin.ts"
Cohesion: 0.42
Nodes (8): erhuaWords(), matchesSourcePinyin(), patchErhua(), readingsInSentence(), sentencePinyin(), syllablesInSentence(), buildCandidates(), normalizePinyin()

### Community 26 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+14 more)

### Community 27 - "importer.test.ts"
Cohesion: 0.18
Nodes (11): pinyin-pro@^3.29.5, pinyin-pro, Highlighted(), Fetcher, fakeFetcher(), publicData(), loadCharPinyin(), escapeRegExp() (+3 more)

### Community 28 - "add/store.ts"
Cohesion: 0.18
Nodes (18): db, relinkSentences(), Register, SentenceSource, ExampleOption, approveSentence(), deleteSentence(), ensureDeck() (+10 more)

### Community 29 - "vite.config.ts"
Cohesion: 0.17
Nodes (10): @tailwindcss/vite@^4.3.3, vite@^8.3.5, vite-plugin-pwa@^2.0.0, @vitejs/plugin-basic-ssl@^2.3.0, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, vite-plugin-pwa (+2 more)

### Community 30 - "cx"
Cohesion: 0.06
Nodes (88): hanzi-writer, DiffView(), zhFont(), ProgressCard(), GridCell(), HanziGrid(), isHan(), DayStamp() (+80 more)

### Community 31 - "spec.ts"
Cohesion: 0.17
Nodes (21): WordTarget, chooseDistractors(), DistractorCandidate, shuffle(), buildSentenceSpec(), buildSpec(), buildWordSpec(), cap() (+13 more)

### Community 32 - "WordEditor.tsx"
Cohesion: 0.26
Nodes (15): NEW_STUDY_STATE, ImageChoice, SentenceEditor(), createDeck(), deleteDeck(), deleteSentenceCard(), deleteWord(), moveToDeck() (+7 more)

### Community 33 - "ai.ts"
Cohesion: 0.22
Nodes (15): @anthropic-ai/sdk, makeWordDraft(), AiError, AiSentenceInfo, aiSentenceInfo(), AiSpeakingFeedback, aiSpeakingFeedback(), aiWordInfo() (+7 more)

### Community 34 - "Exercises.tsx"
Cohesion: 0.18
Nodes (15): BaseProps, ExerciseResult, REGISTER, ExerciseKind, Rating, Current, ChoiceSpec, ExampleRef (+7 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, lib, module, moduleDetection, moduleResolution, noEmit, noFallthroughCasesInSwitch (+9 more)

### Community 36 - "resume.ts"
Cohesion: 0.13
Nodes (18): food, ACTIVE_SESSION_KEY, chain, clearActiveSession(), dayOf(), enqueue(), loadActiveSession(), peekActiveSession() (+10 more)

### Community 37 - "SpeechPractice.tsx"
Cohesion: 0.22
Nodes (10): applyHintCap(), CharPinyin, chineseNumber(), englishNumberWords(), ratingFromSpeech(), speechHint(), micExplained(), Props (+2 more)

### Community 38 - "NotFoundPage.tsx"
Cohesion: 0.27
Nodes (7): NotFoundPage, HASHES, KEYS, legacyUrl(), PATHS, VALUES, NotFoundPage()

### Community 39 - "VocaMaster"
Cohesion: 0.15
Nodes (12): 10. Nguồn dữ liệu và giấy phép, 1. Cài đặt, 2. Lệnh thường dùng, 3. Pipeline dữ liệu, 4. API key (không bắt buộc), 5. Bắt câu, 6. Build và deploy, 7. Thử trên điện thoại qua mạng LAN (HTTPS) (+4 more)

### Community 40 - "Báo cáo dữ liệu VocaMaster"
Cohesion: 0.22
Nodes (8): Báo cáo dữ liệu VocaMaster, Câu ví dụ dùng từ vượt cấp quá 1 bậc (98), Câu ví dụ không chứa từ khóa (34), Mục bị đánh dấu theo loại, Mục trùng lặp (0), Pinyin của từ trong câu khác pinyin nguồn (1), Tổng quan, Từ tiếng Trung đa âm được tách thành mục riêng (11)

### Community 41 - "PlacementQuiz"
Cohesion: 0.43
Nodes (6): knownBands(), pickPlacementQuestions(), PlacementWord, words, wordsInBands(), PlacementQuiz()

### Community 42 - "App.tsx"
Cohesion: 0.08
Nodes (26): AddPage, ApiKeysPage, App(), BackupPage, DataDecksPage, DialoguePage, DialoguesPage, FreeSpeakingPage (+18 more)

### Community 43 - "ActiveClock"
Cohesion: 0.26
Nodes (4): ActiveClock, ACTIVITY, IDLE_GAP_MS, clockAt()

### Community 44 - "Mẫu kiểm tra thủ công (20 mục/cấp, seed 42)"
Cohesion: 0.18
Nodes (10): EN A2 (20/1411), EN B1 (20/2445), EN B2 (20/2778), EN C1 (20/1064), Mẫu kiểm tra thủ công (20 mục/cấp, seed 42), ZH HSK1 (20/508), ZH HSK2 (20/752), ZH HSK3 (20/955) (+2 more)

### Community 45 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, data:enrich, data:fetch, data:normalize, data:validate, dev, preview (+3 more)

### Community 46 - "queue.ts"
Cohesion: 0.31
Nodes (9): CardType, buildQueue(), mixByRatio(), QueueItem, reinsertOffset(), spread(), SavedSession, SessionOutcome (+1 more)

### Community 47 - "spec.test.ts"
Cohesion: 0.29
Nodes (6): IntroSpec, SpecContext, ctx(), now, pool, sentence()

### Community 49 - "extras"
Cohesion: 0.25
Nodes (7): decks, extras, cedict, cvdict, tatoebaEn, tatoebaZh, generatedAt

### Community 50 - "tsconfig.test.json"
Cohesion: 0.25
Nodes (7): ./tsconfig.app.json, compilerOptions, tsBuildInfoFile, types, exclude, extends, include

### Community 52 - "reminder-sw.js"
Cohesion: 0.52
Nodes (6): checkReminder(), countSince(), dayKey(), get(), openDb(), put()

### Community 54 - "english.ts"
Cohesion: 0.31
Nodes (9): adjForms(), ADJS, englishWordForms(), nounForms(), PLURALS, sForm(), shouldDouble(), verbForms() (+1 more)

### Community 55 - "useSettings"
Cohesion: 0.11
Nodes (33): CharReading, ChineseChars(), HanVietLine(), RadicalChips(), InteractiveText(), Token, tokenize(), CopybookWord() (+25 more)

### Community 56 - "Rà soát câu ví dụ (cập nhật 2026-11-15)"
Cohesion: 0.40
Nodes (4): Giới hạn, Rà soát câu ví dụ (cập nhật 2026-11-15), Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json), Đã làm

### Community 58 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, headers, outputDirectory, rewrites

### Community 59 - "allowScripts"
Cohesion: 0.67
Nodes (3): allowScripts, esbuild@0.28.2, tesseract.js

### Community 64 - "LearnPage.tsx"
Cohesion: 0.10
Nodes (29): LearnPage, TopicsPage, Kbd(), TopicBanner(), TopicScope, parseTopicScope(), topicDetailHref(), THEME_OVERRIDES (+21 more)

### Community 65 - "SettingsPage.tsx"
Cohesion: 0.32
Nodes (11): newCardsForMinutes(), isRoboticVoice(), listVoices(), LinkRow(), NumberField(), RoboticVoiceHint(), Section(), SettingsPage() (+3 more)

## Knowledge Gaps
- **1 isolated node(s):** `./tsconfig.app.json`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 360 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Language` connect `types.ts` to `HandsFreePage.tsx`, `prefill.ts`, `study/store.ts`, `SettingsPage.tsx`, `TopicDetailPage.tsx`, `score.ts`, `ui.tsx`, `validate.ts`, `data-schema.ts`, `scripts/enrich.ts`, `SessionPage.tsx`, `useSpeechCapture.ts`, `backup.ts`, `db.ts`, `comprehensible.ts`, `lib/examples.ts`, `importer.test.ts`, `add/store.ts`, `cx`, `spec.ts`, `WordEditor.tsx`, `ai.ts`, `Exercises.tsx`, `SpeechPractice.tsx`, `useSettings`, `LearnPage.tsx`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- **What connects `./tsconfig.app.json` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `StatsPage.tsx` to `HandsFreePage.tsx`, `prefill.ts`, `study/store.ts`, `SettingsPage.tsx`, `images.ts`, `TopicDetailPage.tsx`, `score.ts`, `SessionPage.tsx`, `useSpeechCapture.ts`, `backup.ts`, `db.ts`, `comprehensible.ts`, `package.json`, `lib/examples.ts`, `ladder.ts`, `pinyin.ts`, `importer.test.ts`, `add/store.ts`, `cx`, `spec.ts`, `WordEditor.tsx`, `resume.ts`, `SpeechPractice.tsx`, `NotFoundPage.tsx`, `PlacementQuiz`, `ActiveClock`, `queue.ts`, `spec.test.ts`, `useSettings`, `LearnPage.tsx`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `images.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1354679802955665 - nodes in this community are weakly interconnected._
- **Why does `cx()` connect `cx` to `HandsFreePage.tsx`, `WordEditor.tsx`, `Exercises.tsx`, `LearnPage.tsx`, `SettingsPage.tsx`, `images.ts`, `SpeechPractice.tsx`, `TopicDetailPage.tsx`, `types.ts`, `ui.tsx`, `SettingsPage.tsx`, `StatsPage.tsx`, `SessionPage.tsx`, `backup.ts`, `db.ts`, `useSettings`, `ladder.ts`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Should `ui.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1374113475177305 - nodes in this community are weakly interconnected._
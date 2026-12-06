# Luyện viết chữ Hán Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Trang `/learn/writing`: nhìn nghĩa tiếng Việt, viết tay chữ Hán (nâng cao: viết cả câu ví dụ).
**Architecture:** Hàm thuần chọn lượt trong `src/features/games/writing.ts` (+ test); trang `WritingPage` theo khung `HangmanPage`, dùng lại `WritingQuiz`.
**Tech Stack:** React, Dexie, vitest, hanzi-writer (đã có).
**Spec:** `docs/superpowers/specs/2026-12-06-hanzi-writing-design.md`

## Global Constraints
- Chỉ từ `language === 'zh'`; không ghi SRS; lượt 10 từ; câu ví dụ > 16 chữ Hán bị bỏ.

## Review Focus
- Từ không có chữ Hán (vd chỉ pinyin/latin) → loại khỏi lượt (WritingQuiz sẽ không có gì để viết).
- Câu ví dụ thiếu `vi` → không dùng câu đó.
- Pool rỗng → EmptyState, không crash.
- Trùng chữ (cùng `word`) → chỉ lấy một lần.

### Task 1: `pickWritingRound`
**Files:** Create `src/features/games/writing.ts`, `src/features/games/writing.test.ts`
**Produces:** `interface WritingItem { word: WordCard; prompt: string; target: string; sentence: boolean }`, `pickWritingRound(words: WordCard[], advanced: boolean, rng?): WritingItem[]`, `exampleFor(w): Example | undefined`
- [ ] Test: loại từ không có chữ Hán; trùng word lấy 1; tối đa 10; advanced dùng câu ngắn nhất có `vi` và ≤16 chữ Hán, không có thì `sentence:false`, prompt = nghĩa đầu tiên.
- [ ] Implement, `npx vitest run src/features/games/writing.test.ts` PASS. Commit.

### Task 2: `WritingPage` + route + link
**Files:** Create `src/pages/WritingPage.tsx`; modify `src/App.tsx` (route), `src/pages/LearnPage.tsx` (ModeRow).
- [ ] Trang: chọn nguồn, checkbox nâng cao (localStorage `vm-writing-advanced`), prompt + gợi ý pinyin + nghe, `WritingQuiz` → kết quả (đúng nếu mistakes ≤ chars*2), Tiếp; tổng kết + luyện lại từ sai.
- [ ] `npx tsc -b && npx vitest run && npx eslint src/pages/WritingPage.tsx` sạch. Commit; `graphify update .`; commit graph.

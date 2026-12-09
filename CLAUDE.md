# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A French-language, responsive React quiz app for learning and testing knowledge of French military ranks (grades) across four forces: Armée de Terre, Armée de l'Air et de l'Espace, Marine nationale, Gendarmerie nationale. It has a "learn" mode (browse ranks with insignia/abbreviation/appellation/command level) and a "test" mode (multiple-choice or autocomplete quiz with 4 difficulty levels and 7 question types). There is no backend — everything is static data plus `localStorage` for score history.

## Commands

```bash
npm run dev        # start Vite dev server (http://localhost:5173)
npm run typecheck  # tsc -b (type-check only, no emit)
npm run build      # tsc -b && vite build — production build to dist/, fails on type errors
npm run preview    # preview the production build
npm run lint       # oxlint (config: .oxlintrc.json)
```

There is no test suite configured in this project.

## TypeScript

The project is TypeScript throughout (`.ts`/`.tsx`), configured via project references matching the official Vite `react-ts` template: `tsconfig.json` (root, references-only) → `tsconfig.app.json` (`src/`, strict) + `tsconfig.node.json` (`vite.config.ts`). `verbatimModuleSyntax` is on, so type-only imports must use `import type { ... }`.

**`src/types.ts`** is the single source of truth for domain types shared across data, utils, and components: `Force`, `ForceId`, `Grade`, `GradeCategory`, `InsigniaSpec`, `Axis`, `QuestionTypeKey`/`QuestionTypeMode`, `Question`, `OptionEntry`, `Difficulty`, `QuizLength`, `QuizSettings`, `Answer`, `ScoreRecord`. Add new domain shapes here rather than inlining them in a component — everything else imports from it.

Pages read `forceId` from `useParams()` (typed `string | undefined`) and call `getForce`/`getGrades`, which can return `undefined`/`[]` for an unknown id. `App.tsx`'s `ForceGuard` already redirects unknown `forceId`s to `/` at the router level, but each page (`Learn`, `ModeSelect`, `QuizFlow`) still does its own `if (!force) return null;` right after the lookup — that's for the type checker (`getForce` returns `Force | undefined`), not new runtime behavior.

## Architecture

**Rank data (`src/data/`)** is the source of truth and is what you'll edit when adding/correcting grades:
- `forces.ts` — the 4 forces with their theme colors (`color`, `accent`, `strapColor`, `barColor`) and an `icon` key (`sword` | `wing` | `anchor` | `grenade`). Note: despite the `icon` field, the actual per-force badge shown in the UI is `components/ForceLogo.tsx`, which renders a real Wikimedia logo image (`FORCE_LOGOS`), not an icon drawn from this key.
- `grades/{terre,air,marine,gendarmerie}.ts` — one array per force, each entry typed as `Grade`: `id`, `designation` (official rank name), `appellation` (how you address the person), `category` (`rang` | `sousOfficier` | `officier` | `officierGeneral`), `ordre` (0-indexed rank position, lowest first — used to pick "close" wrong-answer distractors), `commandement` (typical command level, free text), and `insignia` (spec consumed by the SVG renderer — see below).
- `abbreviation` holds the displayed abbreviation (`principal`, e.g. `LCL`) and `variants` also accepted as correct in free-text answers. A variant without `title` is an alternate spelling (e.g. `MJR` for Major); a variant with `title`/`context` is the abbreviation of an arm-specific alternate title (e.g. `BRI` = Brigadier, armes montées) and is listed on the Learn card. Grades with no sourced abbreviation omit the field and are excluded from abbreviation questions. Every abbreviation's source is tracked per grade in `CREDITS.md` (official sources first, French Wikipedia as a fallback) — update that table whenever you add or change one.
- `grades/index.ts` — aggregates the four arrays (`GRADES_BY_FORCE`, `getGrades(forceId)`) and `CATEGORY_LABELS`.

**Insignia assets (`src/data/insigniaAssets.ts`)** auto-discover the Wikimedia Commons SVGs in `src/assets/` by file name (`<grade id>.svg`, credits in `CREDITS.md`), one folder per visual (`InsigniaVariant` in `types.ts`):
- `insignia/<force>/` — épaulettes (`'epaulette'`), all forces.
- `insignia-gratton/<force>/` — high-visibility chest patches (`'gratton'`), "armes jaunes" (gold) colours; `insignia-gratton-blanches/<force>/` holds the "armes blanches" (silver) variant (`GrattonArm`) only for grades where it differs. Learn shows both arms side by side, plus the arms that wear each metal (`GRATTON_ARM_METALS`, shown when `hasArmMetals(grade)`); the quiz always uses `'jaunes'`. The Terre files are drawn for this project from the official SIRPAT infographic (see `CREDITS.md`), not downloaded.
- `insignia-lowvis/<force>/` — low-visibility chest patches (`'grattonBV'`).
Only the Armée de Terre has grattons today. `getAvailableVariants(grades)` returns the visuals a force can offer (a gratton type is offered only if at least one grade has a file), and the Épaulette / Gratton / Gratton BV picker (`components/InsigniaVariantPicker.tsx` in Learn, a setup section in `QuizSetup`) is hidden when a force has only épaulettes. `hasInsignia(grade, variant)` is always true for épaulettes and requires a file for grattons; `GRATTON_BACKGROUNDS` gives the background colour of the empty square drawn for a missing gratton.

**Insignia rendering (`src/components/Insignia.tsx`)** takes `variant` (default `'epaulette'`) and `arm`. With a file it shows the image (gratton frames are square, Gendarmerie épaulettes in `ROTATE_90_GRADE_IDS` are rotated). Without one, a gratton is drawn as an empty square of the series background (never invented art), and an épaulette falls back to a stylized SVG shoulder board colored per force (`force.strapColor`) with symbols from `grade.insignia`:
- `symbol: 'chevron'` — militaire du rang stripes (count = `count`).
- `symbol: 'bar'` — sous-officier/officier bars; `extra` adds diamond ("losange") marks (adjudant grades); `wide: true` draws a single wide bar (major grades).
- `symbol: 'star'` — officier général stars (`count` 2–5).
These fallbacks are stylized, non-official representations by design — keep new grades consistent with this scheme rather than trying to add photorealistic art.

**Quiz generation (`src/utils/quiz.ts`)** is the core game logic, decoupled from any UI:
- Seven question types in `QUESTION_TYPES`, each a `promptAxis` → `answerAxis` pair over `'designation' | 'insignia' | 'appellation' | 'abbreviation'` (e.g. `designation-to-insignia` shows the rank name and asks for the right insignia).
- Types using the `abbreviation` axis only target grades that have one, and types using the `insignia` axis only target grades that `hasInsignia` for the chosen `insigniaVariant` (a grade without a gratton is excluded from image questions, and from the insignia options pool): `getEligibleGrades(grades, mode, variant)` filters targets for a fixed type, and in `mixed` mode each target only draws among the types it is eligible for. `question.acceptedVariants` carries the answer's variants so free-text input accepts them.
- `buildOptionsPool(grades, axis)` builds the candidate answer pool for an axis; the `appellation` and `abbreviation` axes are deduplicated by text because multiple grades can share the same appellation (e.g. several ranks are all addressed as "Mon général").
- Distractors are chosen via `pickDistractors`, biased toward grades with nearby `ordre` (adjacent ranks look/sound similar — this is intentional for difficulty).
- `DIFFICULTY_OPTIONS_COUNT` maps difficulty → number of options (`facile: 2, moyen: 4, difficile: 6, expert: 'all'`). Expert mode returns the *entire* pool: for text axes (`designation`/`appellation`/`abbreviation`) the UI renders a free-text input with autocomplete (see `question.suggestions`) via `components/Autocomplete.tsx`, a custom ARIA combobox used instead of `<datalist>` because the native one renders poorly on mobile (it flips above the input when the on-screen keyboard leaves too little room); for the `insignia` axis it renders every option as a clickable grid instead (autocomplete doesn't apply to images).
- `buildQuiz({ grades, difficulty, questionTypeMode, length, insigniaVariant })` assembles the full question list; `questionTypeMode: 'mixed'` picks a random type per question, otherwise every question uses the same fixed type. `length` can be a number or `'all'`; if a numeric length exceeds the number of grades, targets repeat (with logic to avoid immediate back-to-back repeats).

**Persistence (`src/utils/storage.ts`)** wraps `localStorage` (key `insignes-scores-v1`) to save/read quiz attempt records (`ScoreRecord`) per force. No accounts, no server.

**Pages/flow (`src/pages/`)**, wired up with `react-router-dom` in `App.tsx`:
- `Home.tsx` → `/` — pick a force.
- `ModeSelect.tsx` → `/force/:forceId` — pick Apprentissage vs Test (guarded by `ForceGuard` in `App.tsx`, which redirects to `/` for an unknown `forceId`).
- `Learn.tsx` → `/force/:forceId/apprendre` — flashcard-style browser through a force's grades, grouped by category in a sidebar.
- `QuizFlow.tsx` → `/force/:forceId/test` — a single route that internally drives a local state machine (`step: 'setup' | 'playing' | 'result'`) across `pages/quiz/QuizSetup.tsx`, `QuizGame.tsx`, and `QuizResult.tsx`, rather than using separate routes per step. `QuizFlow` owns quiz config/results and calls `buildQuiz`/`saveScore`.

When adding a new question type or answer axis, changes are needed in five places kept in sync: `QuestionTypeKey` in `types.ts` (type), `QUESTION_TYPES` in `utils/quiz.ts` (logic), `QUESTION_TYPE_LABELS` (setup UI label), and the rendering branch in `pages/quiz/QuizGame.tsx` (`promptAxis`/`answerAxis` switch); also add the type to `QUESTION_TYPE_MODES` in `pages/quiz/QuizSetup.tsx` so it is selectable.

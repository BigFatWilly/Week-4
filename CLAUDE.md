# CLAUDE.md

## Project Overview

This is a **JavaScript fundamentals learning repository** (Week 4 of a course curriculum). It contains a single source file with progressive coding tasks focused on array manipulation, string processing, and debugging. The tasks reference an external names list from the course's GitHub organization (`MM-203`).

## Repository Structure

```
Week-4/
├── CLAUDE.md         # This file — AI assistant guide
└── week4.js          # Single source file with all tasks
```

There are no subdirectories, dependencies, configuration files, or build tooling.

## Running the Code

```bash
node week4.js
```

No package manager, build step, or transpilation is needed. This is plain JavaScript executed directly with Node.js.

## Source File Layout (`week4.js`)

The file is organized as sequential tasks:

| Section | Lines | Description |
|---------|-------|-------------|
| Example | 2–6 | Completed demo: `calculateCircumference` function |
| Task 1 | 8–10 | Create and populate a `people` array with names from an external URL |
| Task 2 | 12–13 | Output all names in the `people` array |
| Task 3 | 15–17 | Find and output the longest name |
| Task 4 | 19–21 | Output all names in alphabetical order |
| Task 5 | 23–26 | Sort names by last name length (descending) |
| Task 6 | 29–40 | Debug/fix a provided function `f` that converts name strings to objects |

Tasks 1–5 require new code to be written below each comment. Task 6 requires fixing existing buggy code.

## Code Conventions

- **JavaScript version:** ES5-compatible style (uses `var`, `function` declarations, `for` loops). No `const`/`let`, arrow functions, or modern syntax in the existing code.
- **Indentation:** 2 spaces.
- **Semicolons:** Used consistently at end of statements.
- **Naming:** Descriptive names for functions (`calculateCircumference`) and variables (`people`, `radius`).
- **Comments:** Task descriptions are written as `// Task N` followed by a description line.
- **No modules:** Everything lives in a single file with no `require`/`import` statements.

## Key Context for Task Completion

- **Task 1** references names from: `https://github.com/MM-203/misc/blob/main/text/names.txt`. The names should be hardcoded into a `people` array (there is no fetch/HTTP mechanism in the project).
- **Task 5** sorts by **last name length**, not full name length — this distinction matters.
- **Task 6** has a bug: the function `f` hardcodes the loop to iterate 10 times (`i < 10`) instead of using the array's actual length. The variable names are also non-descriptive. The `people` variable on line 39 is used before Tasks 1–5 define it, so execution order matters.

## Testing

There is no test framework. Validation is manual — run `node week4.js` and inspect console output.

## Dependencies

None. No `package.json`, no `node_modules`, no external libraries.

## CI/CD

None configured.

## Git Workflow

- **Remote:** GitHub repository under `BigFatWilly/Week-4`
- **Main branch:** `main`
- Single initial commit history — this is a fresh educational repo.

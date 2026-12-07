# CLAUDE.md — AHWS Website Project Guide

This file provides project context, exact Windows PowerShell build/deploy commands, safety rules, and editorial guidelines for **Claude Code** when working on the Academic Heights World School (AHWS) website.

---

## 1. Repositories & Paths

- **Source Repo (React + Vite):** `D:\ayush bansal\WEBSITE\01_WEBSITE_SOURCE`
  - Remote: `https://github.com/ayushahws-stack/ahws-WEBSITE-code-base-.git` (branch `main`)
- **Deploy Repo (GitHub Pages):** `"D:\ayush bansal\WEBSITE\AHWS_Website_Click_And_Play v7"`
  - Remote: `https://github.com/ayushahws-stack/ahws_WEBSITE-.git` (branch `main`)
  - **Note:** This folder sits outside `01_WEBSITE_SOURCE` and contains spaces — always quote paths in shell commands; the deploy folder is added via `--add-dir` (or `/add-dir` in-session).
- **Live URL:** `https://ayushahws-stack.github.io/ahws_WEBSITE-/`
- **360° Virtual Tour URL:** `https://ahwschool.dharamgraphics.in/`
- **360° App Login URL:** `https://ah5000.skeducations.com/`
- *(Run `git log -1 --oneline` in either repo to check the latest commit.)*

---

## 2. Tech Stack, Verification & Deploy Commands (Windows PowerShell)

- **Framework:** React + Vite (`base: '/ahws_WEBSITE-/'`), vanilla CSS, `react-router-dom`, `react-helmet-async`, `swiper`.
- *(Use `;` and `$LASTEXITCODE` checks rather than `&&` for Windows PowerShell 5.1 compatibility.)*

### Pre-Deploy Checks (Run in `01_WEBSITE_SOURCE`)
1. **Editorial grep checks** (must return no unintended matches; treat `360` and `teacher|student` hits as candidates to inspect):
   ```powershell
   # Single-line comma before and/or, X-Wall, and stress
   Get-ChildItem src, index.html -Recurse -File | Select-String -Pattern ",\s+(and|or)\b|X-Wall|\bstress"

   # Multiline comma before and/or across line breaks (lists file paths)
   Get-ChildItem src -Recurse -File -Include *.jsx | ForEach-Object { if ((Get-Content $_.FullName -Raw) -match ",\s+(and|or)\b") { $_.FullName } }

   # Case-sensitive STEM check
   Get-ChildItem src, index.html -Recurse -File | Select-String -Pattern "\bSTEM\b" -CaseSensitive

   # Unformatted 21st in JSX (excluding SEO.jsx)
   Get-ChildItem src -Recurse -File -Include *.jsx | Where-Object Name -ne 'SEO.jsx' | Select-String '21st'

   # 360 without degree symbol (expect URL/filename false positives)
   Get-ChildItem src, index.html -Recurse -File | Select-String -Pattern "\b360\b(?!$([char]0xB0))" -Encoding utf8

   # teacher/student candidates (excluding statutory MandatoryDisclosure.jsx)
   Get-ChildItem src -Recurse -File -Include *.jsx | Where-Object Name -ne 'MandatoryDisclosure.jsx' | Select-String -Pattern "teacher|student"
   ```
2. **ESLint & Production Build:**
   ```powershell
   npm run lint; if ($LASTEXITCODE -ne 0) { throw "Lint failed" }
   npm run build; if ($LASTEXITCODE -ne 0) { throw "Build failed" }
   ```

### Deploy to GitHub Pages (PowerShell)
```powershell
$ErrorActionPreference = "Stop"
$sourceDir = "D:\ayush bansal\WEBSITE\01_WEBSITE_SOURCE"
$deployDir = "D:\ayush bansal\WEBSITE\AHWS_Website_Click_And_Play v7"

if (-not (Test-Path "$sourceDir\dist\index.html") -or -not (Test-Path "$sourceDir\dist\assets")) {
  throw "Build output missing"
}

if (Test-Path "$deployDir\assets") {
  Remove-Item "$deployDir\assets" -Recurse -Force
}
Copy-Item "$sourceDir\dist\*" $deployDir -Recurse -Force
```
*(Limitation: files deleted from `public/` will remain in the deploy repo unless removed manually.)*

### Commit & Push
1. **Checkpoint — inspect and summarise changes first (do not stage yet):**
   ```powershell
   git -C "D:\ayush bansal\WEBSITE\01_WEBSITE_SOURCE" status -s
   git -C "D:\ayush bansal\WEBSITE\01_WEBSITE_SOURCE" diff --stat
   git -C "D:\ayush bansal\WEBSITE\AHWS_Website_Click_And_Play v7" status -s
   ```
2. **Stage, commit, and push (only after summarising and confirming push permission):**
   ```powershell
   git -C "D:\ayush bansal\WEBSITE\01_WEBSITE_SOURCE" add -A
   git -C "D:\ayush bansal\WEBSITE\01_WEBSITE_SOURCE" commit -m "<message>"
   git -C "D:\ayush bansal\WEBSITE\01_WEBSITE_SOURCE" push origin main

   git -C "D:\ayush bansal\WEBSITE\AHWS_Website_Click_And_Play v7" add -A
   git -C "D:\ayush bansal\WEBSITE\AHWS_Website_Click_And_Play v7" commit -m "Deploy: <message>"
   git -C "D:\ayush bansal\WEBSITE\AHWS_Website_Click_And_Play v7" push origin main
   ```
GitHub Pages typically rebuilds within 1–2 minutes (`Cache-Control: max-age=600`).

---

## 3. Safety Rules

- **Never force-push** (`git push --force` / `-f`).
- **Never commit** `node_modules/`, `.env`, `dist/` (in source repo), or any secrets/credentials.
- **Ask before pushing** to either `01_WEBSITE_SOURCE` or the live deploy repo (`AHWS_Website_Click_And_Play v7`) unless the user explicitly requested a push/deploy in the current task.

---

## 4. Editorial & Content Rules

1. **British English:** Use UK spellings (`personalised`, `customised`, `counsellor`, `counselling`, `programme`, `medallist`, `honour`, `behavioural`, `rigour`, `enrolment`, `enquire`/`enquiry`).
2. **No Comma Before `and` / `or`:** Remove all commas before `and` or `or` in prose.
3. **No Unnecessary Dashes in Prose:** Avoid `—` (em-dashes) and spaced `-` inside sentences; use commas, colons, or parentheses instead. Keep `inquiry based` without a hyphen. *(Review manually on every changed file.)*
   - **Exemptions:** Date ranges (`2027–28` using en-dash), class/grade ranges (`Nursery - II`, `Class III - X`, `Class XI - XII`), and addresses (`SD - QD Block`, `Delhi - 110034`).
4. **No `stress` Wording:** Never use `\bstress` words (`stress`, `stressed`, `stressful`) anywhere on the site.
5. **Required Terminology** *(review manually on every changed file)*:
   - Use **educator / educators** instead of `teacher / teachers`, and **learner / learners / children** instead of `student / students` in user-facing copy (keep internal code identifiers, image file paths, `STAR` acronym, `Teacher's Day Celebration`, `PTM`, and CBSE statutory `MandatoryDisclosure.jsx` table labels unchanged).
   - Use **STEAM** (never `STEM`).
   - Use **Edutainment Wall** (never `X-Wall`).
   - Use **Visual & Performing Arts** (not just `Performing Arts`).
   - Use **5C skills**: `Critical Thinking, Creativity, Collaboration, Communication and Citizenship`.
   - Use **360°** with the degree symbol (`360° App Login`, `360° Mobile App`).
   - Use `21<sup>st</sup>` superscript in all JSX headings and body text (e.g., `21<sup>st</sup> Century Competencies (The 5 C's Framework)`). Plain-text `<meta>`/`<title>` strings in `SEO.jsx` use `21st`.
6. **Verbatim Exceptions & Casing:**
   - Avoid random mid-sentence Title Case.
   - Hero `<h1>` in `Home.jsx` is **intentionally verbatim** per user request: `"Choosing the right school is one of the most important decision"` — do not auto-correct `decision` to `decisions`.

---

## 5. Key Design Decisions

- **Home (`src/pages/Home.jsx`):**
  - `Experience AHWS Firsthand`: Card order must stay **Our Vision → Our Mission → Our Values**.
  - `Why Join Academic Heights World School?` & `UNIQUENESS DEFINED`: Intentionally converted to static cards (no 3D flip buttons, no back-face photos).
- **About (`src/pages/About.jsx`):**
  - `Why Choose AHWS?`: Intentionally converted to static cards with `✦` bullets directly below descriptions.
- **Beyond Curriculum (`src/pages/BeyondCurriculum.jsx`):**
  - `Our Distinguished Faculty`: Stats strip was intentionally removed; keep only the paragraph.
- **SEO (`index.html`, `src/components/SEO.jsx`):** Open Graph and Twitter tags point to `https://ayushahws-stack.github.io/ahws_WEBSITE-/`.

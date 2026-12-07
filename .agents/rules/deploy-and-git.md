# AHWS Website — Antigravity Deploy & Git Rules

## Role Split
- **Claude Code** handles code/content edits in `D:\ayush bansal\WEBSITE\01_WEBSITE_SOURCE` and runs `npm run lint` + `npm run build`.
- **Antigravity** handles deploying `dist\*` to `"D:\ayush bansal\WEBSITE\AHWS_Website_Click_And_Play v7"`, committing/pushing both repositories, and updating `02_HANDOVER_DOCS` (reference/handover docs only).

## Preconditions Before Deploying or Pushing
1. Confirm `npm run lint` (0 errors, 0 warnings) and `npm run build` pass in `01_WEBSITE_SOURCE`:
   ```powershell
   Set-Location "D:\ayush bansal\WEBSITE\01_WEBSITE_SOURCE"
   npm run lint; if ($LASTEXITCODE -ne 0) { throw "Lint failed" }
   npm run build; if ($LASTEXITCODE -ne 0) { throw "Build failed" }
   ```
2. Deploy `dist\*` to `"D:\ayush bansal\WEBSITE\AHWS_Website_Click_And_Play v7"`:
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

## Git Safety Rules
- **Never force-push** (`git push --force` / `-f`).
- **Never commit** `node_modules/`, `.env`, `.env.*`, or `dist/` (in `01_WEBSITE_SOURCE`).
- **Checkpoint first:** Always run `git -C "<repo>" status -s` and `git -C "<repo>" diff --stat` and summarise the diff before staging/committing.
- **Stop if a push is rejected** — do not force-push or overwrite remote history; report the rejection to the user.

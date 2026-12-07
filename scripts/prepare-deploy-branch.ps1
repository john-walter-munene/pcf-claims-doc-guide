# Deploys from the `deploy` branch to GitHub Pages.
#
# Flow: work on `main`, then fast-forward/push `deploy` (or run `git merge main`
# on `deploy`) to publish. Pushing to `deploy` triggers the build + deploy job.

param(
  [string]$Remote = "origin",
  [switch]$Push
)

$ErrorActionPreference = "Stop"

git rev-parse --verify --quiet main | Out-Null
if ($LASTEXITCODE -ne 0) {
  Write-Error "main has no commits yet. Commit first."
}

if (git branch --list deploy) {
  git checkout deploy
  git merge --ff-only main
} else {
  git checkout -b deploy main
}

git checkout main

if ($Push) {
  git push -u $Remote main
  git push -u $Remote deploy
}

Write-Host "deploy branch is ready. Push it to publish: git push origin deploy"

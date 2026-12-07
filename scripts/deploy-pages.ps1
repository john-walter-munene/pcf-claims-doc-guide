# Deploy the static site to GitHub Pages by publishing the built `out/`
# folder to the `gh-pages` branch. No GitHub Actions involved.
#
# GitHub Pages must be set to:  Settings > Pages > Source: Deploy from a branch
#                               Branch: gh-pages   Folder: / (root)
#
# Usage:  powershell -NoProfile -ExecutionPolicy Bypass -File scripts/deploy-pages.ps1

param(
  [string]$Remote = "origin",
  [string]$Branch = "gh-pages"
)

$ErrorActionPreference = "Stop"

# The Pages URL is https://<user>.github.io/<repo>/, so the app needs that
# basePath. next.config.mjs reads REPO_NAME and only applies it in production.
$repoUrl = (& git config --get remote.$Remote.url) -replace '\.git$', ''
$slug = ($repoUrl -split 'github\.com[:/]')[-1]
$parts = $slug -split '/'
$repo = $parts[-1]
$pagesUrl = if ($parts.Count -eq 2) { "https://$($parts[0]).github.io/$($parts[1])/" } else { "$repoUrl" }
$root = Split-Path -Parent $PSScriptRoot

Push-Location $root
try {
  Write-Host "Building static site (basePath /$repo)..."
  $env:REPO_NAME = $repo
  $env:NODE_ENV = "production"
  & npm run build
  if ($LASTEXITCODE -ne 0) { throw "Build failed." }

  # Without this, GitHub Pages' Jekyll step drops the _next folder.
  New-Item -ItemType File -Path (Join-Path $root "out/.nojekyll") -Force | Out-Null

  $tmp = Join-Path ([System.IO.Path]::GetTempPath()) "ghpages-$repo"
  if (Test-Path $tmp) { Remove-Item -Recurse -Force $tmp }
  # Stale worktree records from an interrupted run would block `worktree add`.
  & git worktree prune

  Write-Host "Publishing out/ to $Branch..."
  & git worktree add --detach $tmp
  if ($LASTEXITCODE -ne 0) { throw "Could not create temporary worktree." }

  Push-Location $tmp
  try {
    # Start from a clean, history-less branch. --orphan fails if the local branch
    # already exists, so delete it first (the remote history is replaced on push).
    $tmpBranch = "$Branch-publish-$(Get-Random)"
    & git checkout --orphan $tmpBranch
    if ($LASTEXITCODE -ne 0) { throw "Could not create the orphan branch." }
    & git rm -rf . --quiet

    # Copy the CONTENTS of out/, not the folder itself.
    Copy-Item -Path (Join-Path $root "out\*") -Destination $tmp -Recurse -Force

    & git add -A
    if ($LASTEXITCODE -ne 0) { throw "git add failed." }

    $staged = & git diff --cached --name-only
    if (-not $staged) { throw "Nothing to publish: out/ is empty." }

    & git commit -q -m "deploy: publish static site"
    if ($LASTEXITCODE -ne 0) { throw "Commit failed." }

    & git push -f $Remote "HEAD:refs/heads/$Branch"
    if ($LASTEXITCODE -ne 0) { throw "Push failed." }
  }
  finally { Pop-Location }

  & git worktree remove $tmp --force
  Write-Host "Published to $Branch. GitHub Pages will update in a minute or two."
  Write-Host "Live: $pagesUrl"
}
finally { Pop-Location }

# PCF Claims Document Guide

Static Next.js guide that helps claimants prepare supporting documents before using the PCF Claims Portal.

## Deployments

- Live site: https://john-walter-munene.github.io/pcf-claims-doc-guide/
- Published from the `gh-pages` branch (GitHub Pages "Deploy from a branch"), no Actions involved

## Local setup

    npm install
    npm run dev      # http://localhost:3000
    npm run build    # static output in ./out

This guide is informational. Confirm requirements with PCF.

To preview exactly what GitHub Pages serves (basePath included):

    $env:REPO_NAME='pcf-claims-doc-guide'; $env:NODE_ENV='production'; npm run build

## Deploy

Build the static site and publish it to `gh-pages`:

    powershell -NoProfile -ExecutionPolicy Bypass -File scripts/deploy-pages.ps1

GitHub Pages settings for this repo:

- Source: **Deploy from a branch**
- Branch: **`gh-pages`**, folder **`/ (root)`**

The script adds `out/.nojekyll` so Jekyll does not strip the `_next` folder.

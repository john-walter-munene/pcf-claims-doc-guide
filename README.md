# PCF Claims Document Guide

Static Next.js guide that helps claimants prepare supporting documents before using the PCF Claims Portal.

## Deployments

- Live site: https://john-walter-munene.github.io/pcf-claims-doc-guide/
- Deployment branch: `deploy` (pushes to `deploy` or `main` trigger the GitHub Actions build)

## Local setup

    npm install
    npm run dev      # http://localhost:3000
    npm run build    # static output in ./out

This guide is informational. Confirm requirements with PCF.

To preview exactly what GitHub Pages serves (basePath included):

    $env:REPO_NAME='pcf-claims-doc-guide'; $env:NODE_ENV='production'; npm run build

## Branches

- `main`: development
- `deploy`: fast-forwarded from `main`; every push publishes the site

Create or refresh the deploy branch from `main`:

    powershell -NoProfile -ExecutionPolicy Bypass -File scripts/prepare-deploy-branch.ps1

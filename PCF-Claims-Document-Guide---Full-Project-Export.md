# PCF Claims Document Guide: Full Project

**Suggested repository name:** `pcf-claims-doc-guide` (short, descriptive, and matches the site's purpose). Alternatives: `pcf-claims-guide`, `pcf-claims-prep`.

## Folder structure

```
pcf-claims-doc-guide/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── app/
│   ├── documents/
│   │   └── page.js
│   ├── globals.css
│   ├── layout.js
│   └── page.js
├── data/
│   └── documents.js
├── .gitignore
├── README.md
├── next.config.mjs
└── package.json
```

## Setup

1. Create the folders above and paste each file below into its path.
2. Run `npm install`, then `npm run dev` to preview at http://localhost:3000.
3. Run `npm run build`. The static site is written to `out/`.
4. Create a GitHub repo named `pcf-claims-doc-guide`, push the code, and enable Pages with **Settings > Pages > Source: GitHub Actions**.

---

### `package.json`

```json
{
  "name": "pcf-claims-doc-guide",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  },
  "dependencies": {
    "next": "14.2.5",
    "react": "18.3.1",
    "react-dom": "18.3.1"
  }
}
```

### `next.config.mjs`

```js
/** @type {import('next').NextConfig} */
const repo = process.env.REPO_NAME || '';
const isProd = process.env.NODE_ENV === 'production';

const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: isProd && repo ? `/${repo}` : '',
};

export default nextConfig;
```

### `.gitignore`

```
node_modules/
.next/
out/
.DS_Store
```

### `README.md`

```markdown
# PCF Claims Document Guide

A two-page guide that helps people prepare supporting documents before logging in to the Policyholders Compensation Fund (PCF) Claims Portal.

- Claims portal: https://cms.pcf.go.ke/
- Official site: https://www.pcf.go.ke/

## Develop

    npm install
    npm run dev

## Build

    npm run build

The static site is written to `out/`. This guide is informational. Confirm requirements with PCF.
```

### `.github/workflows/deploy.yml`

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    env:
      REPO_NAME: ${{ github.event.repository.name }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./out

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

---

### `app/globals.css`

```css
:root {
  /* Placeholder brand colours. Replace with PCF official values. */
  --brand: #0b5d3b;
  --brand-dark: #07412a;
  --accent: #f2a900;
  --text: #1f2933;
  --muted: #5b6770;
  --bg: #ffffff;
  --panel: #f4f7f5;
  --border: #d9e2dd;
}

* { box-sizing: border-box; }

body {
  margin: 0;
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  color: var(--text);
  background: var(--bg);
  line-height: 1.6;
}

header, footer { background: var(--brand); color: #fff; padding: 1rem 1.5rem; }
header nav { max-width: 960px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 1.25rem; }
header a, footer a { color: #fff; }
nav a { font-weight: 600; text-decoration: none; }
nav a:hover { text-decoration: underline; }
footer p { max-width: 960px; margin: 0 auto; }

main { max-width: 960px; margin: 0 auto; padding: 2rem 1.5rem; }
h1 { color: var(--brand-dark); }
h2 { color: var(--brand); margin-top: 2rem; }

.btn {
  display: inline-block;
  background: var(--accent);
  color: #1f1f1f;
  padding: .75rem 1.4rem;
  border-radius: 6px;
  font-weight: 700;
  text-decoration: none;
  margin-right: .75rem;
  margin-top: .5rem;
}

.card { background: var(--panel); border: 1px solid var(--border); border-radius: 8px; padding: 1.25rem; margin: 1rem 0; }
.note { border-left: 4px solid var(--accent); padding: .5rem 1rem; background: #fff8e1; margin: 1rem 0; }

table { width: 100%; border-collapse: collapse; margin-top: 1rem; }
th, td { text-align: left; padding: .6rem; border-bottom: 1px solid var(--border); vertical-align: top; }
th { background: var(--brand); color: #fff; }

.doc-list { display: flex; align-items: flex-start; gap: .5rem; cursor: pointer; }
.doc-list input { margin-top: .35rem; }

.progress { font-weight: 600; color: var(--brand-dark); }

@media (max-width: 640px) {
  th, td { font-size: .9rem; }
  .btn { display: block; text-align: center; margin-right: 0; }
}
```

### `app/layout.js`

```js
import Link from 'next/link';
import './globals.css';

export const metadata = {
  metadataBase: new URL('https://YOUR-USERNAME.github.io/pcf-claims-doc-guide/'),
  title: {
    default: 'Claims Document Guide | Policyholders Compensation Fund',
    template: '%s | PCF Claims Guide',
  },
  description:
    'Prepare the supporting documents you need before lodging a claim with the Policyholders Compensation Fund (PCF).',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-KE">
      <body>
        <header>
          <nav aria-label="Main">
            <Link href="/">Start here</Link>
            <Link href="/documents/">Documents checklist</Link>
            <a href="https://cms.pcf.go.ke/">Claims Portal</a>
            <a href="https://www.pcf.go.ke/">Official PCF site</a>
          </nav>
        </header>

        {children}

        <footer>
          <p>
            KWFT Center, 6th Floor, Masaba Road, Upper Hill, Nairobi. Mon to Fri, 8:00 to 17:00.<br />
            &copy; {new Date().getFullYear()} Policyholders Compensation Fund. This guide is informational. Confirm requirements with PCF.
          </p>
        </footer>
      </body>
    </html>
  );
}
```

### `app/page.js`

```js
import Link from 'next/link';

export const metadata = {
  title: 'Start here',
  description:
    'Who can claim, the deadline, and how to prepare before you log in to the PCF Claims Portal.',
};

export default function HomePage() {
  return (
    <main>
      <h1>Before you lodge a claim with PCF</h1>
      <p>
        The Policyholders Compensation Fund (PCF) compensates eligible policyholders and claimants in line with its statutory mandate. Claims must be lodged through the Claims Management System (CMS). You do not need to present documents in person.
      </p>

      <div className="card">
        <h2>Key points</h2>
        <ul>
          <li><strong>Who can claim:</strong> a policyholder, beneficiary, third-party claimant or estate representative.</li>
          <li><strong>Deadline:</strong> submit within two years of the public notice on commencement of compensation.</li>
          <li><strong>Compensation limit:</strong> up to Kes. 500,000 per eligible claim, paid as a lump sum.</li>
          <li><strong>Save progress:</strong> you can save an incomplete claim and return later, but make sure the final application is submitted.</li>
          <li><strong>No duplicate accounts:</strong> if you are already registered, use login or password reset.</li>
        </ul>
      </div>

      <div className="note">
        <p>
          <strong>Not eligible under PCF?</strong> PCF compensates only claims against insurers under Statutory Management or whose licences have been cancelled. Complaints about licensed insurers go to the Insurance Regulatory Authority (IRA).
        </p>
      </div>

      <h2>Next steps</h2>
      <p>Check which documents apply to your claim, then log in to the portal.</p>
      <p>
        <Link className="btn" href="/documents/">View the documents checklist</Link>
        <a className="btn" href="https://cms.pcf.go.ke/">Go to the Claims Portal</a>
      </p>
    </main>
  );
}
```

### `data/documents.js`

```js
// Source: PCF "Claims Supporting Documents: Instances and Circumstances of Requirement".
// Add or edit entries here; the checklist page updates automatically.

export const categories = [
  {
    id: 'general',
    name: 'General Insurance Business',
    documents: [
      { name: 'National ID/Passport', when: 'Required for individual claimants to verify identity and establish the rightful claimant or beneficiary.' },
      { name: 'Certificate of Incorporation', when: 'Required where the policyholder or claimant is a company or other incorporated entity.' },
      { name: 'KRA PIN Certificate', when: 'Required for claimant identification and statutory tax compliance during payment processing.' },
      { name: 'Insurance Policy/Certificate', when: 'Required to establish the insurance contract, insured risks, policy period and applicable coverage.' },
      { name: 'Duly Completed Claim Form', when: "Required where the insurer's claim form was completed to notify and substantiate the loss before statutory management." },
      { name: 'Police Abstract', when: 'Required for motor accidents, theft, burglary, road accidents, criminal incidents and other police-reported circumstances.' },
      { name: 'Court Judgment/Decree', when: 'Required where liability has been determined by a competent court and compensation is claimed under the judgment or decree.' },
      { name: 'Medical Reports', when: 'Required for bodily injury claims to establish the nature, extent, treatment and consequences of injuries.' },
      { name: 'Treatment Records', when: 'Required to substantiate medical treatment received and the extent of injuries from the insured event.' },
      { name: 'Death Certificate', when: 'Required where the claim arises from the death of an insured person or third party.' },
      { name: 'Birth Certificate', when: 'Required to establish the identity, age and relationship of a minor claimant or beneficiary.' },
      { name: 'Letters of Administration/Grant of Probate', when: 'Required where compensation is payable to the estate through a legally appointed personal representative.' },
      { name: 'Discharge Voucher', when: 'Required where the claimant has accepted an assessed or agreed settlement and must discharge the insurer from liability.' },
      { name: 'Bank Details/Bank Confirmation', when: "Required to verify the claimant's bank account and facilitate payment to the rightful beneficiary." },
      { name: 'Motor Vehicle Assessment Report', when: 'Required for motor comprehensive claims to establish damage, repair costs or pre-accident value.' },
      { name: 'Repair Invoices/Receipts', when: 'Required where repairs have been undertaken and the claimant seeks reimbursement or substantiation of costs.' },
      { name: 'Proof of Payment', when: 'Required where the claimant has already settled repair, medical or other covered expenses and seeks reimbursement.' },
      { name: 'Loss Adjuster\'s Report', when: 'Required for fire, burglary, theft and other property claims to establish the cause, extent and value of the loss.' },
      { name: 'Valuation Report', when: 'Required where the value of insured property, damaged assets or the extent of the loss needs independent assessment.' },
      { name: 'Photographs', when: 'Required to provide visual evidence of damaged property, accident scenes, destroyed assets or other physical losses.' },
      { name: 'Fire Brigade Report', when: 'Required where a fire has occurred and verification of its occurrence, cause or extent is necessary.' },
      { name: 'Police Investigation Report', when: 'Required where further investigation is needed into theft, burglary, fraud or other reported incidents.' },
      { name: 'Proof of Ownership', when: 'Required to establish ownership or insurable interest in the property, vehicle, cargo or other insured assets.' },
      { name: 'Inventory of Stolen/Damaged Items', when: 'Required for burglary, theft and property claims to identify the items lost or damaged and their values.' },
      { name: "Employer's Incident Report", when: "Required for work-related accidents to establish the circumstances, date and place of the employee's injury." },
      { name: 'DOSH Accident Report', when: 'Required where an occupational accident or injury is reportable under workplace safety requirements.' },
      { name: 'Employment Records', when: 'Required to establish the employment relationship between the injured employee and the employer.' },
      { name: 'Wage Records/Payroll', when: 'Required where compensation or benefits depend on the employee\'s earnings before the accident.' },
      { name: 'Settlement Agreement', when: 'Required where the claim was resolved through an amicable settlement rather than a court judgment.' },
      { name: 'Incident Report', when: 'Required for public liability, professional indemnity and other claims involving alleged negligence, injury or property damage.' },
      { name: "Surveyor's Report", when: 'Required for marine and aviation claims to establish the circumstances, cause and extent of cargo, vessel or aircraft losses.' },
      { name: 'Cargo Manifest/Airway Bill/Bill of Lading', when: 'Required for marine and aviation claims to establish the existence, ownership, quantity and movement of insured cargo.' },
      { name: "Engineer's Assessment/Technical Inspection Report", when: 'Required for engineering claims involving machinery breakdown, construction defects, equipment failure or technical damage.' },
      { name: 'Repair/Replacement Quotations', when: 'Required where the cost of repairing or replacing damaged machinery, equipment or structures needs verification.' },
      { name: 'Claim Notification', when: 'Required for professional indemnity claims to establish when the alleged negligence, error or omission was reported to the insurer.' },
      { name: 'Professional Engagement Documents', when: 'Required to establish the contractual relationship between the professional and the client and the scope of services.' },
      { name: 'Evidence of Alleged Negligence', when: 'Required to demonstrate the alleged professional error, omission, breach of duty or wrongful conduct giving rise to the claim.' },
      { name: 'Cashbook/Financial Records', when: 'Required for money insurance claims to establish the amount of cash held, lost or stolen at the time of the incident.' },
      { name: 'Bank Reconciliation Statements', when: 'Required where verification of missing funds, cash shortages or financial discrepancies is necessary.' },
      { name: 'Cash-in-Transit Records', when: 'Required for claims involving loss of money while being transported between designated locations.' },
    ],
  },
  {
    id: 'life',
    name: 'Long-Term Insurance (Life Assurance)',
    documents: [
      { name: 'National ID/Passport', when: 'Required to verify the identity of the policyholder, insured person, beneficiary or claimant.' },
      { name: 'KRA PIN Certificate', when: 'Required for claimant identification and payment processing.' },
      { name: 'Insurance Policy/Policy Schedule', when: 'Required to establish policy ownership, sum assured, benefits, maturity date and applicable terms.' },
      { name: 'Death Certificate', when: 'Required where the claim arises from the death of the insured person or policyholder.' },
      { name: 'Medical Reports', when: 'Required where death or disability claims need medical evidence of the cause, nature or extent of the condition.' },
      { name: 'Nomination/Beneficiary Form', when: 'Required to establish the person nominated by the policyholder to receive benefits.' },
      { name: 'Letters of Administration/Grant of Probate', when: 'Required where benefits are payable to the estate of a deceased policyholder through a legal representative.' },
      { name: "Employer's Confirmation of Membership", when: 'Required for group life claims to confirm the deceased employee was covered at the time of death.' },
      { name: 'Employee Records', when: 'Required to establish employment status, membership in the group scheme and eligibility for cover.' },
      { name: 'Maturity Notice', when: 'Required where an education, endowment or other life policy has reached its maturity date and payment is due.' },
      { name: 'Birth Certificate', when: 'Required where a child is the beneficiary under an education policy or where age and relationship must be verified.' },
      { name: 'Proof of Beneficiary Entitlement', when: 'Required where entitlement to maturity proceeds or other policy benefits needs to be established.' },
      { name: 'Annuity Contract', when: 'Required to establish the annuitant\'s entitlement, payment terms and applicable benefits.' },
      { name: 'Survival Certificate', when: 'Required where the annuity contract requires confirmation that the annuitant is alive before periodic payments.' },
      { name: 'Loan Agreement', when: 'Required for credit life claims to establish the loan facility associated with the cover.' },
      { name: 'Outstanding Loan Statement', when: 'Required to establish the outstanding loan balance at the time of death, disability or other insured event.' },
      { name: "Lender's Confirmation", when: 'Required to verify the loan balance, loan status and the lender\'s interest in the credit life benefit.' },
    ],
  },
  {
    id: 'medical',
    name: 'Medical and Health Insurance',
    documents: [
      { name: 'National ID/Passport', when: 'Required to verify the identity of the insured member, principal policyholder or claimant.' },
      { name: 'KRA PIN Certificate', when: 'Required for claimant identification and payment processing.' },
      { name: 'Insurance Policy/Medical Membership Card', when: 'Required to establish medical cover, membership, applicable benefits and coverage period.' },
      { name: "Employer's Confirmation of Membership", when: 'Required for group medical claims to confirm the claimant was an eligible employee or registered dependant.' },
      { name: 'Medical Reports', when: 'Required to establish the diagnosis, condition, treatment administered and clinical justification.' },
      { name: 'Specialist Medical Reports', when: 'Required for complex conditions, specialist treatment and critical illness claims needing expert confirmation.' },
      { name: 'Treatment Records', when: 'Required to demonstrate the medical services, procedures and treatment received.' },
      { name: 'Hospital Invoices/Bills', when: 'Required to substantiate the cost of inpatient or outpatient medical services.' },
      { name: 'Receipts', when: 'Required where the claimant has already paid medical expenses and seeks reimbursement.' },
      { name: 'Proof of Payment', when: 'Required to establish that the claimant personally settled the medical expenses being reimbursed.' },
      { name: 'Discharge Summary', when: 'Required for inpatient claims to establish admission and discharge dates, diagnosis and treatment.' },
      { name: 'Prescription/Medication Records', when: 'Required where claims involve prescribed medicines and verification of pharmaceutical expenses.' },
      { name: 'Diagnostic Test Results', when: 'Required to confirm diagnoses, including laboratory investigations, imaging and other clinical tests.' },
      { name: 'Confirmation of Diagnosis', when: 'Required for critical illness claims to establish that the condition is covered under the policy.' },
    ],
  },
];
```

### `app/documents/page.js`

```js
import { categories } from '../../data/documents';

export const metadata = {
  title: 'Claims documents checklist',
  description:
    'Supporting documents PCF may require for general, life and medical insurance claims, with when each is needed.',
};

export default function DocumentsPage() {
  return (
    <main>
      <h1>Claims supporting documents checklist</h1>
      <p>
        Find your insurance category, then prepare the documents that apply to your situation. Requirements depend on your claim, so confirm with PCF if unsure.
      </p>

      {categories.map((cat) => (
        <section key={cat.id} aria-labelledby={cat.id}>
          <h2 id={cat.id}>{cat.name}</h2>
          <table>
            <thead>
              <tr>
                <th scope="col">Supporting document</th>
                <th scope="col">When it is required</th>
              </tr>
            </thead>
            <tbody>
              {cat.documents.map((d) => (
                <tr key={`${cat.id}-${d.name}`}>
                  <td>
                    <label className="doc-list">
                      <input type="checkbox" />
                      <span>{d.name}</span>
                    </label>
                  </td>
                  <td>{d.when}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}

      <div className="card">
        <h2>Before you log in</h2>
        <ul>
          <li>Scan or photograph each document clearly and keep the originals.</li>
          <li>Save progress in the portal if you need time, and make sure the final application is submitted.</li>
          <li>If your ID or account is already registered, use login or password reset instead of creating a new account.</li>
          <li>If you do not receive a verification email or OTP, check your spam folder and confirm your email address.</li>
        </ul>
        <a className="btn" href="https://cms.pcf.go.ke/">Log in to the Claims Portal</a>
      </div>
    </main>
  );
}
```

---

## Before publishing

- Replace `YOUR-USERNAME` in `app/layout.js` with your GitHub username.
- Replace the placeholder colours in `app/globals.css` with PCF's official brand values.
- If you use a custom domain, remove the `basePath` logic in `next.config.mjs` and set `metadataBase` to that domain.
- Note: the checklist is informational. The official PCF site lists the Claims Portal under "To Claims Portal: Click here", which matches cms.pcf.go.ke.

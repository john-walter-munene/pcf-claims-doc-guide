import Link from 'next/link';

export const metadata = {
  title: 'Start here',
  description:
    'Who can claim, the deadline, and how to prepare before you log in to the PCF Claims Portal.',
};

export default function HomePage() {
  return (
    <main>
      <p className="kicker">Compensation portal · preparation guide</p>
      <h1>Before you lodge a claim with PCF</h1>
      <p>
        The Policyholders Compensation Fund (PCF) compensates eligible policyholders and claimants in line with its statutory mandate. Claims must be lodged through the Claims Management System (CMS). You do not need to present documents in person.
      </p>

      <ul className="benefits">
        <li>
          <strong>Prepare first</strong>
          <span>Gather the documents that apply to your claim before you log in.</span>
        </li>
        <li>
          <strong>One secure account</strong>
          <span>Sign in with your ID number — no duplicate accounts needed.</span>
        </li>
        <li>
          <strong>Support when needed</strong>
          <span>Reach the PCF team if a document is unclear or missing.</span>
        </li>
      </ul>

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

      <section>
        <h2>Next steps</h2>
        <p>Check which documents apply to your claim, then log in to the portal.</p>
        <div className="actions">
          <Link className="btn" href="/documents/">View the documents checklist</Link>
          <a className="btn secondary" href="https://cms.pcf.go.ke/">Go to the Claims Portal</a>
        </div>
      </section>
    </main>
  );
}

import { categories } from '../../data/documents';
import Checklist from './Checklist';

export const metadata = {
  title: 'Claims documents checklist',
  description:
    'Supporting documents PCF may require for general, life and medical insurance claims, with when each is needed.',
};

export default function DocumentsPage() {
  return (
    <main>
      <p className="kicker">Claims portal · supporting documents</p>
      <h1>Claims supporting documents checklist</h1>
      <p>
        Find your insurance category, then prepare the documents that apply to your situation. Requirements depend on your claim, so confirm with PCF if unsure.
      </p>

      <Checklist categories={categories} />

      <div className="card">
        <h2>Before you log in</h2>
        <ul>
          <li>Scan or photograph each document clearly and keep the originals.</li>
          <li>Save progress in the portal if you need time, and make sure the final application is submitted.</li>
          <li>If your ID or account is already registered, use login or password reset instead of creating a new account.</li>
          <li>If you do not receive a verification email or OTP, check your spam folder and confirm your email address.</li>
        </ul>
        <div className="actions">
          <a className="btn" href="https://cms.pcf.go.ke/">Log in to the Claims Portal</a>
        </div>
      </div>
    </main>
  );
}

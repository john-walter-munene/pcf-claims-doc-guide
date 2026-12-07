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

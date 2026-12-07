import Link from 'next/link';
import './globals.css';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const metadata = {
  metadataBase: new URL('https://john-walter-munene.github.io/pcf-claims-doc-guide/'),
  title: {
    default: 'Claims Document Guide | Policyholders Compensation Fund',
    template: '%s | PCF Claims Guide',
  },
  description:
    'Prepare the supporting documents you need before lodging a claim with the Policyholders Compensation Fund (PCF).',
  icons: { icon: `${basePath}/favicon.ico` },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-KE">
      <body>
        <header>
          <div className="header-inner">
            <Link className="brand" href="/">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${basePath}/pcf-logo.png`} alt="Policyholders Compensation Fund" width="230" height="52" />
              <span className="brand-text">
                <strong>Claims Document Guide</strong>
                <span>Before you log in</span>
              </span>
            </Link>
            <nav aria-label="Main">
              <Link href="/">Start here</Link>
              <Link href="/documents/">Documents checklist</Link>
              <a href="https://www.pcf.go.ke/">Official PCF site</a>
              <a href="https://cms.pcf.go.ke/">Claims Portal</a>
            </nav>
          </div>
        </header>

        {children}

        <footer>
          <p>
            <strong>Independent guide</strong> — not an official PCF site and not maintained by the Fund.
            Confirm requirements with PCF before lodging a claim.<br />
            KWFT Center, 6th Floor, Masaba Road, Upper Hill, Nairobi. Mon to Fri, 8:00 to 17:00.
          </p>
        </footer>
      </body>
    </html>
  );
}

import Link from 'next/link';
import './globals.css';

export const metadata = {
  metadataBase: new URL('https://john-walter-munene.github.io/pcf-claims-doc-guide/'),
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

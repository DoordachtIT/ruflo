import type { Metadata } from 'next'
import Link from 'next/link'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Online Cursus Ervaringen | Eerlijke Reviews',
    template: '%s | Online Cursus Ervaringen',
  },
  description:
    'Onafhankelijke en eerlijke reviews van Nederlandse online cursussen. Vergelijk cursussen op het gebied van beleggen, marketing, fotografie, webdesign en meer — zodat jij de juiste keuze maakt.',
  metadataBase: new URL('https://www.onlinecursuservaringen.nl'),
  openGraph: {
    siteName: 'Online Cursus Ervaringen',
    locale: 'nl_NL',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="nl">
      <body className="min-h-screen flex flex-col bg-gray-50">
        {/* Navigation */}
        <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
          <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              {/* Logo */}
              <Link
                href="/"
                className="flex items-center gap-2.5 group"
                aria-label="Online Cursus Ervaringen - Home"
              >
                <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center text-white font-bold text-sm flex-shrink-0 group-hover:bg-green-700 transition-colors">
                  OCE
                </div>
                <div className="hidden sm:block">
                  <span className="font-bold text-gray-900 text-sm leading-tight block group-hover:text-green-700 transition-colors">
                    Online Cursus
                  </span>
                  <span className="font-bold text-green-600 text-sm leading-tight block group-hover:text-green-700 transition-colors">
                    Ervaringen
                  </span>
                </div>
              </Link>

              {/* Nav links */}
              <div className="flex items-center gap-1 sm:gap-2">
                <Link
                  href="/"
                  className="px-3 py-2 text-sm font-medium text-gray-600 hover:text-green-700 hover:bg-green-50 rounded-md transition-colors"
                >
                  Home
                </Link>
                <Link
                  href="/#alle-reviews"
                  className="px-3 py-2 text-sm font-medium text-gray-600 hover:text-green-700 hover:bg-green-50 rounded-md transition-colors"
                >
                  Alle Reviews
                </Link>
                <Link
                  href="/#categorieen"
                  className="px-3 py-2 text-sm font-medium text-gray-600 hover:text-green-700 hover:bg-green-50 rounded-md transition-colors hidden sm:block"
                >
                  Categorieën
                </Link>
              </div>
            </div>
          </nav>
        </header>

        {/* Main content */}
        <main className="flex-1">{children}</main>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 mt-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              {/* Brand */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-7 h-7 bg-green-600 rounded-md flex items-center justify-center text-white font-bold text-xs">
                    OCE
                  </div>
                  <span className="font-bold text-gray-900">
                    Online Cursus Ervaringen
                  </span>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Onafhankelijke reviews van Nederlandse online cursussen.
                  Wij helpen je de juiste cursus te kiezen.
                </p>
              </div>

              {/* Quick links */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3 text-sm">
                  Navigatie
                </h3>
                <ul className="space-y-2">
                  <li>
                    <Link
                      href="/"
                      className="text-sm text-gray-600 hover:text-green-700 transition-colors"
                    >
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#alle-reviews"
                      className="text-sm text-gray-600 hover:text-green-700 transition-colors"
                    >
                      Alle Reviews
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#categorieen"
                      className="text-sm text-gray-600 hover:text-green-700 transition-colors"
                    >
                      Categorieën
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Legal */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3 text-sm">
                  Informatie
                </h3>
                <ul className="space-y-2">
                  <li>
                    <span className="text-sm text-gray-600">
                      www.onlinecursuservaringen.nl
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Affiliate disclaimer */}
            <div className="border-t border-gray-100 pt-6">
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-4">
                <p className="text-xs text-amber-800 leading-relaxed">
                  <span className="font-semibold">Affiliate disclaimer:</span>{' '}
                  Deze website bevat affiliate links. Als je via onze links een
                  cursus koopt, ontvangen wij een commissie zonder extra kosten
                  voor jou. Onze reviews zijn altijd onafhankelijk en eerlijk —
                  we reviewen alleen cursussen die we zelf hebben gevolgd of
                  uitgebreid hebben onderzocht.
                </p>
              </div>
              <p className="text-xs text-gray-400 text-center">
                © {new Date().getFullYear()} Online Cursus Ervaringen. Alle
                rechten voorbehouden.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}

'use client'

import { useState, useMemo } from 'react'
import ReviewCard from '@/components/ReviewCard'
import { reviews, getFeaturedReviews, getCategories } from '@/data/reviews'

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState<string>('Alles')
  const featuredReviews = getFeaturedReviews()
  const categories = ['Alles', ...getCategories()]

  const filteredReviews = useMemo(() => {
    if (activeCategory === 'Alles') return reviews
    return reviews.filter((r) => r.category === activeCategory)
  }, [activeCategory])

  return (
    <>
      {/* Hero section */}
      <section className="bg-gradient-to-br from-green-700 via-green-600 to-emerald-500 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-yellow-300 rounded-full animate-pulse"></span>
              100% onafhankelijke beoordelingen
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-5">
              Eerlijke Reviews van{' '}
              <span className="text-yellow-300">Online Cursussen</span>
            </h1>

            <p className="text-lg sm:text-xl text-green-100 leading-relaxed mb-8 max-w-2xl">
              Wij beoordelen Nederlandse online cursussen eerlijk en
              onafhankelijk. Lees onze reviews voordat je investeert, zodat
              je precies weet wat je kunt verwachten.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#alle-reviews"
                className="inline-flex items-center gap-2 bg-white text-green-700 hover:bg-green-50 font-semibold px-6 py-3 rounded-lg shadow-md transition-colors"
              >
                Bekijk alle reviews
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </a>
              <a
                href="#categorieen"
                className="inline-flex items-center gap-2 border-2 border-white/50 hover:border-white text-white hover:bg-white/10 font-semibold px-6 py-3 rounded-lg transition-colors"
              >
                Filteren op categorie
              </a>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="border-t border-white/20 bg-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-wrap gap-6 sm:gap-10 text-sm text-green-100">
              <div className="flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-yellow-300"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span>
                  <strong className="text-white">10 reviews</strong> gepubliceerd
                </span>
              </div>
              <div className="flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-yellow-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                  />
                </svg>
                <span>
                  <strong className="text-white">100%</strong> onafhankelijk
                </span>
              </div>
              <div className="flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-yellow-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9"
                  />
                </svg>
                <span>
                  <strong className="text-white">10 niches</strong> beoordeeld
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured reviews */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-1 h-8 bg-green-600 rounded-full"></div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Uitgelichte Reviews
          </h2>
          <span className="bg-green-100 text-green-700 text-xs font-semibold px-2.5 py-1 rounded-full">
            Aanbevolen
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredReviews.map((review) => (
            <ReviewCard key={review.slug} review={review} />
          ))}
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <hr className="border-gray-200" />
      </div>

      {/* Category filter + all reviews */}
      <section
        id="alle-reviews"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1 h-8 bg-green-600 rounded-full"></div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Alle Reviews
          </h2>
          <span className="bg-gray-100 text-gray-600 text-xs font-semibold px-2.5 py-1 rounded-full">
            {reviews.length} cursussen
          </span>
        </div>

        {/* Category filter */}
        <div id="categorieen" className="mb-8 scroll-mt-20">
          <p className="text-sm font-medium text-gray-500 mb-3">
            Filter op categorie:
          </p>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`
                  px-4 py-2 rounded-full text-sm font-medium transition-all duration-150
                  focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-1
                  ${
                    activeCategory === cat
                      ? 'bg-green-600 text-white shadow-sm'
                      : 'bg-white text-gray-600 border border-gray-200 hover:border-green-300 hover:text-green-700 hover:bg-green-50'
                  }
                `}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Reviews grid */}
        {filteredReviews.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredReviews.map((review) => (
              <ReviewCard key={review.slug} review={review} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-gray-500">
            <p className="text-lg">
              Geen reviews gevonden voor deze categorie.
            </p>
          </div>
        )}
      </section>

      {/* Trust section */}
      <section className="bg-white border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              Waarom onze reviews betrouwbaar zijn
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              We volgen een strikte aanpak om je eerlijke en nuttige informatie
              te geven.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-6 h-6 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Onafhankelijk</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Onze beoordelingen worden niet beïnvloed door cursusaanbieders.
                We schrijven wat we werkelijk ervaren hebben.
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-6 h-6 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">
                Volledig gevolgd
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                We beoordelen alleen cursussen die we zelf van begin tot eind
                hebben doorlopen of uitgebreid hebben onderzocht.
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-6 h-6 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"
                  />
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Eerlijk oordeel</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                We benoemen zowel sterke punten als verbeterpunten. Een 5-ster
                review is zeldzaam en echt verdiend.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

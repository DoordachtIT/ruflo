import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { reviews, getReviewBySlug } from '@/data/reviews'
import StarRating from '@/components/StarRating'
import AffiliateButton from '@/components/AffiliateButton'

interface Props {
  params: { slug: string }
}

export function generateStaticParams() {
  return reviews.map((review) => ({
    slug: review.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const review = getReviewBySlug(params.slug)

  if (!review) {
    return {
      title: 'Review niet gevonden',
    }
  }

  return {
    title: `${review.title} Review — Eerlijke Ervaringen (${review.rating}/5)`,
    description: `Lees onze onafhankelijke review van ${review.title} door ${review.instructor}. Beoordeling: ${review.rating}/5. ${review.shortDescription}`,
    openGraph: {
      title: `${review.title} Review | Online Cursus Ervaringen`,
      description: review.shortDescription,
      type: 'article',
      publishedTime: review.publishedDate,
    },
  }
}

const categoryColors: Record<string, string> = {
  'Digitaal Ondernemen': 'bg-blue-100 text-blue-700',
  'Copywriting & Content': 'bg-purple-100 text-purple-700',
  'Social Media Marketing': 'bg-pink-100 text-pink-700',
  'Beleggen & Investeren': 'bg-yellow-100 text-yellow-700',
  'Gezondheid & Afvallen': 'bg-emerald-100 text-emerald-700',
  'Persoonlijke Ontwikkeling': 'bg-indigo-100 text-indigo-700',
  Fotografie: 'bg-orange-100 text-orange-700',
  'Webdesign & WordPress': 'bg-cyan-100 text-cyan-700',
  'E-commerce & Dropshipping': 'bg-red-100 text-red-700',
  'Vastgoed Investeren': 'bg-teal-100 text-teal-700',
}

function getRatingLabel(rating: number): string {
  if (rating >= 4.7) return 'Uitstekend'
  if (rating >= 4.3) return 'Zeer goed'
  if (rating >= 3.8) return 'Goed'
  if (rating >= 3.0) return 'Voldoende'
  return 'Matig'
}

function getRatingColor(rating: number): string {
  if (rating >= 4.5) return 'bg-green-600'
  if (rating >= 4.0) return 'bg-green-500'
  if (rating >= 3.5) return 'bg-yellow-500'
  return 'bg-red-500'
}

export default function ReviewPage({ params }: Props) {
  const review = getReviewBySlug(params.slug)

  if (!review) {
    notFound()
  }

  const categoryColor =
    categoryColors[review.category] ?? 'bg-gray-100 text-gray-700'

  const reviewParagraphs = review.fullReview
    .split('\n\n')
    .filter((p) => p.trim().length > 0)

  const formattedDate = new Date(review.publishedDate).toLocaleDateString(
    'nl-NL',
    {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }
  )

  // JSON-LD structured data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Review',
    name: `${review.title} Review`,
    reviewBody: review.fullReview,
    reviewRating: {
      '@type': 'Rating',
      ratingValue: review.rating,
      bestRating: 5,
      worstRating: 1,
    },
    author: {
      '@type': 'Organization',
      name: 'Online Cursus Ervaringen',
      url: 'https://www.onlinecursuservaringen.nl',
    },
    itemReviewed: {
      '@type': 'Course',
      name: review.title,
      description: review.shortDescription,
      provider: {
        '@type': 'Organization',
        name: review.provider,
      },
      instructor: {
        '@type': 'Person',
        name: review.instructor,
      },
    },
    datePublished: review.publishedDate,
    url: `https://www.onlinecursuservaringen.nl/reviews/${review.slug}`,
  }

  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Breadcrumb */}
        <nav aria-label="Kruimelpad" className="mb-6">
          <ol className="flex items-center gap-2 text-sm text-gray-500">
            <li>
              <Link href="/" className="hover:text-green-700 transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <svg
                className="w-3.5 h-3.5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </li>
            <li>
              <Link
                href="/#alle-reviews"
                className="hover:text-green-700 transition-colors"
              >
                Reviews
              </Link>
            </li>
            <li aria-hidden="true">
              <svg
                className="w-3.5 h-3.5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </li>
            <li className="text-gray-700 font-medium truncate max-w-[200px]">
              {review.title}
            </li>
          </ol>
        </nav>

        {/* Review header card */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8 mb-8">
          <div className="flex flex-col sm:flex-row sm:items-start gap-5 mb-6">
            {/* Emoji */}
            <div className="flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 bg-gray-50 rounded-2xl border border-gray-100 flex items-center justify-center text-3xl sm:text-4xl">
              {review.imageEmoji}
            </div>

            <div className="flex-1 min-w-0">
              {/* Category + provider */}
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span
                  className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${categoryColor}`}
                >
                  {review.category}
                </span>
                <span className="text-xs text-gray-500 bg-gray-100 px-2.5 py-0.5 rounded-full">
                  {review.provider}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight mb-1">
                {review.title}
              </h1>

              {/* Instructor */}
              <p className="text-gray-600 mb-4">
                Door{' '}
                <span className="font-semibold text-gray-800">
                  {review.instructor}
                </span>
              </p>

              {/* Rating row */}
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2">
                  <StarRating rating={review.rating} size="lg" />
                  <span
                    className={`text-xs font-bold text-white px-2.5 py-1 rounded-full ${getRatingColor(review.rating)}`}
                  >
                    {getRatingLabel(review.rating)}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-gray-500 text-sm">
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
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <span>Gepubliceerd op {formattedDate}</span>
                </div>
              </div>
            </div>

            {/* Price — visible on sm+ only in header */}
            <div className="hidden sm:block text-right flex-shrink-0">
              <p className="text-xs text-gray-500 mb-0.5">Cursusprijs</p>
              <p className="text-3xl font-extrabold text-gray-900">
                {review.price}
              </p>
            </div>
          </div>

          {/* Price visible on mobile */}
          <div className="sm:hidden flex items-center justify-between mb-5 p-3 bg-gray-50 rounded-lg">
            <span className="text-sm text-gray-600 font-medium">
              Cursusprijs
            </span>
            <span className="text-2xl font-extrabold text-gray-900">
              {review.price}
            </span>
          </div>

          {/* Short description */}
          <p className="text-gray-700 leading-relaxed mb-6 text-base sm:text-lg">
            {review.shortDescription}
          </p>

          {/* Top CTA */}
          <div className="flex flex-col sm:flex-row gap-3">
            <AffiliateButton
              href={review.affiliateUrl}
              label={`Bekijk ${review.title}`}
              size="lg"
              fullWidth={false}
            />
            <p className="self-center text-xs text-gray-400">
              Opent in nieuw tabblad · Affiliate link
            </p>
          </div>
        </div>

        {/* Main review content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left column: full review text */}
          <div className="lg:col-span-2 space-y-8">
            {/* Full review */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                Onze uitgebreide review
              </h2>

              <div className="space-y-4">
                {reviewParagraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-gray-700 leading-relaxed text-base"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Pros & Cons */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
                Pluspunten & verbeterpunten
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Pros */}
                <div>
                  <h3 className="text-sm font-semibold text-green-700 uppercase tracking-wide mb-3 flex items-center gap-1.5">
                    <svg
                      className="w-4 h-4"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Pluspunten
                  </h3>
                  <ul className="space-y-2.5">
                    {review.pros.map((pro, index) => (
                      <li key={index} className="flex items-start gap-2.5">
                        <svg
                          className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                          aria-hidden="true"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="text-sm text-gray-700 leading-relaxed">
                          {pro}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Cons */}
                <div>
                  <h3 className="text-sm font-semibold text-red-600 uppercase tracking-wide mb-3 flex items-center gap-1.5">
                    <svg
                      className="w-4 h-4"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Verbeterpunten
                  </h3>
                  <ul className="space-y-2.5">
                    {review.cons.map((con, index) => (
                      <li key={index} className="flex items-start gap-2.5">
                        <svg
                          className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                          aria-hidden="true"
                        >
                          <path
                            fillRule="evenodd"
                            d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="text-sm text-gray-700 leading-relaxed">
                          {con}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Verdict */}
            <div className="bg-green-50 border border-green-200 rounded-2xl p-6 sm:p-8">
              <h2 className="text-xl font-bold text-green-800 mb-3 flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-green-600"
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
                Ons eindoordeel
              </h2>
              <p className="text-green-900 leading-relaxed text-base font-medium">
                {review.verdict}
              </p>
            </div>

            {/* Bottom CTA */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8 text-center">
              <p className="text-gray-700 mb-2 font-medium">
                Klaar om te beginnen?
              </p>
              <p className="text-sm text-gray-500 mb-5">
                Bekijk{' '}
                <span className="font-semibold">{review.title}</span> voor{' '}
                <span className="font-semibold">{review.price}</span>.
              </p>
              <AffiliateButton
                href={review.affiliateUrl}
                label={`Bekijk ${review.title}`}
                size="lg"
                fullWidth
              />
              <p className="text-xs text-gray-400 mt-3">
                Je wordt doorgestuurd naar de aanbieder via een affiliate link.
                De prijs is hetzelfde voor jou.
              </p>
            </div>
          </div>

          {/* Right column: sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Quick summary card */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 sticky top-24">
              <h3 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wide">
                Samenvatting
              </h3>

              <div className="space-y-3 mb-5">
                <div className="flex justify-between items-center py-2 border-b border-gray-50">
                  <span className="text-sm text-gray-600">Beoordeling</span>
                  <div className="flex items-center gap-1.5">
                    <StarRating rating={review.rating} size="sm" />
                  </div>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-gray-50">
                  <span className="text-sm text-gray-600">Prijs</span>
                  <span className="text-sm font-bold text-gray-900">
                    {review.price}
                  </span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-gray-50">
                  <span className="text-sm text-gray-600">Platform</span>
                  <span className="text-sm font-medium text-gray-800">
                    {review.provider}
                  </span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-gray-50">
                  <span className="text-sm text-gray-600">Docent</span>
                  <span className="text-sm font-medium text-gray-800 text-right max-w-[140px]">
                    {review.instructor}
                  </span>
                </div>

                <div className="flex justify-between items-center py-2">
                  <span className="text-sm text-gray-600">Categorie</span>
                  <span
                    className={`text-xs font-semibold px-2 py-0.5 rounded-full ${categoryColor}`}
                  >
                    {review.category}
                  </span>
                </div>
              </div>

              <AffiliateButton
                href={review.affiliateUrl}
                label="Bekijk cursus"
                size="md"
                fullWidth
              />

              {/* Affiliate disclaimer in sidebar */}
              <p className="text-xs text-gray-400 mt-3 leading-relaxed">
                Affiliate link — wij ontvangen commissie zonder extra kosten
                voor jou.
              </p>
            </div>

            {/* Back link */}
            <Link
              href="/#alle-reviews"
              className="flex items-center gap-2 text-sm text-gray-600 hover:text-green-700 transition-colors group"
            >
              <svg
                className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Bekijk alle reviews
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}

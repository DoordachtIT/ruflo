import Link from 'next/link'
import { Review } from '@/data/reviews'
import StarRating from './StarRating'
import AffiliateButton from './AffiliateButton'

interface ReviewCardProps {
  review: Review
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

const emojiBackgrounds: Record<string, string> = {
  'Digitaal Ondernemen': 'bg-blue-50',
  'Copywriting & Content': 'bg-purple-50',
  'Social Media Marketing': 'bg-pink-50',
  'Beleggen & Investeren': 'bg-yellow-50',
  'Gezondheid & Afvallen': 'bg-emerald-50',
  'Persoonlijke Ontwikkeling': 'bg-indigo-50',
  Fotografie: 'bg-orange-50',
  'Webdesign & WordPress': 'bg-cyan-50',
  'E-commerce & Dropshipping': 'bg-red-50',
  'Vastgoed Investeren': 'bg-teal-50',
}

export default function ReviewCard({ review }: ReviewCardProps) {
  const categoryColor =
    categoryColors[review.category] ?? 'bg-gray-100 text-gray-700'
  const emojiBg = emojiBackgrounds[review.category] ?? 'bg-gray-50'

  const truncatedDescription =
    review.shortDescription.length > 130
      ? review.shortDescription.slice(0, 130).trimEnd() + '…'
      : review.shortDescription

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200 flex flex-col overflow-hidden">
      {/* Card header */}
      <div className="p-5 pb-4">
        <div className="flex items-start gap-4 mb-4">
          {/* Emoji circle */}
          <div
            className={`flex-shrink-0 w-14 h-14 rounded-2xl ${emojiBg} flex items-center justify-center text-2xl border border-gray-100`}
          >
            {review.imageEmoji}
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-gray-900 text-base leading-tight mb-1 truncate">
              {review.title}
            </h3>
            <p className="text-sm text-gray-500 truncate">{review.instructor}</p>
          </div>
        </div>

        {/* Category badge + provider */}
        <div className="flex items-center gap-2 mb-3">
          <span
            className={`inline-block text-xs font-medium px-2.5 py-0.5 rounded-full ${categoryColor}`}
          >
            {review.category}
          </span>
          <span className="text-xs text-gray-400">{review.provider}</span>
        </div>

        {/* Star rating */}
        <div className="mb-3">
          <StarRating rating={review.rating} size="sm" />
        </div>

        {/* Price */}
        <div className="mb-3">
          <span className="text-xl font-bold text-gray-900">{review.price}</span>
        </div>

        {/* Short description */}
        <p className="text-sm text-gray-600 leading-relaxed">
          {truncatedDescription}
        </p>
      </div>

      {/* Card footer */}
      <div className="mt-auto border-t border-gray-50 p-4 bg-gray-50 flex flex-col gap-2">
        <AffiliateButton
          href={review.affiliateUrl}
          label="Bekijk cursus"
          size="sm"
          fullWidth
        />
        <Link
          href={`/reviews/${review.slug}`}
          className="inline-flex items-center justify-center gap-1 text-sm text-green-700 hover:text-green-800 font-medium py-1.5 transition-colors"
        >
          Lees volledige review
          <svg
            className="w-3.5 h-3.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </Link>
      </div>
    </div>
  )
}

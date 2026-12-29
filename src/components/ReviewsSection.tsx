import { Star } from 'lucide-react';
import { CUSTOMER_REVIEWS } from '../data/shopData';

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="bg-[#111827] py-20 text-white sm:py-24"
      aria-labelledby="reviews-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold text-[#EA580C]">Driver Feedback</p>
            <h2
              id="reviews-heading"
              className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl"
            >
              Trusted by Denver SUV &amp; truck owners
            </h2>
          </div>

          <div className="flex items-center gap-3 text-sm text-gray-200">
            <div className="flex items-center gap-0.5 text-[#EA580C]" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <span className="font-semibold text-white tabular-nums">5.0 / 5.0</span>
            <span className="text-gray-500" aria-hidden="true">
              ·
            </span>
            <span className="text-gray-300">South Broadway · Wash Park · Baker</span>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {CUSTOMER_REVIEWS.map((review) => (
            <figure
              key={review.id}
              className="flex flex-col justify-between rounded border border-white/12 bg-[#0B101B] p-6"
            >
              <div>
                <div
                  className="flex items-center gap-0.5 text-[#EA580C]"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="mt-4 text-[15px] leading-relaxed text-gray-200">
                  “{review.quote}”
                </blockquote>
              </div>

              <figcaption className="mt-6 border-t border-white/10 pt-4">
                <p className="font-semibold text-white">
                  {review.author}
                  <span className="mx-2 font-normal text-gray-500" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-normal text-gray-300">{review.neighborhood}</span>
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  {review.vehicle}
                  <span className="mx-1.5 text-gray-600" aria-hidden="true">
                    ·
                  </span>
                  {review.service}
                  <span className="mx-1.5 text-gray-600" aria-hidden="true">
                    ·
                  </span>
                  {review.dateLabel}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

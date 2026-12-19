import React from 'react';
import { REVIEWS } from '../data/siteData';

export const ReviewsSection: React.FC = () => {
  return (
    <section id="reviews" className="py-16 md:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <span className="text-teal-700 font-semibold text-sm uppercase tracking-wider">
            Customer Reviews
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900 mt-2 mb-3">
            Trusted by Homeowners, Landlords &amp; Businesses
          </h2>
          <p className="text-slate-600">
            See what our clients say about Ben, Ashley, and the Glisten &amp; Gleam team.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-7">
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div
                  className="flex items-center gap-1 text-amber-400 mb-4 text-lg"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {'★'.repeat(review.rating)}
                </div>
                <blockquote className="text-slate-700 italic leading-relaxed mb-6">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>
              <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full ${review.badgeColor} text-white font-heading font-bold flex items-center justify-center text-sm shrink-0`}
                >
                  {review.initials}
                </div>
                <div>
                  <p className="font-heading font-bold text-slate-900 text-sm">
                    {review.author}
                  </p>
                  <p className="text-xs text-slate-500">Verified 5-Star Review</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

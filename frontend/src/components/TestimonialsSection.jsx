import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../lib/api';

function StarRating({ rating }) {
  return (
    <div className="flex stars justify-center mb-3">
      {[1,2,3,4,5].map(s => (
        <svg key={s} className={`w-4 h-4 ${s <= rating ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/api/testimonials?limit=4')
      .then(r => setItems(r.data.testimonials.slice(0, 4)))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="section-label">Testimonials &amp; reviews</p>
          <h2 className="section-title">What They're Saying</h2>
        </div>

        {/* Cards */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-gray-50 rounded-xl p-6 animate-pulse h-64" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {items.map(t => (
              <div key={t.id} className="testimonial-card bg-white rounded-xl p-6 text-center shadow-sm border border-gray-100">
                {/* Avatar */}
                <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-4 border-4 border-gray-100 shadow-md">
                  <img src={t.avatar} alt={t.name} className="w-full h-full object-cover" />
                </div>
                <StarRating rating={t.rating} />
                <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-4">
                  {t.content}
                </p>
                <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                {t.tour_name && (
                  <p className="text-xs text-primary mt-1">{t.tour_name}</p>
                )}
              </div>
            ))}
          </div>
        )}

        <div className="text-center mt-10">
          <Link to="/testimonials" className="text-primary hover:text-primary-dark font-semibold text-sm underline underline-offset-4">
            Xem tất cả đánh giá →
          </Link>
        </div>
      </div>
    </section>
  );
}

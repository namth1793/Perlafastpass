import { useEffect, useState } from 'react';
import api from '../lib/api';

function StarRating({ rating }) {
  return (
    <div className="flex justify-center mb-3">
      {[1,2,3,4,5].map(s => (
        <svg key={s} className={`w-5 h-5 ${s <= rating ? 'text-yellow-400' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    api.get('/api/testimonials?limit=20')
      .then(r => setItems(r.data.testimonials))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      {/* Header */}
      <div
        className="relative h-48 flex items-center justify-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1522199755839-a2bacb67c546?w=1920&q=60')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center text-white">
          <p className="font-dancing text-4xl">Testimonials &amp; reviews</p>
          <h1 className="text-3xl font-bold mt-1">Khách Hàng Nói Gì?</h1>
          <p className="text-white/80 mt-2 text-sm">
            <a href="/" className="hover:text-white">Home</a>
            <span className="mx-2">/</span>
            <span>Testimonials</span>
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <p className="section-label">Testimonials &amp; reviews</p>
          <h2 className="section-title">What They're Saying</h2>
          <p className="text-gray-500 max-w-xl mx-auto text-sm">
            Hàng nghìn khách hàng đã tin tưởng lựa chọn Perla cho hành trình của họ.
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl p-6 h-64 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {items.map(t => (
              <div key={t.id} className="testimonial-card bg-white rounded-xl p-6 text-center shadow-sm border border-gray-100">
                <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-4 border-4 border-gray-50 shadow-md">
                  <img src={t.avatar} alt={t.name} className="w-full h-full object-cover" />
                </div>
                <StarRating rating={t.rating} />
                <p className="text-gray-500 text-sm leading-relaxed mb-4">"{t.content}"</p>
                <p className="font-bold text-gray-900 text-sm">{t.name}</p>
                {t.tour_name && <p className="text-xs text-primary mt-1">{t.tour_name}</p>}
              </div>
            ))}
          </div>
        )}

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 bg-primary rounded-2xl p-8">
          {[
            { value: '10,000+', label: 'Khách hàng hài lòng' },
            { value: '500+', label: 'Tour trọn gói' },
            { value: '50+', label: 'Điểm đến' },
            { value: '4.9/5', label: 'Đánh giá trung bình' },
          ].map((s, i) => (
            <div key={i} className="text-center text-white">
              <div className="text-3xl font-bold mb-1">{s.value}</div>
              <div className="text-white/80 text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

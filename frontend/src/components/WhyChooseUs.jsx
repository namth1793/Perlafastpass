import { Link } from 'react-router-dom';

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Images */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=700&q=80"
                alt="Eiffel Tower"
                className="w-full h-96 object-cover"
              />
              {/* Discount badge */}
              <div className="absolute top-6 left-6">
                <div className="bg-coral text-white rounded-full w-24 h-24 flex flex-col items-center justify-center shadow-lg transform -rotate-12">
                  <span className="text-2xl font-bold leading-none">30%</span>
                  <span className="text-xs font-semibold">Discount</span>
                </div>
              </div>
            </div>
            {/* Overlapping second image */}
            <div className="absolute -bottom-8 -right-4 lg:-right-8 w-48 h-48 rounded-2xl overflow-hidden shadow-2xl border-4 border-white hidden sm:block">
              <img
                src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=300&q=80"
                alt="Travel couple"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right - Content */}
          <div className="lg:pl-8">
            <p className="section-label">Why Choose Us?</p>
            <h2 className="section-title">Plan Your Trip With Perla</h2>
            <p className="text-gray-500 mb-6 leading-relaxed">
              There are many variations of passages of available but the majority have suffered alteration in some form, by injected hum randomised words which don't look even slightly.
            </p>

            <ul className="space-y-3 mb-8">
              {[
                'Invest in your simply neighborhood',
                'Support people in free text extreme need',
                'Largest global industrial business community',
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-700">
                  <span className="flex-shrink-0 w-5 h-5 bg-coral/10 rounded-full flex items-center justify-center">
                    <svg className="w-3 h-3 text-coral" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ul>

            <Link to="/tours" className="btn-coral inline-block">
              BOOK NOW
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Link } from 'react-router-dom';

const formatPrice = (price) =>
  new Intl.NumberFormat('vi-VN').format(price) + 'đ';

export default function TourCard({ tour }) {
  return (
    <div className="tour-card bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group">
      {/* Image */}
      <div className="relative overflow-hidden h-48">
        <img
          src={tour.image}
          alt={tour.name}
          className="tour-img w-full h-full object-cover transition-transform duration-500"
        />
        {/* Discount badge */}
        {tour.discount > 0 && (
          <div className="absolute top-3 left-3 bg-coral text-white text-xs font-bold px-2 py-1 rounded">
            {tour.discount}% OFF
          </div>
        )}
        {/* Flags */}
        <div className="absolute top-3 right-3 flex gap-1">
          <span title="Tiếng Việt" className="text-base">🇻🇳</span>
          <span title="English" className="text-base">🇬🇧</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          <div className="flex stars">
            {[1,2,3,4,5].map(s => (
              <svg key={s} className="w-3.5 h-3.5" fill={s <= Math.floor(tour.rating) ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
            ))}
          </div>
          <span className="text-gray-500 text-xs ml-1">{tour.rating}</span>
        </div>

        {/* Name */}
        <h3 className="font-bold text-gray-900 text-sm mb-2 line-clamp-2 leading-snug group-hover:text-primary transition-colors">
          {tour.name}
        </h3>

        {/* Location & Agent */}
        <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
          <span className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5 text-coral" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            {tour.location}
          </span>
          <span className="text-gray-400">{tour.agent_code}</span>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between">
          <div>
            <div className="tour-price">{formatPrice(tour.sale_price)}</div>
            <div className="tour-original">{formatPrice(tour.original_price)}</div>
          </div>
          <Link
            to={`/tours/${tour.id}`}
            className="bg-coral hover:bg-coral-dark text-white text-xs font-bold px-4 py-2 rounded transition-colors uppercase"
          >
            Đặt ngay
          </Link>
        </div>
      </div>
    </div>
  );
}

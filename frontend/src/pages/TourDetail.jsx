import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../lib/api';

const formatPrice = (p) => new Intl.NumberFormat('vi-VN').format(p) + 'đ';

export default function TourDetail() {
  const { id } = useParams();
  const [tour, setTour] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ full_name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [guests, setGuests] = useState(1);
  const [date, setDate] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
    api.get(`/api/tours/${id}`)
      .then(r => setTour(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  const handleBook = async (e) => {
    e.preventDefault();
    try {
      await api.post('/api/contacts', {
        ...formData,
        subject: `Đặt tour: ${tour?.name}`,
        message: `${formData.message}\n\nNgày khởi hành: ${date}\nSố khách: ${guests}\nTour: ${tour?.name}`,
      });
      setSubmitted(true);
    } catch {}
  };

  if (loading) return (
    <div className="min-h-screen pt-16 flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (!tour) return (
    <div className="min-h-screen pt-16 flex items-center justify-center text-gray-500">
      Tour không tồn tại. <Link to="/tours" className="ml-2 text-primary underline">Quay lại</Link>
    </div>
  );

  const highlights = tour.highlights ? JSON.parse(tour.highlights) : [];
  const includes = tour.includes ? JSON.parse(tour.includes) : [];

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      {/* Hero image */}
      <div className="relative h-72 md:h-96">
        <img src={tour.image} alt={tour.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 w-full">
            <p className="text-white/70 text-sm mb-1">
              <Link to="/" className="hover:text-white">Home</Link>
              <span className="mx-2">/</span>
              <Link to="/tours" className="hover:text-white">Tours</Link>
              <span className="mx-2">/</span>
              <span>{tour.name}</span>
            </p>
            <h1 className="text-white text-3xl font-bold">{tour.name}</h1>
            <div className="flex items-center gap-4 mt-2 text-white/80 text-sm">
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4 text-coral" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                {tour.location}
              </span>
              <span>⏱ {tour.duration}</span>
              <span>⭐ {tour.rating}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left - Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Mô tả tour</h2>
              <p className="text-gray-600 leading-relaxed">{tour.description}</p>
            </div>

            {/* Highlights */}
            {highlights.length > 0 && (
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Điểm tham quan nổi bật</h2>
                <div className="grid grid-cols-2 gap-3">
                  {highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2 text-gray-700 text-sm">
                      <span className="text-primary">✓</span> {h}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Includes */}
            {includes.length > 0 && (
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Dịch vụ bao gồm</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {includes.map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-gray-700 text-sm">
                      <svg className="w-4 h-4 text-primary flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right - Booking card */}
          <div>
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-20">
              <div className="mb-4">
                <span className="text-3xl font-bold text-red-600">{formatPrice(tour.sale_price)}</span>
                <span className="text-gray-400 line-through text-sm ml-2">{formatPrice(tour.original_price)}</span>
                <span className="ml-2 bg-coral/10 text-coral text-xs font-bold px-2 py-0.5 rounded">-{tour.discount}%</span>
              </div>

              {submitted ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                  <div className="text-3xl mb-2">✅</div>
                  <p className="text-green-800 font-semibold text-sm">Đặt tour thành công!</p>
                  <p className="text-green-600 text-xs mt-1">Chúng tôi sẽ liên hệ xác nhận trong 24h.</p>
                </div>
              ) : (
                <form onSubmit={handleBook} className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Họ và tên *</label>
                    <input required value={formData.full_name} onChange={e => setFormData({...formData, full_name: e.target.value})}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary"
                      placeholder="Nguyễn Văn A" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Email *</label>
                    <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary"
                      placeholder="email@example.com" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Số điện thoại</label>
                    <input value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary"
                      placeholder="0901 234 567" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Ngày khởi hành</label>
                      <input type="date" value={date} onChange={e => setDate(e.target.value)}
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Số khách</label>
                      <select value={guests} onChange={e => setGuests(e.target.value)}
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary">
                        {[1,2,3,4,5,6,7,8,9,10].map(n => <option key={n} value={n}>{n} người</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Ghi chú</label>
                    <textarea value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}
                      rows={3} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary resize-none"
                      placeholder="Yêu cầu đặc biệt..." />
                  </div>
                  {/* Total */}
                  <div className="bg-gray-50 rounded-lg p-3 text-sm">
                    <div className="flex justify-between text-gray-600">
                      <span>{formatPrice(tour.sale_price)} × {guests} người</span>
                      <span className="font-semibold text-gray-900">{formatPrice(tour.sale_price * guests)}</span>
                    </div>
                  </div>
                  <button type="submit" className="w-full btn-coral py-3 text-base">
                    ĐẶT TOUR NGAY
                  </button>
                </form>
              )}

              <p className="text-center text-xs text-gray-400 mt-3">
                Hỗ trợ 24/7 · Hotline: <span className="text-coral font-semibold">08.26.151.29</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

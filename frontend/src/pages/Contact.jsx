import { useState, useEffect } from 'react';
import api from '../lib/api';

export default function Contact() {
  const [formData, setFormData] = useState({ full_name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await api.post('/api/contacts', formData);
      if (res.data.success) {
        setSubmitted(true);
        setFormData({ full_name: '', email: '', phone: '', subject: '', message: '' });
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Có lỗi xảy ra. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  const info = [
    { icon: '📍', label: 'Địa chỉ', value: '34 An Nhon 1, P. An Hải Bắc, Q. Sơn Trà, Đà Nẵng' },
    { icon: '📞', label: 'Hotline', value: '+84 705 243 243', href: 'tel:+84705243243' },
    { icon: '✉️', label: 'Email', value: 'danang@vmtravel.com', href: 'mailto:danang@vmtravel.com' },
    { icon: '🕐', label: 'Giờ làm việc', value: '08:00 – 20:00 (Thứ 2 – Chủ nhật)' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      {/* Header */}
      <div
        className="relative h-48 flex items-center justify-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1920&q=60')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center text-white">
          <p className="font-dancing text-4xl">Get In Touch</p>
          <h1 className="text-3xl font-bold mt-1">Liên Hệ Với Chúng Tôi</h1>
          <p className="text-white/80 mt-2 text-sm">
            <a href="/" className="hover:text-white">Home</a>
            <span className="mx-2">/</span>
            <span>Contact us</span>
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact info */}
          <div className="lg:col-span-2">
            <p className="section-label">Liên hệ</p>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Chúng tôi luôn sẵn sàng hỗ trợ bạn!</h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-8">
              Hãy liên hệ với chúng tôi để được tư vấn miễn phí về các tour du lịch phù hợp nhất với nhu cầu của bạn.
            </p>
            <div className="space-y-5">
              {info.map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-11 h-11 bg-primary/10 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">{item.label}</p>
                    {item.href
                      ? <a href={item.href} className="text-primary hover:text-primary-dark text-sm font-medium mt-0.5 block">{item.value}</a>
                      : <p className="text-gray-800 text-sm font-medium mt-0.5">{item.value}</p>
                    }
                  </div>
                </div>
              ))}
            </div>

            {/* Ba Na Hills highlight */}
            <div className="mt-6 bg-navy rounded-xl p-5 text-white">
              <p className="font-bold text-sm mb-2 flex items-center gap-2">🏔️ Đại lý chính thức Sun World Ba Nà Hills</p>
              <ul className="text-white/70 text-xs space-y-1.5">
                <li>✅ 15+ năm kinh nghiệm tổ chức tour</li>
                <li>✅ 2.700+ đánh giá 5 sao TripAdvisor</li>
                <li>✅ Dịch vụ Skip-the-Line không chờ đợi</li>
                <li>✅ GPKD: 46-028/2015/TCDL-GP LHQ</li>
              </ul>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Gửi tin nhắn cho chúng tôi</h3>

              {submitted ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">✅</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Cảm ơn bạn đã liên hệ!</h3>
                  <p className="text-gray-500">Chúng tôi sẽ phản hồi trong vòng 24 giờ làm việc.</p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 btn-primary"
                  >
                    Gửi tin nhắn khác
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Họ và tên <span className="text-red-500">*</span>
                      </label>
                      <input
                        required
                        value={formData.full_name}
                        onChange={e => setFormData({ ...formData, full_name: e.target.value })}
                        className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all"
                        placeholder="Nguyễn Văn A"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        required
                        type="email"
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all"
                        placeholder="email@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Số điện thoại
                      </label>
                      <input
                        value={formData.phone}
                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all"
                        placeholder="0901 234 567"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Chủ đề
                      </label>
                      <select
                        value={formData.subject}
                        onChange={e => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all"
                      >
                        <option value="">Chọn chủ đề...</option>
                        <option>Tư vấn tour trong nước</option>
                        <option>Tư vấn tour quốc tế</option>
                        <option>Đặt tour nhóm</option>
                        <option>Khiếu nại / Phản hồi</option>
                        <option>Hợp tác kinh doanh</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Tin nhắn <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all resize-none"
                      placeholder="Nhập tin nhắn của bạn..."
                    />
                  </div>

                  {error && (
                    <p className="text-red-500 text-sm bg-red-50 px-4 py-2 rounded-lg">{error}</p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-coral w-full py-3.5 text-base disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Đang gửi...
                      </>
                    ) : (
                      <>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                        GỬI TIN NHẮN
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

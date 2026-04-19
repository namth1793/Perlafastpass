import { Link } from 'react-router-dom';

const tickets = [
  {
    label: 'Người lớn',
    price: '1.000.000đ',
    note: 'Chiều cao trên 1.4m',
    icon: '🧑',
  },
  {
    label: 'Trẻ em',
    price: '800.000đ',
    note: 'Chiều cao 1m – 1.4m',
    icon: '👦',
  },
  {
    label: 'Dưới 1m',
    price: 'Miễn phí',
    note: 'Chiều cao dưới 1m',
    icon: '👶',
  },
];

const packages = [
  { name: 'WOW Pass Silver', price: '300.000đ', desc: 'Skip-the-line ưu tiên' },
  { name: 'WOW Pass Gold', price: '1.000.000đ', desc: 'Skip-the-line + ăn uống' },
  { name: 'WOW Pass Platinum', price: '3.000.000đ', desc: 'Premium full service' },
  { name: 'Combo + Buffet Trưa', price: '1.250.000đ', desc: 'Cáp treo + 50 món ăn' },
  { name: 'Combo + Buffet Tối', price: '1.050.000đ', desc: 'Cáp treo + dinner' },
  { name: 'Combo + Shuttle Bus', price: '1.200.000đ', desc: 'Cáp treo + xe buýt' },
];

const highlights = [
  { icon: '🌉', label: 'Cầu Vàng Golden Bridge' },
  { icon: '🏘️', label: 'Làng Pháp French Village' },
  { icon: '🍷', label: 'Hầm rượu Debay' },
  { icon: '🌸', label: 'Vườn hoa Le Jardin' },
  { icon: '🎢', label: 'Fantasy Park' },
  { icon: '🏔️', label: 'Đỉnh núi 1.487m' },
];

export default function BanaHillsBanner() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="section-label">Điểm đến nổi bật</p>
          <h2 className="section-title">Bà Nà Hills – Sun World Đà Nẵng</h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-sm leading-relaxed">
            Đại lý chính thức Sun World · Hơn 15 năm kinh nghiệm · 2.700+ đánh giá 5 sao TripAdvisor ·
            Dịch vụ <span className="text-coral font-semibold">Skip-the-Line</span> không cần xếp hàng
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left – image + highlights */}
          <div>
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
                alt="Bà Nà Hills Golden Bridge"
                className="w-full h-72 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <p className="text-white font-bold text-lg">Cầu Vàng Golden Bridge</p>
                <p className="text-white/80 text-sm">Biểu tượng du lịch Đà Nẵng</p>
              </div>
              <div className="absolute top-4 right-4 bg-coral text-white text-xs font-bold px-3 py-1.5 rounded-full shadow">
                ⭐ 5 sao TripAdvisor
              </div>
            </div>

            {/* Highlights grid */}
            <div className="grid grid-cols-3 gap-3 mt-4">
              {highlights.map((h, i) => (
                <div key={i} className="bg-gray-50 rounded-xl p-3 text-center hover:bg-primary/5 transition-colors">
                  <div className="text-2xl mb-1">{h.icon}</div>
                  <p className="text-xs text-gray-700 font-medium leading-tight">{h.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right – pricing */}
          <div className="space-y-6">
            {/* Ticket prices */}
            <div className="bg-navy rounded-2xl p-6 text-white">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                🎫 Giá vé cáp treo 2026
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {tickets.map((t, i) => (
                  <div key={i} className="bg-white/10 rounded-xl p-4 text-center">
                    <div className="text-2xl mb-2">{t.icon}</div>
                    <p className="text-xs text-white/70 mb-1">{t.label}</p>
                    <p className={`font-bold text-sm ${t.price === 'Miễn phí' ? 'text-primary' : 'text-white'}`}>
                      {t.price}
                    </p>
                    <p className="text-white/50 text-xs mt-1">{t.note}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Combo packages */}
            <div>
              <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                🎁 Gói combo & WOW Pass
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {packages.map((p, i) => (
                  <div key={i} className="border border-gray-100 rounded-xl p-3.5 hover:border-primary/40 hover:bg-primary/5 transition-all">
                    <p className="font-semibold text-gray-900 text-sm">{p.name}</p>
                    <p className="text-xs text-gray-500 mt-0.5 mb-2">{p.desc}</p>
                    <p className="text-coral font-bold text-sm">{p.price}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Info box */}
            <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 text-sm">
              <div className="flex items-start gap-2 text-gray-700">
                <span className="text-primary text-base mt-0.5">ℹ️</span>
                <div>
                  <p className="font-semibold text-gray-900 mb-1">Thông tin đặt vé</p>
                  <p>Hotline: <a href="tel:+84705243243" className="text-coral font-semibold">+84 705 243 243</a></p>
                  <p>Email: <a href="mailto:danang@vmtravel.com" className="text-primary">danang@vmtravel.com</a></p>
                  <p className="mt-1 text-gray-500">Giờ làm việc: 08:00 – 20:00 hàng ngày</p>
                </div>
              </div>
            </div>

            <Link to="/tours?category=bana" className="btn-coral inline-flex items-center gap-2 w-full justify-center py-3 text-base">
              🏔️ Xem tất cả tour Bà Nà Hills
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

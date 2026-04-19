import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">P</span>
              </div>
              <span className="font-bold text-white text-lg">
                Perla<sup className="text-primary text-xs">™</sup>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Nền tảng đặt tour du lịch hàng đầu Việt Nam. Khám phá thế giới cùng Perla với hàng nghìn tour trong và ngoài nước.
            </p>
            <div className="flex gap-3">
              {['facebook', 'instagram', 'youtube', 'twitter'].map(s => (
                <a key={s} href="#" className="w-9 h-9 bg-gray-700 hover:bg-primary rounded-full flex items-center justify-center transition-colors">
                  <span className="text-white text-xs uppercase font-bold">{s[0]}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white text-base mb-5 uppercase tracking-wider">
              THÔNG TIN LIÊN HỆ
            </h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2.5">
                <svg className="w-4 h-4 mt-0.5 text-coral flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                34 An Nhon 1 Str, An Hai Bac Ward, Son Tra District, Da Nang City
              </li>
              <li className="flex items-center gap-2.5">
                <svg className="w-4 h-4 text-coral flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                <a href="tel:+84705243243" className="hover:text-coral transition-colors">+84 705 243 243</a>
              </li>
              <li className="flex items-center gap-2.5">
                <svg className="w-4 h-4 text-coral flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
                <a href="mailto:danang@vmtravel.com" className="hover:text-coral transition-colors">danang@vmtravel.com</a>
              </li>
              <li className="flex items-center gap-2.5">
                <svg className="w-4 h-4 text-coral flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
                08:00 – 20:00 (Thứ 2 – Chủ nhật)
              </li>
              <li className="flex items-center gap-2.5">
                <svg className="w-4 h-4 text-coral flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.083 9h1.946c.089-1.546.383-2.97.837-4.118A6.004 6.004 0 004.083 9zM10 2a8 8 0 100 16A8 8 0 0010 2zm0 2c-.076 0-.232.032-.465.262-.238.234-.497.623-.737 1.182-.389.907-.673 2.142-.766 3.556h3.936c-.093-1.414-.377-2.649-.766-3.556-.24-.559-.499-.948-.737-1.182C10.232 4.032 10.076 4 10 4zm3.971 5c-.089-1.546-.383-2.97-.837-4.118A6.004 6.004 0 0115.917 9h-1.946zm-2.003 2H8.032c.093 1.414.377 2.649.766 3.556.24.559.499.948.737 1.182.233.23.389.262.465.262.076 0 .232-.032.465-.262.238-.234.498-.623.737-1.182.389-.907.673-2.142.766-3.556zm1.166 4.118c.454-1.147.748-2.572.837-4.118h1.946a6.004 6.004 0 01-2.783 4.118zm-6.268 0C6.412 13.97 6.118 12.546 6.03 11H4.083a6.004 6.004 0 002.783 4.118z" clipRule="evenodd" />
                </svg>
                <span>GPKD: 46-028/2015/TCDL-GP LHQ</span>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="font-bold text-white text-base mb-5 uppercase tracking-wider">
              CHÍNH SÁCH KHÁCH HÀNG
            </h4>
            <ul className="space-y-3 text-sm text-gray-400">
              {[
                { icon: '🛒', label: 'Chính sách mua hàng' },
                { icon: '✈️', label: 'Chính sách đặt chỗ' },
                { icon: '🛡️', label: 'Chính sách bảo hành' },
                { icon: '🔄', label: 'Chính sách đổi trả' },
                { icon: '🔒', label: 'Chính sách bảo mật' },
              ].map((item, i) => (
                <li key={i}>
                  <a href="#" className="flex items-center gap-2 hover:text-white transition-colors">
                    <span>{item.icon}</span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Payment */}
            <div className="mt-6">
              <p className="text-gray-500 text-xs mb-2 uppercase tracking-wider">Thanh toán an toàn</p>
              <div className="flex gap-2 flex-wrap">
                {['VISA', 'MC', 'ATM'].map(p => (
                  <span key={p} className="bg-white text-gray-800 text-xs font-bold px-3 py-1.5 rounded border">
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-gray-500 text-sm">
            Copyright © 2024 Perla™. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm">
            Designed by <span className="text-primary font-semibold">JSW Website</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

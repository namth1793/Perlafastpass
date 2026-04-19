import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section
      className="relative flex items-center justify-center"
      style={{ minHeight: '100vh' }}
    >
      {/* Background image */}
      <img
        src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80"
        alt=""
        className="absolute inset-0 w-full h-full object-cover object-center"
        loading="eager"
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/45" />

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4">
        <h1
          className="font-dancing text-7xl md:text-8xl lg:text-9xl mb-4 text-white drop-shadow-lg"
          style={{ textShadow: '2px 2px 20px rgba(0,0,0,0.5)' }}
        >
          Travel &amp; Adventures
        </h1>
        <p className="text-xl md:text-2xl font-light tracking-widest text-white/90 mb-10">
          Where would you like to go?
        </p>

        {/* Search bar */}
        <div className="max-w-2xl mx-auto flex rounded-lg overflow-hidden shadow-2xl">
          <input
            type="text"
            placeholder="Tìm kiếm điểm đến..."
            className="flex-1 px-6 py-4 text-gray-800 text-base outline-none"
          />
          <Link
            to="/tours"
            className="bg-primary hover:bg-primary-dark text-white px-8 py-4 font-semibold transition-colors flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            Tìm kiếm
          </Link>
        </div>

        {/* Quick links */}
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          {['Phú Quốc', 'Đà Lạt', 'Nha Trang', 'Hội An', 'Hạ Long'].map(place => (
            <Link
              key={place}
              to={`/tours?search=${place}`}
              className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white text-sm px-4 py-1.5 rounded-full transition-all border border-white/30"
            >
              {place}
            </Link>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <svg className="w-6 h-6 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}

import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../lib/api';
import TourCard from '../components/TourCard';

const categories = [
  { value: 'all', label: 'Tất cả' },
  { value: 'bana', label: '🏔️ Bà Nà Hills' },
  { value: 'domestic', label: 'Trong nước' },
  { value: 'international', label: 'Quốc tế' },
];

export default function Tours() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [tours, setTours] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const limit = 9;

  const category = searchParams.get('category') || 'all';
  const search = searchParams.get('search') || '';
  const [searchInput, setSearchInput] = useState(search);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setLoading(true);
    const params = new URLSearchParams();
    if (category !== 'all') params.set('category', category);
    if (search) params.set('search', search);
    params.set('limit', limit);
    params.set('offset', (page - 1) * limit);

    api.get(`/api/tours?${params}`)
      .then(r => { setTours(r.data.tours); setTotal(r.data.total); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [category, search, page]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    setSearchParams(prev => {
      const p = new URLSearchParams(prev);
      if (searchInput) p.set('search', searchInput);
      else p.delete('search');
      return p;
    });
  };

  const handleCategory = (val) => {
    setPage(1);
    setSearchParams(prev => {
      const p = new URLSearchParams(prev);
      if (val === 'all') p.delete('category');
      else p.set('category', val);
      return p;
    });
  };

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      {/* Page header */}
      <div
        className="relative h-48 flex items-center justify-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920&q=60')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center text-white">
          <p className="font-dancing text-4xl text-white">Explore the World</p>
          <h1 className="text-3xl font-bold mt-1">Danh Sách Tours</h1>
          <p className="text-white/80 mt-2 text-sm">
            <a href="/" className="hover:text-white">Home</a>
            <span className="mx-2">/</span>
            <span>Tours</span>
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Search + Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <form onSubmit={handleSearch} className="flex flex-1 max-w-xl">
            <input
              type="text"
              value={searchInput}
              onChange={e => setSearchInput(e.target.value)}
              placeholder="Tìm kiếm tour..."
              className="flex-1 border border-gray-200 rounded-l-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary"
            />
            <button type="submit" className="bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-r-lg transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </form>

          <div className="flex gap-2 flex-wrap">
            {categories.map(c => (
              <button
                key={c.value}
                onClick={() => handleCategory(c.value)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  category === c.value
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-white text-gray-600 border hover:border-primary hover:text-primary'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Count */}
        <p className="text-gray-500 text-sm mb-6">
          Tìm thấy <span className="font-semibold text-gray-800">{total}</span> tour
        </p>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl h-80 animate-pulse">
                <div className="h-48 bg-gray-200 rounded-t-xl" />
                <div className="p-4 space-y-3">
                  <div className="h-3 bg-gray-200 rounded w-3/4" />
                  <div className="h-3 bg-gray-200 rounded w-1/2" />
                  <div className="h-3 bg-gray-200 rounded w-2/3" />
                </div>
              </div>
            ))}
          </div>
        ) : tours.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">Không tìm thấy tour phù hợp.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {tours.map(tour => <TourCard key={tour.id} tour={tour} />)}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-2 mt-10">
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => { setPage(i + 1); window.scrollTo({ top: 300, behavior: 'smooth' }); }}
                className={`w-10 h-10 rounded-lg text-sm font-medium transition-all ${
                  page === i + 1
                    ? 'bg-primary text-white'
                    : 'bg-white text-gray-600 border hover:border-primary hover:text-primary'
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

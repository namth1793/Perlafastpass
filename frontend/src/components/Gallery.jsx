const images = [
  {
    src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&q=80',
    alt: 'Mountain adventure',
  },
  {
    src: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=500&q=80',
    alt: 'Tropical beach',
  },
  {
    src: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=500&q=80',
    alt: 'Van travel',
  },
  {
    src: 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=500&q=80',
    alt: 'Bali paradise',
  },
];

export default function Gallery() {
  return (
    <section className="py-2 bg-white">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {images.map((img, i) => (
          <div key={i} className="relative group overflow-hidden aspect-square">
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
              <svg
                className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
              </svg>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

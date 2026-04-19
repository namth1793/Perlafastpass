const partners = [
  { name: 'FASTLANE', style: 'italic font-black text-2xl tracking-tight' },
  { name: 'GOLDEN', style: 'font-bold text-xl tracking-widest' },
  { name: '●BULLSEYE●', style: 'font-bold text-lg tracking-wider' },
  { name: 'INC.', style: 'font-black text-2xl tracking-widest' },
  { name: 'SWEETY', style: 'font-bold text-xl italic tracking-wide' },
];

export default function Partners() {
  return (
    <section className="bg-coral py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-8">
          <h3 className="text-white font-bold text-xl whitespace-nowrap shrink-0">
            Our Partners
          </h3>
          <div className="w-px h-12 bg-white/30 hidden sm:block" />
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 flex-1">
            {partners.map((p, i) => (
              <div
                key={i}
                className={`partner-item text-white ${p.style} cursor-pointer`}
              >
                {p.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

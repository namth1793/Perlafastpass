import { useEffect, useRef, useState } from 'react';

const categories = [
  {
    icon: '🦌',
    label: 'Wildlife\nTours',
    bg: 'bg-gray-700',
  },
  {
    icon: '🪂',
    label: 'Paragliding\nTours',
    bg: 'bg-primary',
  },
  {
    icon: '🏕️',
    label: 'Adventure\nTours',
    bg: 'bg-gray-700',
  },
  {
    icon: '🪁',
    label: 'Hang Gliding\nTours',
    bg: 'bg-gray-700',
  },
];

const stats = [
  { value: 591, label: 'Total Donations' },
  { value: 589, label: 'Campaigns Closed' },
  { value: 590, label: 'Happy People' },
  { value: 598, label: 'Our Volunteers' },
];

function CountUp({ target, started }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!started) return;
    let current = 0;
    const step = Math.ceil(target / 60);
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      setCount(current);
      if (current >= target) clearInterval(timer);
    }, 20);
    return () => clearInterval(timer);
  }, [started, target]);

  return <span>{count}</span>;
}

export default function ReadySection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="bg-navy py-20 relative overflow-hidden"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=30')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundBlendMode: 'overlay',
        backgroundColor: '#1C1B2E',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div className="text-white">
            <p className="font-dancing text-4xl text-primary mb-2">Are you ready?</p>
            <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-8">
              Perla is a World Leading Online<br />Tour Booking Platform
            </h2>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-10 pt-10 border-t border-white/10">
              {stats.map((s, i) => (
                <div key={i} className="text-center count-item">
                  <div className="text-4xl font-bold text-white mb-1">
                    <CountUp target={s.value} started={visible} />
                  </div>
                  <div className="text-white/60 text-sm">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Categories */}
          <div className="grid grid-cols-2 gap-4">
            {categories.map((cat, i) => (
              <div
                key={i}
                className={`${cat.bg} rounded-xl p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:opacity-90 transition-all hover:scale-105 aspect-square`}
              >
                <span className="text-4xl mb-3">{cat.icon}</span>
                <p className="text-white font-semibold text-sm leading-snug whitespace-pre-line">
                  {cat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

'use client'

import { Link } from "react-router"


export default function Games() {
  const games = [
    {
      title: 'Literacy Adventure',
      description: 'Jelajahi dunia cerita yang beradaptasi dengan kemampuan membaca Anda. Setiap pilihan membentuk narasi unik.',
      icon: '📚',
      features: ['Narasi Branching', 'Adaptif', 'Interaktif'],
      href: '/games/literacy-adventure'
    },
    {
      title: 'Eco-Planet Guardian',
      description: 'Jaga planet dengan membuat keputusan berkelanjutan. Pelajari prinsip-prinsip lingkungan melalui simulasi.',
      icon: '🌱',
      features: ['Simulasi', 'Keberlanjutan', 'Real-world'],
      href: '#'
    },
    {
      title: 'Global Collaboration',
      description: 'Bermain dengan siswa dari negara berbeda untuk menyelesaikan misi kompleks dan belajar kerjasama lintas budaya.',
      icon: '🌐',
      features: ['Multiplayer', 'Global', 'Teamwork'],
      href: '#'
    },
    {
      title: 'Emotional Intelligence',
      description: 'Navigasi skenario sosial untuk mengembangkan empati dan regulasi emosi dalam lingkungan yang aman.',
      icon: '❤️',
      features: ['Empati', 'Sosial', 'Emotional'],
      href: '/games/emotional-intelligence'
    },
    {
      title: 'STEM Challenge Arena',
      description: 'Selesaikan tantangan sains, teknologi, dan matematika dengan cara kreatif dan inovatif.',
      icon: '🔬',
      features: ['STEM', 'Problem Solving', 'Creative'],
      href: '/games/stem-challenge'
    },
    {
      title: 'Cultural Explorer',
      description: 'Jelajahi budaya dunia, belajar bahasa, dan pahami perspektif berbeda dari berbagai tradisi.',
      icon: '🎭',
      features: ['Budaya', 'Bahasa', 'Global'],
      href: '#'
    }
  ]

  return (
    <section id="games" className="gradient-bg">
      <div className="container mx-auto px-6 py-20">
        <h2 className="text-center mb-4">AI Adaptive Learning Game Hub</h2>
        <p className="text-center mb-16 max-w-2xl mx-auto">
          Ekosistem permainan imersif yang mengubah pembelajaran menjadi petualangan menarik dan bermakna.
        </p>

        <div className="grid grid-cols-3 gap-6">
          {games.map((game, index) => (
            <Link
              key={index}
              to={game.href}
              style={{ textDecoration: 'none' }}
            >
              <div className="card group cursor-pointer" style={{
                opacity: game.href === '#' ? 0.6 : 1,
                pointerEvents: game.href === '#' ? 'none' : 'auto'
              }}>
                <div className="text-5xl mb-4">{game.icon}</div>
                <h3 className="mb-3">{game.title}</h3>
                <p className="mb-4 text-sm">{game.description}</p>
                <div className="flex flex-wrap gap-2">
                  {game.features.map((feature, i) => (
                    <span
                      key={i}
                      style={{
                        background: 'rgba(0, 212, 255, 0.1)',
                        color: 'var(--secondary)',
                        padding: '4px 12px',
                        borderRadius: '20px',
                        fontSize: '0.75rem',
                        fontWeight: '600'
                      }}
                    >
                      {feature}
                    </span>
                  ))}
                </div>
                {game.href !== '#' && (
                  <div style={{
                    marginTop: '1rem',
                    paddingTop: '1rem',
                    borderTop: '1px solid rgba(0, 212, 255, 0.2)',
                    color: '#00d4ff',
                    fontSize: '0.9rem',
                    fontWeight: '600'
                  }}>
                    Mainkan Sekarang →
                  </div>
                )}
                {game.href === '#' && (
                  <div style={{
                    marginTop: '1rem',
                    paddingTop: '1rem',
                    borderTop: '1px solid rgba(0, 212, 255, 0.2)',
                    color: 'rgba(0, 212, 255, 0.5)',
                    fontSize: '0.9rem',
                    fontWeight: '600'
                  }}>
                    Segera Hadir
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

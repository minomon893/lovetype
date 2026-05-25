'use client';

import Link from 'next/link';

export default function Home() {
  const characters = [
    { src: '/images/professor.jpg', alt: 'Professor', animationDelay: '0s' },
    { src: '/images/harmonizer.jpg', alt: 'Harmonizer', animationDelay: '-1.2s' },
    { src: '/images/straight.jpg', alt: 'Straight', animationDelay: '-2.4s' },
    { src: '/images/feeling.jpg', alt: 'Feeling', animationDelay: '-0.8s' },
    { src: '/images/mapping.jpg', alt: 'Mapping', animationDelay: '-1.8s' },
  ];

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      background: 'linear-gradient(135deg, #e6f7ff 0%, #fff0f6 100%)',
      padding: '2rem 1rem',
      boxSizing: 'border-box'
    }}>
      <main style={{
        textAlign: 'center',
        width: '100%',
        maxWidth: '600px',
        fontFamily: "'游明朝', 'Yu Mincho', serif",
        color: '#443355',
      }}>
        <div style={{ marginBottom: '3rem' }}>
          <h1 style={{ fontSize: '1.2rem', fontWeight: 'normal', color: '#887799', marginBottom: '0.5rem' }}>
            分からない？伝わらない？<br />
            それOSの違いかも！
          </h1>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 'bold', color: '#443355', margin: 0, textShadow: '0 1px 2px rgba(0,0,0,0.1)' }}>
            恋愛話し合いタイプ診断
          </h2>
        </div>

        <div style={{
          display: 'flex',
          justifyContent: 'center',
          margin: '2rem 0 4rem 0',
          position: 'relative',
          width: '100%',
          height: '120px',
          flexWrap: 'wrap'
        }}>
          {characters.map((char, index) => (
            <div key={index} className="character-bubble" style={{
              animationDelay: char.animationDelay,
              margin: '0 -10px',
              position: 'relative'
            }}>
              <div style={{
                border: '6px solid white',
                borderRadius: '50%',
                overflow: 'hidden',
                width: '80px',
                height: '80px',
                boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
                transition: 'transform 0.3s'
              }}>
                <img
                  src={char.src}
                  alt={char.alt}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
            </div>
          ))}
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%', maxWidth: '400px', margin: '0 auto' }}>
          <Link href="/diagnosis" className="button button-primary">診断をする</Link>
          <Link href="/result" className="button button-secondary disabled">診断結果を見る</Link>
          <Link href="/match" className="button button-secondary">相性を見る</Link>
          <Link href="/dictionary" className="button button-secondary">各タイプの説明を見る</Link>
        </nav>

        <style jsx>{`
          @keyframes float {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            25% { transform: translateY(-15px) rotate(2deg); }
            50% { transform: translateY(0) rotate(-1deg); }
            75% { transform: translateY(-8px) rotate(1deg); }
          }
          .character-bubble { animation: float 6s ease-in-out infinite; }
          .button { padding: 1.2rem; text-decoration: none; border-radius: 12px; font-weight: bold; transition: all 0.3s ease; box-shadow: 0 5px 15px rgba(0,0,0,0.1); }
          .button-primary { background: linear-gradient(145deg, #ff8e8e, #ff6b6b); color: white; }
          .button-secondary { background: linear-gradient(145deg, #ffffff, #f0f0f0); color: #665577; border: 1px solid #e0e0e0; }
          .disabled { background: linear-gradient(145deg, #e0e0e0, #d0d0d0) !important; color: #aaaaaa !important; pointer-events: none; }
        `}</style>
      </main>
    </div>
  );
}
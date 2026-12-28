import { useEffect, useRef, useState } from 'react';
import CheckoutButton from './CheckoutButton';

const ALBUMS = [
  { title: 'Doce Espera', img: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=500&auto=format&fit=crop', color: '#CFE4F0' },
  { title: 'Primeiro Olhar', img: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80&w=500&auto=format&fit=crop', color: '#F7D9DD' },
  { title: 'Pequenos Passos', img: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=500&auto=format&fit=crop', color: '#F3E9DC' },
  { title: 'Sorriso de Anjo', img: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?q=80&w=500&auto=format&fit=crop', color: '#E6F1F8' },
  { title: 'Boa Noite, Bebé', img: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?q=80&w=500&auto=format&fit=crop', color: '#FBEAEC' },
  { title: 'Primeiro Banho', img: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?q=80&w=500&auto=format&fit=crop', color: '#CFE4F0' },
  { title: 'Família Cresce', img: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=500&auto=format&fit=crop', color: '#F7D9DD' },
  { title: 'Primeiras Papinhas', img: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=500&auto=format&fit=crop', color: '#F3E9DC' },
  { title: 'Brincar e Crescer', img: 'https://images.unsplash.com/photo-1535905557558-afc4877a26fc?q=80&w=500&auto=format&fit=crop', color: '#E6F1F8' },
  { title: 'Para Sempre Nós', img: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?q=80&w=500&auto=format&fit=crop', color: '#FBEAEC' }
];

export default function AlbumGrid() {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActive((prev) => {
        const next = (prev + 1) % ALBUMS.length;
        scrollToIndex(next);
        return next;
      });
    }, 2600);
    return () => clearInterval(id);
  }, [paused]);

  const scrollToIndex = (i) => {
    const track = trackRef.current;
    if (!track) return;
    const slide = track.children[i];
    if (!slide) return;
    const target = slide.offsetLeft - track.clientWidth / 2 + slide.clientWidth / 2;
    track.scrollTo({ left: target, behavior: 'smooth' });
  };

  const goTo = (i) => {
    setActive(i);
    scrollToIndex(i);
  };

  return (
    <section className="section section-tight text-center">
      <div className="container">
        <h2 className="carousel-title">Os 10 modelos que recebe</h2>
        <p className="carousel-sub">
          Dez álbuns em formato de livro, prontos a imprimir. Deslize para ver todos.
        </p>

        <div
          className="carousel-viewport"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
        >
          <div ref={trackRef} className="carousel-track">
            {ALBUMS.map((album, i) => (
              <div key={i} className="carousel-slide">
                <div className="book-3d" style={{ '--book-bg': album.color }}>
                  <div className="book-cover">
                    <img src={album.img} alt={album.title} loading="lazy" />
                    <div className="book-cover-overlay" />
                    <div className="book-cover-label">
                      <span className="book-cover-title">{album.title}</span>
                      <span className="book-cover-sub">Álbum do Bebé</span>
                    </div>
                  </div>
                  <div className="book-spine-shadow" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="carousel-dots">
          {ALBUMS.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Ver álbum ${i + 1}`}
              className={`carousel-dot ${i === active ? 'active' : ''}`}
            />
          ))}
        </div>

        <div style={{ marginTop: 28 }}>
          <CheckoutButton size="md">QUERO ESTES 10 ÁLBUNS</CheckoutButton>
        </div>
      </div>
    </section>
  );
}
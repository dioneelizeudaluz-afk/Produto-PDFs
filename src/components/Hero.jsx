import CheckoutButton from './CheckoutButton';

// Imagens reais de livros / álbuns em 3D
const HERO_BOOKS = [
  { title: 'Doce Espera', img: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=500&auto=format&fit=crop', rotate: '-8deg' },
  { title: 'Primeiro Olhar', img: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80&w=500&auto=format&fit=crop', rotate: '0deg' },
  { title: 'Pequenos Passos', img: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=500&auto=format&fit=crop', rotate: '8deg' }
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-pink-soft via-cream to-blue-soft">
      <div className="max-w-5xl mx-auto px-5 pt-8 pb-10 sm:pt-14 sm:pb-16 text-center">
        <p className="inline-block text-[11px] sm:text-xs font-bold tracking-widest uppercase text-ink bg-gold/20 border border-gold/40 rounded-full px-4 py-1.5 mb-5">
          Oferta de hoje · 4,97 € · pagamento único
        </p>

        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] text-ink mb-4">
          Os primeiros momentos do seu bebé <span className="text-gold">passam depressa.</span>
        </h1>

        <p className="text-base sm:text-lg text-ink/80 max-w-2xl mx-auto mb-6 leading-relaxed">
          Receba <strong>10 álbuns de memórias do bebé</strong> prontos a imprimir,
          com estilos diferentes, para transformar cada fotografia numa recordação que fica para sempre.
        </p>

        <CheckoutButton size="lg" className="shadow-xl">
          SIM, QUERO GUARDAR ESTAS MEMÓRIAS
        </CheckoutButton>

        <p className="mt-3 text-xs text-ink/70">Acesso imediato após o pagamento</p>

        <div className="mt-8 sm:mt-10 flex items-end justify-center gap-3 sm:gap-6 max-w-lg mx-auto" style={{ perspective: '1200px' }}>
          {HERO_BOOKS.map((book, i) => (
            <div
              key={i}
              className="book-3d w-24 sm:w-32 md:w-36"
              style={{
                transform: `rotate(${book.rotate}) rotateY(${i === 1 ? '0deg' : i === 0 ? '18deg' : '-18deg'})`,
                zIndex: i === 1 ? 3 : 1
              }}
            >
              <div className="book-cover aspect-[3/4]">
                <img src={book.img} alt={book.title} loading="eager" />
              </div>
              <div className="book-spine-shadow" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
import CheckoutButton from './CheckoutButton';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-cream via-pink-soft to-blue-soft">
      <div className="max-w-6xl mx-auto px-5 pt-10 pb-16 sm:pt-16 sm:pb-24">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="animate-fade-up">
            <p className="text-gold font-semibold tracking-widest uppercase text-xs mb-3">
              Para pais que querem guardar cada momento
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-ink mb-5">
              Os primeiros momentos do seu bebé passam depressa.{' '}
              <span className="text-gold">Guarde-os para sempre.</span>
            </h1>
            <p className="text-base sm:text-lg text-ink/80 mb-7 leading-relaxed">
              Transforme cada fotografia numa recordação que poderá guardar para sempre.
              Receba <strong>10 álbuns de memórias do bebé</strong> prontos a imprimir,
              com estilos diferentes para escolher, preencher e colar as suas fotografias favoritas.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <CheckoutButton size="lg">QUERO OS MEUS 10 ÁLBUNS</CheckoutButton>
              <a
                href="#modelos"
                className="inline-flex items-center justify-center px-6 py-4 rounded-full font-semibold text-ink border border-ink/20 hover:bg-white/60 transition-colors"
              >
                Ver os 10 modelos
              </a>
            </div>
            <p className="mt-5 text-sm text-ink/70">
              <strong className="text-gold text-lg">4,97 €</strong> · Pagamento único. Sem mensalidades.
            </p>
          </div>

          <div className="relative animate-floaty">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 rounded-2xl overflow-hidden book-shadow">
                <img
                  src="https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=800&auto=format&fit=crop"
                  alt="Álbum de memórias do bebé"
                  className="w-full h-56 sm:h-72 object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden book-shadow">
                <img
                  src="https://images.unsplash.com/photo-1544126592-807ade215a0b?q=80&w=400&auto=format&fit=crop"
                  alt="Modelo de álbum 2"
                  className="w-full h-32 sm:h-40 object-cover"
                  loading="lazy"
                />
              </div>
              <div className="rounded-2xl overflow-hidden book-shadow">
                <img
                  src="https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?q=80&w=400&auto=format&fit=crop"
                  alt="Modelo de álbum 3"
                  className="w-full h-32 sm:h-40 object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
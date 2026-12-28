import CheckoutButton from './CheckoutButton';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-pink-soft via-cream to-blue-soft">
      <div className="max-w-5xl mx-auto px-5 pt-8 pb-10 sm:pt-14 sm:pb-16 text-center">
        <p className="inline-block text-[11px] sm:text-xs font-bold tracking-widest uppercase text-ink bg-gold/20 border border-gold/40 rounded-full px-4 py-1.5 mb-5">
          Oferta de hoje · 4,97 € · pagamento único
        </p>

        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] text-ink mb-5">
          Os primeiros momentos do seu bebé <span className="text-gold">passam depressa.</span>
        </h1>

        <p className="text-lg sm:text-xl text-ink/80 max-w-2xl mx-auto mb-8 leading-relaxed">
          Receba <strong>10 álbuns de memórias do bebé</strong> prontos a imprimir,
          com estilos diferentes, para transformar cada fotografia numa recordação que fica para sempre.
        </p>

        <CheckoutButton size="lg" className="shadow-xl">
          SIM, QUERO GUARDAR ESTAS MEMÓRIAS
        </CheckoutButton>

        <p className="mt-4 text-sm text-ink/70">Acesso imediato após o pagamento</p>

        <div className="mt-10 sm:mt-12 grid grid-cols-3 gap-3 sm:gap-5 max-w-3xl mx-auto">
          <div className="rounded-2xl overflow-hidden book-shadow">
            <img
              src="https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=500&auto=format&fit=crop"
              alt="Álbum de memórias do bebé"
              className="w-full h-40 sm:h-56 object-cover"
            />
          </div>
          <div className="rounded-2xl overflow-hidden book-shadow transform sm:-translate-y-3">
            <img
              src="https://images.unsplash.com/photo-1544126592-807ade215a0b?q=80&w=500&auto=format&fit=crop"
              alt="Modelo de álbum"
              className="w-full h-40 sm:h-56 object-cover"
              loading="lazy"
            />
          </div>
          <div className="rounded-2xl overflow-hidden book-shadow">
            <img
              src="https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?q=80&w=500&auto=format&fit=crop"
              alt="Modelo de álbum"
              className="w-full h-40 sm:h-56 object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
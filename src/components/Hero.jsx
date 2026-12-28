import CheckoutButton from './CheckoutButton';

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

        <div className="mt-8 sm:mt-10 max-w-2xl mx-auto rounded-3xl overflow-hidden book-shadow">
          <img
            src="/images/albuns-bebe-capa.jpg"
            alt="10 Álbuns de Memórias do Bebé"
            className="w-full h-auto object-cover"
            loading="eager"
          />
        </div>
      </div>
    </section>
  );
}
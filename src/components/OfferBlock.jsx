import CheckoutButton from './CheckoutButton';

export default function OfferBlock() {
  return (
    <section id="oferta" className="py-12 sm:py-16 bg-cream">
      <div className="max-w-2xl mx-auto px-5">
        <div className="bg-white rounded-4xl p-7 sm:p-10 soft-shadow text-center border border-pink">
          <p className="text-gold font-semibold tracking-widest uppercase text-[11px] mb-2">
            Oferta de hoje
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink mb-5">
            10 Álbuns de Memórias do Bebé
          </h2>

          <div className="flex items-end justify-center gap-1 mb-1">
            <span className="font-serif text-5xl sm:text-6xl font-bold text-gold">4,97 €</span>
          </div>
          <p className="text-sm text-ink/70 mb-6">Pagamento único. Sem mensalidades.</p>

          <ul className="text-left max-w-xs mx-auto space-y-2 text-sm text-ink/80 mb-7">
            <li className="flex items-start gap-2"><span className="text-gold font-bold">✓</span> 10 álbuns prontos a imprimir</li>
            <li className="flex items-start gap-2"><span className="text-gold font-bold">✓</span> Páginas para fotografias e legendas</li>
            <li className="flex items-start gap-2"><span className="text-gold font-bold">✓</span> Acesso imediato após o pagamento</li>
            <li className="flex items-start gap-2"><span className="text-gold font-bold">✓</span> Paga uma única vez, para sempre</li>
          </ul>

          <CheckoutButton size="lg" full>
            SIM, QUERO GUARDAR ESTAS MEMÓRIAS
          </CheckoutButton>
        </div>
      </div>
    </section>
  );
}
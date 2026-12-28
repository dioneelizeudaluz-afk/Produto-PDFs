import CheckoutButton from './CheckoutButton';

export default function Offer() {
  return (
    <section id="oferta" className="py-16 sm:py-24 bg-cream">
      <div className="max-w-3xl mx-auto px-5">
        <div className="bg-white rounded-4xl p-8 sm:p-12 soft-shadow text-center border border-pink">
          <p className="text-gold font-semibold tracking-widest uppercase text-xs mb-3">Oferta especial</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink mb-4">
            10 Álbuns de Memórias do Bebé
          </h2>
          <p className="text-ink/70 mb-8 max-w-xl mx-auto">
            Dez modelos diferentes, prontos a imprimir, para transformar as fotografias
            do seu bebé em recordações que ficam para sempre.
          </p>

          <div className="flex items-end justify-center gap-2 mb-2">
            <span className="font-serif text-5xl sm:text-6xl font-bold text-gold">4,97 €</span>
          </div>
          <p className="text-sm text-ink/70 mb-8">Pagamento único. Sem mensalidades.</p>

          <CheckoutButton size="lg" full>
            SIM, QUERO GUARDAR ESTAS MEMÓRIAS
          </CheckoutButton>

          <ul className="mt-8 text-left max-w-md mx-auto space-y-3 text-sm text-ink/80">
            <li className="flex items-start gap-2">
              <span className="text-gold font-bold">✓</span>
              10 álbuns com estilos diferentes
            </li>
            <li className="flex items-start gap-2">
              <span className="text-gold font-bold">✓</span>
              Páginas preparadas para fotografias e legendas
            </li>
            <li className="flex items-start gap-2">
              <span className="text-gold font-bold">✓</span>
              Ficheiros digitais prontos a imprimir
            </li>
            <li className="flex items-start gap-2">
              <span className="text-gold font-bold">✓</span>
              Acesso imediato após o pagamento
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
import CheckoutButton from './CheckoutButton';

export default function OfferBlock() {
  return (
    <section id="oferta" className="section">
      <div className="container">
        <div className="offer-wrap">
          <p className="offer-tag">Oferta de hoje</p>
          <h2 className="offer-title">10 Álbuns de Memórias do Bebé</h2>

          <div className="offer-price">4,97 €</div>
          <p className="offer-price-note">Pagamento único. Sem mensalidades.</p>

          <ul className="offer-list">
            <li><span className="check">✓</span> 10 álbuns prontos a imprimir</li>
            <li><span className="check">✓</span> Páginas para fotografias e legendas</li>
            <li><span className="check">✓</span> Acesso imediato após o pagamento</li>
            <li><span className="check">✓</span> Paga uma única vez, para sempre</li>
          </ul>

          <CheckoutButton size="lg" full>
            SIM, QUERO GUARDAR ESTAS MEMÓRIAS
          </CheckoutButton>
        </div>
      </div>
    </section>
  );
}
import CheckoutButton from './CheckoutButton';

export default function Hero() {
  return (
    <section className="hero">
      <div className="container text-center">
        <p className="hero-badge">Oferta de hoje · 4,97 € · pagamento único</p>

        <h1 className="hero-title">
          Os primeiros momentos do seu bebé <span className="gold">passam depressa.</span>
        </h1>

        <p className="hero-subtitle">
          Receba <strong>10 álbuns de memórias do bebé</strong> prontos a imprimir,
          com estilos diferentes, para transformar cada fotografia numa recordação que fica para sempre.
        </p>

        <CheckoutButton size="lg">
          SIM, QUERO GUARDAR ESTAS MEMÓRIAS
        </CheckoutButton>

        <p className="hero-note">Acesso imediato após o pagamento</p>

        <div className="hero-cover">
          <img
            src="/images/albuns-bebe-capa.jpg"
            alt="10 Álbuns de Memórias do Bebé"
          />
        </div>
      </div>
    </section>
  );
}
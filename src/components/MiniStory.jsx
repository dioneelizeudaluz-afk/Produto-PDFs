import CheckoutButton from './CheckoutButton';

export default function MiniStory() {
  return (
    <section className="section story text-center">
      <div className="container">
        <h2 className="story-title">
          Um dia, estas fotografias vão valer mais do que qualquer coisa
        </h2>
        <p className="story-text">
          O primeiro sorriso. Os dedinhos que agarram os seus. A primeira noite em casa.
          Momentos que passam num instante e que merecem mais do que ficar perdidos
          num telemóvel cheio de imagens esquecidas.
        </p>
        <p className="story-text">
          Imprima. Cole. Escreva. Folheie. Um livro feito por si, com a história do seu bebé.
        </p>
        <div style={{ marginTop: 24 }}>
          <CheckoutButton size="md">GUARDAR ESTAS MEMÓRIAS</CheckoutButton>
        </div>
      </div>
    </section>
  );
}
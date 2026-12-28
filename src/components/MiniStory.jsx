import CheckoutButton from './CheckoutButton';

export default function MiniStory() {
  return (
    <section className="py-12 sm:py-16 bg-gradient-to-b from-blue-soft to-cream">
      <div className="max-w-3xl mx-auto px-5 text-center">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink mb-4 leading-tight">
          Um dia, estas fotografias vão valer mais do que qualquer coisa
        </h2>
        <p className="text-base sm:text-lg text-ink/80 leading-relaxed mb-6">
          O primeiro sorriso. Os dedinhos que agarram os seus. A primeira noite em casa.
          Momentos que passam num instante e que merecem mais do que ficar perdidos
          num telemóvel cheio de imagens esquecidas.
        </p>
        <p className="text-base sm:text-lg text-ink/80 leading-relaxed mb-8">
          Imprima. Cole. Escreva. Folheie. Um livro feito por si, com a história do seu bebé.
        </p>
        <CheckoutButton size="md">GUARDAR ESTAS MEMÓRIAS</CheckoutButton>
      </div>
    </section>
  );
}
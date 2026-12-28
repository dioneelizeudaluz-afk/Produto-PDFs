import CheckoutButton from './CheckoutButton';

export default function FinalCTA() {
  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-pink-soft to-blue-soft">
      <div className="max-w-3xl mx-auto px-5 text-center">
        <div className="text-4xl mb-4">💗</div>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink mb-4 leading-tight">
          Um dia, vai querer voltar a ver estes momentos
        </h2>
        <p className="text-ink/80 mb-8 max-w-xl mx-auto">
          Não deixe que as primeiras fotografias do seu bebé fiquem esquecidas no telemóvel.
          Dê-lhes um lugar especial — num álbum feito por si, para guardar para sempre.
        </p>
        <CheckoutButton size="lg">
          ADQUIRIR AGORA POR 4,97 €
        </CheckoutButton>
        <p className="mt-4 text-sm text-ink/70">Pagamento único. Sem mensalidades.</p>
      </div>
    </section>
  );
}
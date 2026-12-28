export default function Trust() {
  return (
    <section className="py-16 sm:py-24 bg-blue-soft">
      <div className="max-w-5xl mx-auto px-5">
        <div className="text-center mb-12">
          <p className="text-gold font-semibold tracking-widest uppercase text-xs mb-3">Confiança</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink mb-4">
            Informações importantes sobre o produto
          </h2>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 soft-shadow text-center">
            <div className="text-3xl mb-3">📦</div>
            <h3 className="font-serif font-bold text-ink mb-2">Produto digital</h3>
            <p className="text-sm text-ink/70">
              Recebe os ficheiros em formato digital, prontos a imprimir. Não há envio físico.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 soft-shadow text-center">
            <div className="text-3xl mb-3">🔐</div>
            <h3 className="font-serif font-bold text-ink mb-2">Pagamento seguro</h3>
            <p className="text-sm text-ink/70">
              O pagamento é processado através de uma plataforma segura e certificada.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 soft-shadow text-center">
            <div className="text-3xl mb-3">💬</div>
            <h3 className="font-serif font-bold text-ink mb-2">Apoio ao cliente</h3>
            <p className="text-sm text-ink/70">
              Se tiver alguma dúvida, pode contactar-nos por e-mail e responderemos com brevidade.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
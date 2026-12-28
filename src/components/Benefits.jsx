const BENEFITS = [
  { icon: '📚', title: '10 álbuns com estilos diferentes', desc: 'Escolha o seu favorito ou use vários. Cada modelo tem uma identidade própria.' },
  { icon: '📄', title: 'Páginas pensadas para fotografias', desc: 'Espaços generosos para colar fotografias, escrever legendas e guardar memórias.' },
  { icon: '🖨️', title: 'Pronto a imprimir', desc: 'Ficheiros digitais preparados para imprimir em casa ou numa gráfica.' },
  { icon: '⚡', title: 'Acesso imediato', desc: 'Recebe o acesso logo após a confirmação do pagamento. Sem esperas.' },
  { icon: '💝', title: 'Uma recordação para sempre', desc: 'Um livro feito por si, com a história dos primeiros momentos do seu bebé.' },
  { icon: '🔒', title: 'Pagamento único e seguro', desc: 'Paga apenas 4,97 €, uma única vez. Sem mensalidades nem surpresas.' }
];

export default function Benefits() {
  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-cream to-pink-soft">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center mb-12">
          <p className="text-gold font-semibold tracking-widest uppercase text-xs mb-3">Benefícios</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink mb-4">
            Tudo o que precisa para começar a guardar memórias
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {BENEFITS.map((b, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 soft-shadow">
              <div className="text-3xl mb-3">{b.icon}</div>
              <h3 className="font-serif text-xl font-bold text-ink mb-2">{b.title}</h3>
              <p className="text-sm text-ink/70 leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
const STEPS = [
  { n: '01', title: 'Escolha', desc: 'Veja os 10 modelos e escolha o álbum (ou álbuns) que mais gosta para cada fase do bebé.', icon: '👀' },
  { n: '02', title: 'Descarregue', desc: 'Após a compra, recebe o acesso imediato aos ficheiros digitais prontos a imprimir.', icon: '⬇️' },
  { n: '03', title: 'Imprima', desc: 'Imprima em casa ou numa gráfica. O material foi preparado para uma impressão simples e bonita.', icon: '🖨️' },
  { n: '04', title: 'Coloque as fotografias', desc: 'Cole as fotografias, escreva as legendas e crie o seu próprio livro de recordações.', icon: '📷' }
];

export default function HowItWorks() {
  return (
    <section className="py-16 sm:py-24 bg-cream">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center mb-12">
          <p className="text-gold font-semibold tracking-widest uppercase text-xs mb-3">Como funciona</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink mb-4">
            Em quatro passos simples, tem um álbum para toda a vida
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((s, i) => (
            <div key={i} className="relative bg-white rounded-2xl p-6 soft-shadow">
              <div className="absolute -top-4 left-6 bg-gold text-ink text-xs font-bold rounded-full px-3 py-1">
                {s.n}
              </div>
              <div className="text-3xl mb-3">{s.icon}</div>
              <h3 className="font-serif text-xl font-bold text-ink mb-2">{s.title}</h3>
              <p className="text-sm text-ink/70 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
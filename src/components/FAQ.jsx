import { useState } from 'react';

const FAQS = [
  { q: 'O que recebo exatamente ao comprar?', a: 'Recebe 10 álbuns de memórias do bebé em formato digital, cada um com um estilo diferente, prontos a imprimir e a preencher com as fotografias do seu bebé.' },
  { q: 'Preciso de imprimir em casa?', a: 'Pode imprimir em casa ou numa gráfica da sua confiança. Os ficheiros foram preparados para uma impressão simples e com bom resultado.' },
  { q: 'Como recebo o produto depois de pagar?', a: 'Após a confirmação do pagamento, recebe o acesso imediato aos ficheiros digitais, com instruções claras para descarregar e imprimir.' },
  { q: 'O pagamento é único?', a: 'Sim. Paga apenas 4,97 € uma única vez. Não existem mensalidades nem cobranças adicionais.' },
  { q: 'Posso usar os álbuns para mais do que um bebé?', a: 'Sim. Os ficheiros são seus e pode imprimir os modelos que quiser, quantas vezes precisar, para diferentes fases ou para diferentes filhos.' },
  { q: 'E se tiver dificuldades em descarregar ou imprimir?', a: 'Basta contactar-nos por e-mail. Teremos todo o gosto em ajudar a resolver qualquer dificuldade.' }
];

export default function FAQ() {
  const [open, setOpen] = useState(null);

  return (
    <section className="py-16 sm:py-24 bg-cream">
      <div className="max-w-3xl mx-auto px-5">
        <div className="text-center mb-12">
          <p className="text-gold font-semibold tracking-widest uppercase text-xs mb-3">Perguntas frequentes</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink mb-4">
            Dúvidas? Temos respostas.
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="bg-white rounded-2xl soft-shadow overflow-hidden">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between text-left px-5 py-4 gap-4"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-ink">{item.q}</span>
                  <span className={`text-gold text-2xl leading-none transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}>
                    +
                  </span>
                </button>
                <div className={`px-5 overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 pb-5' : 'max-h-0'}`}>
                  <p className="text-sm text-ink/70 leading-relaxed">{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
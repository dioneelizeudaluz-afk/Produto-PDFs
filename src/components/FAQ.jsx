import { useState } from 'react';

const FAQS = [
  { q: 'O que recebo exatamente?', a: '10 álbuns digitais de memórias do bebé, com estilos diferentes, prontos a imprimir e a preencher com as fotografias.' },
  { q: 'Como recebo o produto?', a: 'Após o pagamento, recebe o acesso imediato aos ficheiros digitais, com instruções para descarregar e imprimir.' },
  { q: 'O pagamento é único?', a: 'Sim. Paga apenas 4,97 € uma única vez. Sem mensalidades.' },
  { q: 'Preciso de imprimir em casa?', a: 'Pode imprimir em casa ou numa gráfica. Os ficheiros foram preparados para uma impressão simples e bonita.' }
];

export default function FAQ() {
  const [open, setOpen] = useState(null);

  return (
    <section className="py-12 sm:py-16 bg-blue-soft">
      <div className="max-w-2xl mx-auto px-5">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink text-center mb-8">
          Dúvidas frequentes
        </h2>

        <div className="space-y-2">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="bg-white rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between text-left px-4 py-3 gap-4"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-ink text-sm sm:text-base">{item.q}</span>
                  <span className={`text-gold text-2xl leading-none transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}>
                    +
                  </span>
                </button>
                <div className={`px-4 overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 pb-4' : 'max-h-0'}`}>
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
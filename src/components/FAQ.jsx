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
    <section className="section faq">
      <div className="container">
        <h2 className="faq-title">Dúvidas frequentes</h2>
        <div className="faq-list">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="faq-item">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="faq-q"
                  aria-expanded={isOpen}
                >
                  <span>{item.q}</span>
                  <span className={`faq-plus ${isOpen ? 'open' : ''}`}>+</span>
                </button>
                <div className={`faq-a ${isOpen ? 'open' : ''}`}>
                  <p>{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
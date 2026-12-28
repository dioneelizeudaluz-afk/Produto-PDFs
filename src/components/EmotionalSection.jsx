export default function EmotionalSection() {
  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-blue-soft to-cream">
      <div className="max-w-4xl mx-auto px-5 text-center">
        <div className="text-4xl mb-4">🤍</div>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink mb-6 leading-tight">
          Um dia, estas fotografias vão valer mais do que qualquer coisa
        </h2>
        <p className="text-lg text-ink/80 leading-relaxed mb-5">
          O primeiro sorriso. A primeira noite em casa. Os dedinhos que agarram os seus.
          São momentos que passam num instante — e que merecem mais do que ficar perdidos
          num telemóvel cheio de imagens esquecidas.
        </p>
        <p className="text-lg text-ink/80 leading-relaxed mb-8">
          Com estes álbuns, cada fotografia ganha um lugar especial. Pode imprimir,
          colar, escrever e folhear. Um livro feito por si, com a história do seu bebé
          — para revisitar hoje, amanhã e daqui a muitos anos.
        </p>
        <div className="grid sm:grid-cols-3 gap-4 text-left">
          <div className="bg-white/70 rounded-2xl p-5">
            <div className="text-2xl mb-2">📸</div>
            <h3 className="font-serif font-bold text-ink mb-1">Fotografias com história</h3>
            <p className="text-sm text-ink/70">Cada página é um convite para reviver os primeiros meses.</p>
          </div>
          <div className="bg-white/70 rounded-2xl p-5">
            <div className="text-2xl mb-2">✍️</div>
            <h3 className="font-serif font-bold text-ink mb-1">Palavras que ficam</h3>
            <p className="text-sm text-ink/70">Espaço para escrever datas, nomes e pequenas memórias.</p>
          </div>
          <div className="bg-white/70 rounded-2xl p-5">
            <div className="text-2xl mb-2">💝</div>
            <h3 className="font-serif font-bold text-ink mb-1">Um legado de amor</h3>
            <p className="text-sm text-ink/70">Um presente que o seu filho vai querer folhear quando crescer.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
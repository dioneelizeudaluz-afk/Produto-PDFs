const PAGES = [
  { img: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=600&auto=format&fit=crop', label: 'Página com espaço para foto principal' },
  { img: 'https://images.unsplash.com/photo-1544126592-807ade215a0b?q=80&w=600&auto=format&fit=crop', label: 'Página de duas fotografias com legenda' },
  { img: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?q=80&w=600&auto=format&fit=crop', label: 'Página com molduras decorativas' }
];

export default function InteriorPages() {
  return (
    <section className="py-16 sm:py-24 bg-beige">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center mb-12">
          <p className="text-gold font-semibold tracking-widest uppercase text-xs mb-3">Por dentro</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink mb-4">
            Espreite algumas páginas interiores
          </h2>
          <p className="text-ink/70 max-w-2xl mx-auto">
            Páginas pensadas para receber fotografias, legendas e pequenos detalhes.
            Layout limpo, elegante e fácil de preencher.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          {PAGES.map((p, i) => (
            <figure key={i} className="bg-white rounded-2xl p-3 soft-shadow">
              <div className="rounded-xl overflow-hidden">
                <img
                  src={p.img}
                  alt={p.label}
                  className="w-full h-64 object-cover"
                  loading="lazy"
                />
              </div>
              <figcaption className="text-sm text-ink/70 text-center mt-3 px-2 pb-1">
                {p.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
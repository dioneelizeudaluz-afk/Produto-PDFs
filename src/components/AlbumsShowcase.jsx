const ALBUMS = [
  { title: 'Doce Espera', desc: 'Para registar a gravidez e os primeiros dias em casa.', img: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=600&auto=format&fit=crop' },
  { title: 'Primeiro Olhar', desc: 'Ideal para o primeiro ultrassom e o nascimento.', img: 'https://images.unsplash.com/photo-1544126592-807ade215a0b?q=80&w=600&auto=format&fit=crop' },
  { title: 'Pequenos Passos', desc: 'Para os primeiros passos e as primeiras descobertas.', img: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?q=80&w=600&auto=format&fit=crop' },
  { title: 'Sorriso de Anjo', desc: 'Páginas suaves para os sorrisos mais doces.', img: 'https://images.unsplash.com/photo-1519340241574-2cec6aef0c01?q=80&w=600&auto=format&fit=crop' },
  { title: 'Boa Noite, Bebé', desc: 'Para os momentos de sono e as sestas tranquilas.', img: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?q=80&w=600&auto=format&fit=crop' },
  { title: 'Primeiro Banho', desc: 'Recordações das rotinas mais ternas do dia a dia.', img: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?q=80&w=600&auto=format&fit=crop' },
  { title: 'Família Cresce', desc: 'Espaço para os abraços e as visitas especiais.', img: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?q=80&w=600&auto=format&fit=crop' },
  { title: 'Primeiras Papinhas', desc: 'Para as primeiras refeições e as caras mais divertidas.', img: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=600&auto=format&fit=crop' },
  { title: 'Brincar e Crescer', desc: 'Ideal para os brinquedos e as gargalhadas.', img: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=600&auto=format&fit=crop' },
  { title: 'Para Sempre Nós', desc: 'Um álbum especial para fechar com as memórias mais queridas.', img: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?q=80&w=600&auto=format&fit=crop' }
];

export default function AlbumsShowcase() {
  return (
    <section id="modelos" className="py-16 sm:py-24 bg-cream">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center mb-12">
          <p className="text-gold font-semibold tracking-widest uppercase text-xs mb-3">Os 10 modelos</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink mb-4">
            Dez álbuns, dez formas de guardar a mesma ternura
          </h2>
          <p className="text-ink/70 max-w-2xl mx-auto">
            Cada álbum tem um estilo próprio, pensado para diferentes fases e momentos.
            Escolha o seu favorito — ou use vários — e crie uma coleção de memórias única.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {ALBUMS.map((album, i) => (
            <article
              key={i}
              className="group bg-white rounded-2xl overflow-hidden soft-shadow hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={album.img}
                  alt={`Álbum ${album.title}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-4">
                <h3 className="font-serif font-bold text-ink text-lg leading-tight mb-1">{album.title}</h3>
                <p className="text-sm text-ink/70 leading-snug">{album.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
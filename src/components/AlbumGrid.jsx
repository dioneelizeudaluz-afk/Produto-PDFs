import CheckoutButton from './CheckoutButton';

const ALBUMS = [
  { title: 'Doce Espera', img: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=400&auto=format&fit=crop' },
  { title: 'Primeiro Olhar', img: 'https://images.unsplash.com/photo-1544126592-807ade215a0b?q=80&w=400&auto=format&fit=crop' },
  { title: 'Pequenos Passos', img: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?q=80&w=400&auto=format&fit=crop' },
  { title: 'Sorriso de Anjo', img: 'https://images.unsplash.com/photo-1519340241574-2cec6aef0c01?q=80&w=400&auto=format&fit=crop' },
  { title: 'Boa Noite, Bebé', img: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?q=80&w=400&auto=format&fit=crop' },
  { title: 'Primeiro Banho', img: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?q=80&w=400&auto=format&fit=crop' },
  { title: 'Família Cresce', img: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?q=80&w=400&auto=format&fit=crop' },
  { title: 'Primeiras Papinhas', img: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=400&auto=format&fit=crop' },
  { title: 'Brincar e Crescer', img: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=400&auto=format&fit=crop' },
  { title: 'Para Sempre Nós', img: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?q=80&w=400&auto=format&fit=crop' }
];

export default function AlbumGrid() {
  return (
    <section id="modelos" className="py-12 sm:py-16 bg-cream">
      <div className="max-w-5xl mx-auto px-5">
        <div className="text-center mb-8">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink mb-2">
            Os 10 modelos que recebe
          </h2>
          <p className="text-sm text-ink/70">
            Dez estilos diferentes. Escolha o favorito ou use vários.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4">
          {ALBUMS.map((album, i) => (
            <div
              key={i}
              className="group bg-white rounded-xl overflow-hidden soft-shadow"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={album.img}
                  alt={album.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-2 sm:p-3 text-center">
                <p className="font-serif font-semibold text-ink text-xs sm:text-sm leading-tight">
                  {album.title}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <CheckoutButton size="md">QUERO ESTES 10 ÁLBUNS</CheckoutButton>
        </div>
      </div>
    </section>
  );
}
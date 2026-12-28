export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-cream/70 py-8 pb-24 sm:pb-8">
      <div className="max-w-3xl mx-auto px-5 text-center text-xs space-y-2">
        <p className="text-cream font-serif font-bold text-sm">10 Álbuns de Memórias do Bebé</p>
        <p>Produto digital · Pagamento único de 4,97 € · Acesso imediato</p>
        <p>Contacto: <a className="underline hover:text-gold" href="mailto:apoio@exemplo.pt">apoio@exemplo.pt</a></p>
        <p className="text-cream/50">© {year} · Todos os direitos reservados</p>
      </div>
    </footer>
  );
}
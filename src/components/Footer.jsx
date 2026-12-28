export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-cream/80 pt-12 pb-24 sm:pb-12">
      <div className="max-w-6xl mx-auto px-5">
        <div className="grid sm:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-serif text-cream font-bold text-lg mb-3">10 Álbuns de Memórias do Bebé</h3>
            <p className="text-sm leading-relaxed">
              Produto digital pronto a imprimir. Transforme cada fotografia numa
              recordação que poderá guardar para sempre.
            </p>
          </div>
          <div>
            <h4 className="text-cream font-semibold mb-3">Informações</h4>
            <ul className="text-sm space-y-2">
              <li>Produto digital — sem envio físico</li>
              <li>Pagamento único de 4,97 €</li>
              <li>Acesso imediato após pagamento</li>
            </ul>
          </div>
          <div>
            <h4 className="text-cream font-semibold mb-3">Contacto</h4>
            <ul className="text-sm space-y-2">
              <li>E-mail: <a className="underline hover:text-gold" href="mailto:apoio@exemplo.pt">apoio@exemplo.pt</a></li>
              <li>Resposta em até 48 horas úteis</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-cream/20 pt-6 text-xs text-cream/60 flex flex-col sm:flex-row justify-between gap-3">
          <p>© {year} 10 Álbuns de Memórias do Bebé. Todos os direitos reservados.</p>
          <p>Este site não faz parte do Facebook, Google ou Instagram.</p>
        </div>
      </div>
    </footer>
  );
}
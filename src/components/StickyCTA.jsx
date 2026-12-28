import CheckoutButton from './CheckoutButton';

export default function StickyCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 sm:hidden bg-white/95 backdrop-blur border-t border-pink px-4 py-3 flex items-center justify-between gap-3 shadow-[0_-8px_24px_-12px_rgba(0,0,0,0.15)]">
      <div className="leading-tight">
        <p className="text-[10px] text-ink/60 uppercase tracking-wide">Oferta</p>
        <p className="font-serif font-bold text-ink text-lg">4,97 €</p>
      </div>
      <CheckoutButton size="sm" className="flex-1 max-w-[60%]">
        QUERO AGORA
      </CheckoutButton>
    </div>
  );
}
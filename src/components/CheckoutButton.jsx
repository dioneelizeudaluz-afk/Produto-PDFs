const CHECKOUT_URL = 'https://checkout.escalepay.com/4489924';

export default function CheckoutButton({ children, className = '', size = 'md', full = false }) {
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  };

  return (
    <a
      href={CHECKOUT_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full font-bold text-ink bg-gold hover:bg-[#b8921f] transition-all duration-200 shadow-md hover:shadow-lg active:scale-[0.98] ${sizes[size]} ${full ? 'w-full' : ''} ${className}`}
    >
      {children}
    </a>
  );
}

export { CHECKOUT_URL };
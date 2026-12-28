const CHECKOUT_URL = 'https://checkout.escalepay.com/4489924';

export default function CheckoutButton({ children, size = 'md', full = false, className = '' }) {
  const sizeClass = size === 'lg' ? 'cta-lg' : size === 'sm' ? 'cta-sm' : 'cta-md';
  return (
    <a
      href={CHECKOUT_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`cta ${sizeClass} ${full ? 'cta-full' : ''} ${className}`}
    >
      {children}
    </a>
  );
}

export { CHECKOUT_URL };
export default function Button({ 
  children, 
  variant = 'primary', 
  className = '', 
  onClick,
  type = 'button',
  ...props 
}) {
  const baseClasses = 'inline-block text-center font-medium tracking-wide transition-all duration-300 cursor-pointer';
  const variants = {
    primary: 'btn-primary',
    outline: 'btn-outline',
    link: 'text-luxury-charcoal hover:text-luxury-gold underline-offset-4 hover:underline'
  };

  return (
    <button 
      type={type}
      className={`${baseClasses} ${variants[variant]} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
}
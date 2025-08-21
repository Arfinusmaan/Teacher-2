export const ThemedButton = ({ 
  children, 
  variant = 'primary',
  className = '',
  ...props 
}) => {
  const variants = {
    primary: `
      bg-[var(--theme-primary)] text-white 
      hover:bg-[var(--theme-primary-hover)] 
      focus-visible:ring-2 focus-visible:ring-[var(--theme-primary)] focus-visible:ring-offset-2
      active:scale-95
    `,
    outline: `
      border-2 border-[var(--theme-primary)] text-[var(--theme-primary)]
      hover:bg-[var(--theme-primary)] hover:text-white
      focus-visible:ring-2 focus-visible:ring-[var(--theme-primary)] focus-visible:ring-offset-2
    `,
    ghost: `
      text-[var(--theme-primary)] hover:bg-gray-50
      focus-visible:ring-2 focus-visible:ring-[var(--theme-primary)] focus-visible:ring-offset-2
    `,
  };

  return (
    <button 
      className={`
        px-6 py-3 rounded-lg font-medium
        transition-all duration-200 ease-out
        hover:transform hover:rotate-1 hover:-translate-y-1
        focus-visible:outline-none focus-visible:ring-offset-white
        disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
        ${variants[variant]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
};
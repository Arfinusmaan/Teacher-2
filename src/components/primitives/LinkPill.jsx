export const LinkPill = ({ 
  href, 
  children, 
  active = false,
  className = '',
  ...props 
}) => {
  const handleClick = (e) => {
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <a 
      href={href}
      onClick={handleClick}
      className={`
        inline-flex items-center gap-2 px-4 py-2 rounded-full
        text-sm font-medium transition-all duration-200
        hover:bg-gray-50 hover:underline decoration-2 underline-offset-4
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-primary)] focus-visible:ring-offset-2
        ${active ? 'bg-gray-100' : ''}
        ${className}
      `}
      {...props}
    >
      {active && (
        <div className="w-2 h-2 rounded-full bg-[var(--theme-primary)]" />
      )}
      {children}
    </a>
  );
};
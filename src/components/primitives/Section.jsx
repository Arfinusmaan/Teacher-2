import { useReveal } from '../../hooks/useReveal';

export const Section = ({ 
  children, 
  className = '', 
  id,
  ...props 
}) => {
  const [ref, isRevealed] = useReveal();

  return (
    <section
      ref={ref}
      id={id}
      className={`
        max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-24
        transition-all duration-700 ease-out
        ${isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
        ${className}
      `}
      data-revealed={isRevealed}
      {...props}
    >
      {children}
    </section>
  );
};
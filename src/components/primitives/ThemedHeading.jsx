export const ThemedHeading = ({ 
  as: Component = 'h2', 
  children, 
  className = '',
  ...props 
}) => {
  return (
    <Component 
      className={`
        font-display font-bold leading-[1]
        text-[var(--theme-primary-dark)]
        transition-colors duration-200
        ${className}
      `}
      {...props}
    >
      {children}
    </Component>
  );
};
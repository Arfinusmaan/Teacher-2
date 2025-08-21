export const ThemedIcon = ({ 
  icon: Icon, 
  className = '',
  ...props 
}) => {
  return (
    <Icon 
      className={`
        text-[var(--theme-primary)]
        transition-colors duration-200
        ${className}
      `}
      {...props}
    />
  );
};
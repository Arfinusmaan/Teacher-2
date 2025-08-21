export const Input = ({ 
  type = 'text',
  className = '',
  ...props 
}) => {
  return (
    <input 
      type={type}
      className={`
        w-full px-4 py-3 bg-white border border-gray-300 rounded-lg
        focus:outline-none focus:ring-2 focus:ring-[var(--theme-primary)] focus:border-[var(--theme-primary)]
        transition-all duration-200
        disabled:bg-gray-50 disabled:text-gray-500
        ${className}
      `}
      {...props}
    />
  );
};

export const Textarea = ({ 
  className = '',
  rows = 4,
  ...props 
}) => {
  return (
    <textarea 
      rows={rows}
      className={`
        w-full px-4 py-3 bg-white border border-gray-300 rounded-lg
        focus:outline-none focus:ring-2 focus:ring-[var(--theme-primary)] focus:border-[var(--theme-primary)]
        transition-all duration-200
        disabled:bg-gray-50 disabled:text-gray-500
        resize-none
        ${className}
      `}
      {...props}
    />
  );
};
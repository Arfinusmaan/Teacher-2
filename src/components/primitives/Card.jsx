export const Card = ({ 
  children, 
  className = '',
  image,
  imageAlt = '',
  ...props 
}) => {
  return (
    <div 
      className={`
        bg-white rounded-xl border border-gray-200
        transition-all duration-300 ease-out
        hover:shadow-md hover:-translate-y-1
        ${className}
      `}
      {...props}
    >
      {image && (
        <div className="aspect-video overflow-hidden rounded-t-xl">
          <img 
            src={image}
            alt={imageAlt}
            className="w-full h-full object-cover"
            loading="lazy"
            decoding="async"
          />
        </div>
      )}
      <div className="p-6">
        {children}
      </div>
    </div>
  );
};
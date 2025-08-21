export const ImageFrame = ({ 
  src, 
  alt, 
  className = '',
  aspectRatio = 'aspect-video',
  ...props 
}) => {
  return (
    <div className={`${aspectRatio} overflow-hidden rounded-lg ${className}`}>
      <img 
        src={src}
        alt={alt}
        className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        loading="lazy"
        decoding="async"
        {...props}
      />
    </div>
  );
};
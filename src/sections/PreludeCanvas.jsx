import { ArrowRight, Play } from 'lucide-react';
import { Section } from '../components/primitives/Section';
import { ThemedButton } from '../components/primitives/ThemedButton';
import { ThemedHeading } from '../components/primitives/ThemedHeading';
import { ThemedIcon } from '../components/primitives/ThemedIcon';
import { useReveal } from '../hooks/useReveal';

const SplitText = ({ children, className = '' }) => {
  const [ref, isRevealed] = useReveal();
  const words = children.split(' ');

  return (
    <div ref={ref} className={className}>
      {words.map((word, i) => (
        <span
          key={i}
          className={`
            inline-block transition-all duration-700 ease-out
            ${isRevealed 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-4'
            }
          `}
          style={{ 
            transitionDelay: `${i * 32}ms`,
            willChange: 'transform, opacity'
          }}
        >
          {word}&nbsp;
        </span>
      ))}
    </div>
  );
};

const photoLayers = [
  {
    src: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=500&fit=crop',
    alt: 'Students in discussion circle',
    caption: 'Collaborative Learning',
    position: 'top-0 left-0 z-10',
    rotation: 'rotate-2'
  },
  {
    src: 'https://images.unsplash.com/photo-1581726690015-c9861472ba62?w=350&h=450&fit=crop',
    alt: 'Whiteboard with student work',
    caption: 'Visual Thinking',
    position: 'top-8 left-12 z-20',
    rotation: '-rotate-1'
  },
  {
    src: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=300&h=400&fit=crop',
    alt: 'Hands-on learning moment',
    caption: 'Active Engagement',
    position: 'top-16 left-6 z-30',
    rotation: 'rotate-3'
  },
  {
    src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=320&h=420&fit=crop',
    alt: 'Student project showcase',
    caption: 'Student Work',
    position: 'top-4 left-20 z-40',
    rotation: '-rotate-2'
  }
];

export const PreludeCanvas = () => {
  const [ctaRef, ctaRevealed] = useReveal();

  return (
    <Section id="prelude" className="min-h-screen flex items-center py-24 sm:py-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">
        {/* Left Column - Text Content */}
        <div className="space-y-8">
          <SplitText className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl leading-[1] text-gray-900">
            Quiet Precision in Every Lesson
          </SplitText>
          
          <p className="text-xl text-gray-600 leading-[1.5] max-w-lg">
            Where careful observation meets intentional design, transforming how students think, create, and connect.
          </p>

          <div 
            ref={ctaRef}
            className={`
              flex flex-col sm:flex-row gap-4 transition-all duration-700 ease-out
              ${ctaRevealed 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-4'
              }
            `}
            style={{ transitionDelay: '400ms' }}
          >
            <ThemedButton className="group">
              <span>Explore My Approach</span>
              <ThemedIcon icon={ArrowRight} size={20} className="ml-2 group-hover:translate-x-1 transition-transform duration-200" />
            </ThemedButton>
            
            <ThemedButton variant="outline" className="group">
              <ThemedIcon icon={Play} size={20} className="mr-2" />
              <span>View Teaching Portfolio</span>
            </ThemedButton>
          </div>
        </div>

        {/* Right Column - Photo Layers */}
        <div className="relative h-96 sm:h-[500px] lg:h-[600px]">
          {photoLayers.map((photo, index) => (
            <div
              key={index}
              className={`
                absolute w-64 sm:w-72 ${photo.position} ${photo.rotation}
                transition-all duration-500 ease-out hover:scale-105 hover:z-50
                cursor-pointer group
              `}
              style={{ 
                transitionDelay: `${(index + 1) * 200}ms`,
              }}
            >
              <div className="relative overflow-hidden rounded-xl shadow-lg group-hover:shadow-2xl transition-shadow duration-300">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <p className="text-white text-sm font-medium">
                    {photo.caption}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};
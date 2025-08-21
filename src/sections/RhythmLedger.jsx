import { Calendar, Users, Target, Award } from 'lucide-react';
import { useState } from 'react';
import { Section } from '../components/primitives/Section';
import { ThemedHeading } from '../components/primitives/ThemedHeading';
import { ThemedIcon } from '../components/primitives/ThemedIcon';

const beats = [
  {
    id: 'anticipate',
    title: 'Anticipate',
    day: 'Monday',
    description: 'Curiosity hooks and essential questions',
    icon: Calendar,
    images: [
      {
        src: 'https://images.unsplash.com/photo-1581726690015-c9861472ba62?w=300&h=200&fit=crop',
        alt: 'Whiteboard with essential questions',
        caption: 'Essential Questions',
      },
      {
        src: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop',
        alt: 'Students discussing opening prompt',
        caption: 'Curiosity Hook',
      },
      {
        src: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=300&h=200&fit=crop',
        alt: 'Wonder wall setup',
        caption: 'Wonder Wall',
      },
    ],
  },
  {
    id: 'probe',
    title: 'Probe',
    day: 'Tuesday-Wednesday',
    description: 'Investigation and skill building',
    icon: Users,
    images: [
      {
        src: 'https://images.unsplash.com/photo-1606902965551-dce093cda6e7?w=300&h=200&fit=crop',
        alt: 'Lab investigation setup',
        caption: 'Lab Investigation',
      },
      {
        src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=300&h=200&fit=crop',
        alt: 'Skill building session',
        caption: 'Skill Building',
      },
      {
        src: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=300&h=200&fit=crop',
        alt: 'Research process',
        caption: 'Deep Dive Research',
      },
    ],
  },
  {
    id: 'practice',
    title: 'Practice',
    day: 'Thursday',
    description: 'Application and refinement',
    icon: Target,
    images: [
      {
        src: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=200&fit=crop',
        alt: 'Peer review session',
        caption: 'Peer Review',
      },
      {
        src: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=200&fit=crop',
        alt: 'Individual practice work',
        caption: 'Independent Practice',
      },
      {
        src: 'https://images.unsplash.com/photo-1594824694993-7e8db3d16b7f?w=300&h=200&fit=crop',
        alt: 'Teacher conferencing',
        caption: 'Teacher Conference',
      },
    ],
  },
  {
    id: 'showcase',
    title: 'Showcase',
    day: 'Friday',
    description: 'Celebration and reflection',
    icon: Award,
    images: [
      {
        src: 'https://images.unsplash.com/photo-1607153333879-c174d265f1d2?w=300&h=200&fit=crop',
        alt: 'Final presentation setup',
        caption: 'Final Presentation',
      },
      {
        src: 'https://images.unsplash.com/photo-1596815064285-45ed8a9c0463?w=300&h=200&fit=crop',
        alt: 'Gallery walk showcase',
        caption: 'Gallery Walk',
      },
      {
        src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=200&fit=crop',
        alt: 'Reflection circle',
        caption: 'Reflection Circle',
      },
    ],
  },
];

export const RhythmLedger = () => {
  const [activeBeat, setActiveBeat] = useState(beats[0].id);
  
  const currentBeat = beats.find(beat => beat.id === activeBeat);

  return (
    <Section id="rhythm" className="py-24">
      <div className="text-center mb-16">
        <ThemedHeading as="h2" className="text-4xl sm:text-5xl mb-6">
          The Dance of Deep Learning
        </ThemedHeading>
        <p className="text-xl text-gray-600 leading-[1.5] max-w-2xl mx-auto">
          A weekly rhythm that moves from wonder to mastery, with intentional moments for growth and celebration.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Timeline - Left Side */}
        <div className="space-y-8">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200" />
            
            {beats.map((beat, index) => (
              <button
                key={beat.id}
                onClick={() => setActiveBeat(beat.id)}
                className={`
                  relative flex items-start gap-4 w-full text-left p-4 rounded-lg
                  transition-all duration-300 focus-visible:outline-none
                  ${activeBeat === beat.id 
                    ? 'bg-gray-50 ring-2 ring-[var(--theme-primary)] ring-offset-2' 
                    : 'hover:bg-gray-50'
                  }
                `}
              >
                {/* Timeline Dot */}
                <div className={`
                  relative z-10 flex-shrink-0 w-12 h-12 rounded-full border-4 border-white
                  flex items-center justify-center transition-colors duration-200
                  ${activeBeat === beat.id 
                    ? 'bg-[var(--theme-primary)] shadow-lg' 
                    : 'bg-gray-200 hover:bg-gray-300'
                  }
                `}>
                  <ThemedIcon 
                    icon={beat.icon} 
                    size={20} 
                    className={activeBeat === beat.id ? 'text-white' : 'text-gray-600'}
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className={`
                      font-semibold text-lg transition-colors duration-200
                      ${activeBeat === beat.id ? 'text-[var(--theme-primary-dark)]' : 'text-gray-900'}
                    `}>
                      {beat.title}
                    </h3>
                    <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                      {beat.day}
                    </span>
                  </div>
                  <p className="text-gray-600 leading-[1.5]">
                    {beat.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Image Panel - Right Side */}
        <div className="lg:sticky lg:top-24">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[var(--theme-primary)] rounded-lg flex items-center justify-center">
                <ThemedIcon icon={currentBeat.icon} size={20} className="text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-gray-900">{currentBeat.title}</h3>
                <p className="text-gray-500 text-sm">{currentBeat.day}</p>
              </div>
            </div>

            {/* Image Grid */}
            <div className="space-y-4">
              {currentBeat.images.map((image, index) => (
                <div
                  key={index}
                  className={`
                    opacity-0 translate-y-2 animate-fade-in
                    transition-all duration-500 ease-out
                  `}
                  style={{
                    animationDelay: `${index * 100}ms`,
                    animationFillMode: 'forwards',
                  }}
                >
                  <div className="relative aspect-video rounded-lg overflow-hidden group">
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                      <p className="text-white text-sm font-medium">
                        {image.caption}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
      `}</style>
    </Section>
  );
};
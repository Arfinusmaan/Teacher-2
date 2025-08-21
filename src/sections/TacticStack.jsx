import { TrendingUp } from 'lucide-react';
import { Section } from '../components/primitives/Section';
import { ThemedHeading } from '../components/primitives/ThemedHeading';
import { ThemedIcon } from '../components/primitives/ThemedIcon';

const methods = [
  {
    title: 'Think-Pair-Share Circles',
    description: 'Building confidence through peer discussion',
    metric: '+23% participation',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
    offset: 'translate-x-0 translate-y-0',
  },
  {
    title: 'Gallery Walk Critiques',
    description: 'Developing critical thinking through art analysis',
    metric: '+18% engagement',
    image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=300&fit=crop',
    offset: 'translate-x-4 translate-y-2',
  },
  {
    title: 'Sketch-to-Learn Protocols',
    description: 'Visual note-taking for complex concepts',
    metric: '+18% retention',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=300&fit=crop',
    offset: 'translate-x-8 translate-y-4',
  },
  {
    title: 'Exit Ticket Reflections',
    description: 'Daily formative assessment and adjustment',
    metric: '+31% clarity',
    image: 'https://images.unsplash.com/photo-1606902965551-dce093cda6e7?w=400&h=300&fit=crop',
    offset: 'translate-x-12 translate-y-6',
  },
  {
    title: 'Retrieval Practice Games',
    description: 'Spaced repetition with engagement',
    metric: '+27% recall',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400&h=300&fit=crop',
    offset: 'translate-x-16 translate-y-8',
  },
];

export const TacticStack = () => {
  return (
    <Section id="stack" className="py-24">
      <div className="text-center mb-16">
        <ThemedHeading as="h2" className="text-4xl sm:text-5xl mb-6">
          Layered Strategies That Work
        </ThemedHeading>
        <p className="text-xl text-gray-600 leading-[1.5] max-w-2xl mx-auto">
          Research-backed teaching methods that create meaningful learning experiences and measurable growth.
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="relative">
          {methods.map((method, index) => (
            <div
              key={method.title}
              className={`
                relative mb-6 transition-all duration-500 ease-out group
                hover:${method.offset.replace('translate-x-', 'translate-x-').replace('translate-y-', 'translate-y-')}
                hover:-translate-y-2 hover:z-10
                cursor-pointer
              `}
              style={{
                zIndex: methods.length - index,
              }}
            >
              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm group-hover:shadow-lg transition-shadow duration-300">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={method.image}
                    alt={method.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-semibold text-lg text-gray-900 group-hover:text-[var(--theme-primary-dark)] transition-colors duration-200">
                      {method.title}
                    </h3>
                    
                    {/* Metric Chip */}
                    <div className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded-full text-sm font-medium text-[var(--theme-primary)] group-hover:bg-[var(--theme-primary)] group-hover:text-white transition-colors duration-200">
                      <ThemedIcon icon={TrendingUp} size={14} />
                      <span>{method.metric}</span>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 leading-[1.5]">{method.description}</p>
                </div>

                {/* Title Ribbon */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-gray-900 group-hover:bg-[var(--theme-primary)] group-hover:text-white transition-colors duration-200">
                  Method {index + 1}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-500 text-sm">
            Hover over cards to see layered teaching strategies in action
          </p>
        </div>
      </div>
    </Section>
  );
};
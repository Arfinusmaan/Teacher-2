import { Users, Heart, Award } from 'lucide-react';
import { useState } from 'react';
import { Section } from '../components/primitives/Section';
import { ThemedHeading } from '../components/primitives/ThemedHeading';
import { ThemedIcon } from '../components/primitives/ThemedIcon';

const testimonials = [
  {
    id: 1,
    type: 'student',
    name: 'Maya',
    role: '8th Grade',
    quote: 'Ms. Chen helped me see that mistakes are just first drafts.',
    image: 'https://images.unsplash.com/photo-1594824694993-7e8db3d16b7f?w=60&h=60&fit=crop&crop=face',
  },
  {
    id: 2,
    type: 'student',
    name: 'Alex',
    role: '7th Grade',
    quote: 'I never knew I was good at explaining things until peer tutoring.',
    image: 'https://images.unsplash.com/photo-1607153333879-c174d265f1d2?w=60&h=60&fit=crop&crop=face',
  },
  {
    id: 3,
    type: 'family',
    name: 'Rivera Family',
    role: 'Parents',
    quote: 'The weekly learning updates help us connect home and school conversations.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=60&h=60&fit=crop&crop=face',
  },
  {
    id: 4,
    type: 'colleague',
    name: 'Sarah Martinez',
    role: 'Math Teacher',
    quote: 'Her lesson study approach transformed our team\'s planning process.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=60&h=60&fit=crop&crop=face',
  },
  {
    id: 5,
    type: 'family',
    name: 'Johnson Family',
    role: 'Parents',
    quote: 'My child talks about class discussions at dinner now.',
    image: 'https://images.unsplash.com/photo-1596815064285-45ed8a9c0463?w=60&h=60&fit=crop&crop=face',
  },
  {
    id: 6,
    type: 'colleague',
    name: 'David Kim',
    role: 'Science Teacher',
    quote: 'The cross-curricular projects engage students in authentic ways.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&crop=face',
  },
];

const stories = [
  {
    id: 1,
    title: 'Breakthrough Moment',
    description: 'When struggling readers become peer mentors through scaffolded discussion protocols.',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=200&fit=crop',
    type: 'student',
  },
  {
    id: 2,
    title: 'Community Partnership',
    description: 'Local artists collaborate with students on neighborhood history documentation project.',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400&h=200&fit=crop',
    type: 'family',
  },
  {
    id: 3,
    title: 'Professional Learning',
    description: 'Cross-district lesson study cycle improves questioning techniques across departments.',
    image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=200&fit=crop',
    type: 'colleague',
  },
];

const filterIcons = {
  all: Users,
  student: Users,
  family: Heart,
  colleague: Award,
};

const filters = [
  { key: 'all', label: 'All Voices', icon: Users },
  { key: 'student', label: 'Students', icon: Users },
  { key: 'family', label: 'Families', icon: Heart },
  { key: 'colleague', label: 'Colleagues', icon: Award },
];

export const EchoesWall = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredTestimonials = activeFilter === 'all' 
    ? testimonials 
    : testimonials.filter(t => t.type === activeFilter);

  const filteredStories = activeFilter === 'all' 
    ? stories 
    : stories.filter(s => s.type === activeFilter);

  return (
    <Section id="echoes" className="py-24">
      <div className="text-center mb-16">
        <ThemedHeading as="h2" className="text-4xl sm:text-5xl mb-6">
          Ripples of Impact
        </ThemedHeading>
        <p className="text-xl text-gray-600 leading-[1.5] max-w-2xl mx-auto">
          Voices from our learning community sharing moments of growth, connection, and transformation.
        </p>
      </div>

      {/* Filter Chips */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {filters.map((filter) => (
          <button
            key={filter.key}
            onClick={() => setActiveFilter(filter.key)}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium
              transition-all duration-200 focus-visible:outline-none
              ${activeFilter === filter.key
                ? 'bg-[var(--theme-primary)] text-white ring-2 ring-[var(--theme-primary)] ring-offset-2'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200 focus-visible:ring-2 focus-visible:ring-[var(--theme-primary)] focus-visible:ring-offset-2'
              }
            `}
          >
            <ThemedIcon 
              icon={filter.icon} 
              size={16} 
              className={activeFilter === filter.key ? 'text-white' : 'text-current'}
            />
            {filter.label}
          </button>
        ))}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Testimonial Cards - Left 2 Columns */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredTestimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className={`
                bg-white rounded-xl border border-gray-200 p-6
                opacity-0 translate-y-4 animate-fade-in
                hover:shadow-md transition-all duration-300
              `}
              style={{
                animationDelay: `${index * 100}ms`,
                animationFillMode: 'forwards',
              }}
            >
              <div className="flex items-start gap-4">
                <img
                  src={testimonial.image}
                  alt=""
                  className="w-12 h-12 rounded-full object-cover flex-shrink-0 filter grayscale"
                />
                <div className="flex-1 min-w-0">
                  <blockquote className="text-gray-700 leading-[1.5] mb-4">
                    "{testimonial.quote}"
                  </blockquote>
                  <div className="text-sm">
                    <p className="font-medium text-gray-900">{testimonial.name}</p>
                    <p className="text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Story Tiles - Right Column */}
        <div className="space-y-6">
          {filteredStories.map((story, index) => (
            <div
              key={story.id}
              className={`
                bg-white rounded-xl border border-gray-200 overflow-hidden
                opacity-0 translate-y-4 animate-fade-in
                hover:shadow-md transition-all duration-300
              `}
              style={{
                animationDelay: `${(filteredTestimonials.length + index) * 100}ms`,
                animationFillMode: 'forwards',
              }}
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={story.image}
                  alt=""
                  className="w-full h-full object-cover opacity-75 hover:opacity-100 hover:scale-105 transition-all duration-500"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="p-6">
                <h3 className="font-semibold text-lg text-gray-900 mb-2">
                  {story.title}
                </h3>
                <p className="text-gray-600 leading-[1.5] text-sm">
                  {story.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
      `}</style>
    </Section>
  );
};
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef, useState, useEffect } from 'react';
import { Section } from '../components/primitives/Section';
import { ThemedHeading } from '../components/primitives/ThemedHeading';
import { ThemedIcon } from '../components/primitives/ThemedIcon';

const units = [
  {
    id: 'patterns',
    title: 'Patterns & Predictions',
    transferGoal: 'Mathematical thinking in art and nature',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400&h=300&fit=crop',
    duration: '6 weeks',
  },
  {
    id: 'stories',
    title: 'Stories That Shape Us',
    transferGoal: 'Narrative analysis across cultures',
    image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=300&fit=crop',
    duration: '8 weeks',
  },
  {
    id: 'systems',
    title: 'Systems in Motion',
    transferGoal: 'Scientific inquiry through observation',
    image: 'https://images.unsplash.com/photo-1606902965551-dce093cda6e7?w=400&h=300&fit=crop',
    duration: '7 weeks',
  },
  {
    id: 'creative',
    title: 'Creative Problem Solving',
    transferGoal: 'Design thinking for real-world challenges',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=300&fit=crop',
    duration: '5 weeks',
  },
  {
    id: 'historical',
    title: 'Historical Perspectives',
    transferGoal: 'Multiple narratives and primary sources',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
    duration: '6 weeks',
  },
  {
    id: 'digital',
    title: 'Digital Citizenship',
    transferGoal: 'Technology ethics and digital literacy',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=300&fit=crop',
    duration: '4 weeks',
  },
];

export const UnitBoardwalk = () => {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [focusedUnit, setFocusedUnit] = useState(null);

  const checkScrollButtons = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth);
    }
  };

  useEffect(() => {
    checkScrollButtons();
  }, []);

  const scrollTo = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 320; // Card width + gap
      const currentScroll = scrollRef.current.scrollLeft;
      const newScroll = direction === 'left' 
        ? currentScroll - scrollAmount 
        : currentScroll + scrollAmount;
      
      scrollRef.current.scrollTo({
        left: newScroll,
        behavior: 'smooth',
      });
    }
  };

  const handleKeyDown = (e, unit) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollTo('left');
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollTo('right');
    }
  };

  return (
    <Section id="boardwalk" className="py-24">
      <div className="text-center mb-16">
        <ThemedHeading as="h2" className="text-4xl sm:text-5xl mb-6">
          Pathways to Transfer
        </ThemedHeading>
        <p className="text-xl text-gray-600 leading-[1.5] max-w-2xl mx-auto">
          Learning journeys designed for authentic transfer to student interests and future growth.
        </p>
      </div>

      <div className="relative">
        {/* Navigation Arrows */}
        <button
          onClick={() => scrollTo('left')}
          disabled={!canScrollLeft}
          className={`
            absolute left-0 top-1/2 -translate-y-1/2 z-10 p-3 bg-white rounded-full shadow-lg border border-gray-200
            transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-primary)] focus-visible:ring-offset-2
            ${canScrollLeft 
              ? 'hover:shadow-xl hover:-translate-y-2 cursor-pointer' 
              : 'opacity-50 cursor-not-allowed'
            }
          `}
          aria-label="Scroll left"
        >
          <ThemedIcon icon={ChevronLeft} size={24} />
        </button>

        <button
          onClick={() => scrollTo('right')}
          disabled={!canScrollRight}
          className={`
            absolute right-0 top-1/2 -translate-y-1/2 z-10 p-3 bg-white rounded-full shadow-lg border border-gray-200
            transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-primary)] focus-visible:ring-offset-2
            ${canScrollRight 
              ? 'hover:shadow-xl hover:-translate-y-2 cursor-pointer' 
              : 'opacity-50 cursor-not-allowed'
            }
          `}
          aria-label="Scroll right"
        >
          <ThemedIcon icon={ChevronRight} size={24} />
        </button>

        {/* Horizontal Scroll Container */}
        <div
          ref={scrollRef}
          onScroll={checkScrollButtons}
          className="flex gap-6 overflow-x-auto scrollbar-hide pb-4 mx-12"
          style={{
            scrollSnapType: 'x mandatory',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          {units.map((unit, index) => (
            <div
              key={unit.id}
              className="flex-shrink-0 w-80"
              style={{ scrollSnapAlign: 'start' }}
            >
              <button
                onClick={() => setFocusedUnit(unit.id)}
                onFocus={() => setFocusedUnit(unit.id)}
                onBlur={() => setFocusedUnit(null)}
                onKeyDown={(e) => handleKeyDown(e, unit)}
                className={`
                  w-full text-left group focus-visible:outline-none
                  transition-all duration-300 ease-out
                  ${focusedUnit === unit.id 
                    ? 'transform scale-105 ring-2 ring-[var(--theme-primary)] ring-offset-4' 
                    : ''
                  }
                `}
              >
                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm group-hover:shadow-lg transition-shadow duration-300">
                  {/* Cover Image */}
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={unit.image}
                      alt={`${unit.title} unit cover`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-lg text-gray-900 group-hover:text-[var(--theme-primary-dark)] transition-colors duration-200 mb-1">
                          {unit.title}
                        </h3>
                        <p className="text-sm text-gray-500 mb-3">
                          {unit.duration}
                        </p>
                      </div>
                    </div>
                    
                    <div>
                      <span className="text-xs text-gray-500 uppercase tracking-wide font-medium">
                        Transfer Goal
                      </span>
                      <p className="text-gray-700 leading-[1.5] mt-1">
                        {unit.transferGoal}
                      </p>
                    </div>
                  </div>
                </div>
              </button>
            </div>
          ))}
        </div>

        {/* Progress Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {units.map((_, index) => (
            <div
              key={index}
              className="w-2 h-2 rounded-full bg-gray-300 transition-colors duration-200"
            />
          ))}
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </Section>
  );
};
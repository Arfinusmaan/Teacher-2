import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Section } from '../components/primitives/Section';
import { ThemedHeading } from '../components/primitives/ThemedHeading';
import { ThemedIcon } from '../components/primitives/ThemedIcon';

const artifacts = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1581726690015-c9861472ba62?w=400&h=300&fit=crop',
    alt: 'Exit ticket responses showing student understanding',
    category: 'Exit Tickets',
    status: 'Final',
    aspectRatio: 'aspect-video',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=400&fit=crop',
    alt: 'Student discussion rubric with self-assessment',
    category: 'Rubrics',
    status: 'Prototype',
    aspectRatio: 'aspect-[3/4]',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=300&fit=crop',
    alt: 'Hands-on project documentation',
    category: 'Projects',
    status: 'Final',
    aspectRatio: 'aspect-video',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1606902965551-dce093cda6e7?w=350&h=500&fit=crop',
    alt: 'Lab experiment reflection journal',
    category: 'Reflections',
    status: 'Draft',
    aspectRatio: 'aspect-[7/10]',
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400&h=400&fit=crop',
    alt: 'Peer feedback form with student comments',
    category: 'Peer Feedback',
    status: 'Final',
    aspectRatio: 'aspect-square',
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=300&h=350&fit=crop',
    alt: 'Growth portfolio cover page',
    category: 'Portfolios',
    status: 'Prototype',
    aspectRatio: 'aspect-[6/7]',
  },
  {
    id: 7,
    src: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=450&h=300&fit=crop',
    alt: 'Collaborative learning assessment',
    category: 'Assessments',
    status: 'Final',
    aspectRatio: 'aspect-[3/2]',
  },
  {
    id: 8,
    src: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=450&fit=crop',
    alt: 'Individual goal setting worksheet',
    category: 'Goal Setting',
    status: 'Draft',
    aspectRatio: 'aspect-[2/3]',
  },
];

const statusColors = {
  Draft: 'bg-yellow-100 text-yellow-800',
  Prototype: 'bg-blue-100 text-blue-800',
  Final: 'bg-green-100 text-green-800',
};

export const EvidenceStudio = () => {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [focusedArtifact, setFocusedArtifact] = useState(null);

  const openLightbox = (index) => {
    setLightboxIndex(index);
    // Focus trap - lock focus to lightbox
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    document.body.style.overflow = 'auto';
  };

  const navigate = (direction) => {
    if (lightboxIndex === null) return;
    
    const newIndex = direction === 'next' 
      ? (lightboxIndex + 1) % artifacts.length
      : (lightboxIndex - 1 + artifacts.length) % artifacts.length;
    
    setLightboxIndex(newIndex);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return;
      
      switch (e.key) {
        case 'Escape':
          closeLightbox();
          break;
        case 'ArrowRight':
          navigate('next');
          break;
        case 'ArrowLeft':
          navigate('prev');
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  return (
    <Section id="studio" className="py-24">
      <div className="text-center mb-16">
        <ThemedHeading as="h2" className="text-4xl sm:text-5xl mb-6">
          Learning Made Visible
        </ThemedHeading>
        <p className="text-xl text-gray-600 leading-[1.5] max-w-2xl mx-auto">
          Over 200 documented learning moments showing student growth, engagement, and authentic assessment in action.
        </p>
      </div>

      {/* Masonry Grid */}
      <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
        {artifacts.map((artifact, index) => (
          <div
            key={artifact.id}
            className="break-inside-avoid group cursor-pointer"
            onClick={() => openLightbox(index)}
            onMouseEnter={() => setFocusedArtifact(artifact.id)}
            onMouseLeave={() => setFocusedArtifact(null)}
          >
            <div className="relative bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className={`${artifact.aspectRatio} overflow-hidden`}>
                <img
                  src={artifact.src}
                  alt={artifact.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">
                    {artifact.category}
                  </span>
                  <span className={`text-xs px-2 py-1 rounded-full ${statusColors[artifact.status]}`}>
                    {artifact.status}
                  </span>
                </div>
              </div>

              {/* Status Stamp - appears on hover */}
              <div className={`
                absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-medium
                transition-all duration-300 ${statusColors[artifact.status]}
                ${focusedArtifact === artifact.id 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 -translate-y-2'
                }
              `}>
                {artifact.status}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl max-h-full">
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors duration-200 z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/90"
              aria-label="Close lightbox"
            >
              <X size={24} className="text-white" />
            </button>

            {/* Navigation Buttons */}
            <button
              onClick={() => navigate('prev')}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/90"
              aria-label="Previous image"
            >
              <ChevronLeft size={24} className="text-white" />
            </button>

            <button
              onClick={() => navigate('next')}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/90"
              aria-label="Next image"
            >
              <ChevronRight size={24} className="text-white" />
            </button>

            {/* Image */}
            <div className="bg-white rounded-lg overflow-hidden">
              <img
                src={artifacts[lightboxIndex].src}
                alt={artifacts[lightboxIndex].alt}
                className="w-full h-auto max-h-[80vh] object-contain"
                loading="lazy"
                decoding="async"
              />
              
              {/* Image Info */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-lg text-gray-900">
                    {artifacts[lightboxIndex].category}
                  </h3>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[artifacts[lightboxIndex].status]}`}>
                    {artifacts[lightboxIndex].status}
                  </span>
                </div>
                <p className="text-gray-600 leading-[1.5]">
                  {artifacts[lightboxIndex].alt}
                </p>
              </div>
            </div>

            {/* Image Counter */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/10 px-4 py-2 rounded-full">
              <span className="text-white text-sm">
                {lightboxIndex + 1} of {artifacts.length}
              </span>
            </div>
          </div>
        </div>
      )}

      <div className="text-center mt-12">
        <p className="text-gray-500 text-sm">
          Click on any artifact to view details • Use arrow keys to navigate
        </p>
      </div>
    </Section>
  );
};
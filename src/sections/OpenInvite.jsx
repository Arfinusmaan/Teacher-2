import { BookOpen, Users, Lightbulb, Home, Send } from 'lucide-react';
import { useState } from 'react';
import { Section } from '../components/primitives/Section';
import { ThemedButton } from '../components/primitives/ThemedButton';
import { ThemedHeading } from '../components/primitives/ThemedHeading';
import { ThemedIcon } from '../components/primitives/ThemedIcon';
import { Input, Textarea } from '../components/primitives/Input';

const collaborationAreas = [
  {
    id: 'lesson-study',
    title: 'Lesson Study Partnerships',
    description: 'Collaborative inquiry into teaching practices',
    icon: BookOpen,
  },
  {
    id: 'professional-development',
    title: 'Professional Development',
    description: 'Workshops on student-centered learning',
    icon: Lightbulb,
  },
  {
    id: 'curriculum-codesign',
    title: 'Curriculum Co-Design',
    description: 'Standards-based units with authentic assessment',
    icon: Users,
  },
  {
    id: 'family-engagement',
    title: 'Family Engagement',
    description: 'Strategies for home-school partnership',
    icon: Home,
  },
];

export const OpenInvite = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    collaboration: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedChip, setSelectedChip] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleChipSelect = (area) => {
    setSelectedChip(selectedChip === area.id ? null : area.id);
    setFormData(prev => ({
      ...prev,
      collaboration: selectedChip === area.id ? '' : area.title,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    console.log('Form submitted:', formData);
    setIsSubmitting(false);
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
      collaboration: '',
    });
    setSelectedChip(null);
  };

  const isFormValid = formData.name && formData.email && formData.subject && formData.message;

  return (
    <Section id="invite" className="py-24">
      <div className="text-center mb-16">
        <ThemedHeading as="h2" className="text-4xl sm:text-5xl mb-6">
          Let's Design Learning Together
        </ThemedHeading>
        <p className="text-xl text-gray-600 leading-[1.5] max-w-2xl mx-auto">
          Whether you're exploring innovative practices, seeking collaboration on curriculum design, or looking for professional development partnerships, I'd love to connect.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Left Column - Invitation & Collaboration */}
        <div className="space-y-8">
          <div>
            <h3 className="font-semibold text-2xl text-gray-900 mb-4">
              Collaboration Areas
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {collaborationAreas.map((area) => (
                <button
                  key={area.id}
                  onClick={() => handleChipSelect(area)}
                  className={`
                    text-left p-4 rounded-xl border-2 transition-all duration-200
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-primary)] focus-visible:ring-offset-2
                    ${selectedChip === area.id
                      ? 'border-[var(--theme-primary)] bg-[var(--theme-primary)]/5'
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                    }
                  `}
                >
                  <div className="flex items-start gap-3">
                    <div className={`
                      p-2 rounded-lg flex-shrink-0 transition-colors duration-200
                      ${selectedChip === area.id
                        ? 'bg-[var(--theme-primary)] text-white'
                        : 'bg-gray-100 text-gray-600'
                      }
                    `}>
                      <ThemedIcon 
                        icon={area.icon} 
                        size={20}
                        className={selectedChip === area.id ? 'text-white' : 'text-current'}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className={`
                        font-semibold text-sm mb-1 transition-colors duration-200
                        ${selectedChip === area.id ? 'text-[var(--theme-primary-dark)]' : 'text-gray-900'}
                      `}>
                        {area.title}
                      </h4>
                      <p className="text-gray-600 text-sm leading-[1.5]">
                        {area.description}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Back to Top */}
          <div className="pt-8 border-t border-gray-200">
            <button
              onClick={() => {
                document.querySelector('#prelude')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-gray-600 hover:text-[var(--theme-primary)] transition-colors duration-200 text-sm hover:underline"
            >
              Back to Prelude
            </button>
          </div>
        </div>

        {/* Right Column - Contact Form */}
        <div className="bg-white rounded-xl border border-gray-200 p-8">
          <h3 className="font-semibold text-xl text-gray-900 mb-6">
            Get in Touch
          </h3>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Name *
                </label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Your full name"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="your.email@example.com"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                Subject *
              </label>
              <Input
                id="subject"
                name="subject"
                type="text"
                value={formData.subject}
                onChange={handleInputChange}
                placeholder="What would you like to discuss?"
                required
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                Message *
              </label>
              <Textarea
                id="message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Tell me more about your interests, challenges, or collaboration ideas..."
                required
              />
            </div>

            {formData.collaboration && (
              <div className="bg-[var(--theme-primary)]/5 p-3 rounded-lg">
                <p className="text-sm text-[var(--theme-primary-dark)]">
                  <strong>Collaboration Interest:</strong> {formData.collaboration}
                </p>
              </div>
            )}

            <ThemedButton 
              type="submit" 
              disabled={!isFormValid || isSubmitting}
              className="w-full flex gap-3 text-center justify-center items-center"
            >
              
              {isSubmitting ? 'Sending Message...' : 'Send Message'}
              <ThemedIcon icon={Send} size={20} className="" />
            </ThemedButton>
          </form>

          {/* Context Images */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <div className="grid grid-cols-3 gap-4 opacity-75">
              <img
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=150&h=100&fit=crop"
                alt="Collaborative planning session"
                className="w-full h-16 object-cover rounded-lg"
                loading="lazy"
                decoding="async"
              />
              <img
                src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=150&h=100&fit=crop"
                alt="Professional development workshop"
                className="w-full h-16 object-cover rounded-lg"
                loading="lazy"
                decoding="async"
              />
              <img
                src="https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=150&h=100&fit=crop"
                alt="Learning community meeting"
                className="w-full h-16 object-cover rounded-lg"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Mother of Two',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100&h=100',
    text: 'BabyAura turned our everyday snapshots into gallery-worthy portraits. The quality is incredible and it only took seconds. No more expensive photo shoots!',
    rating: 5
  },
  {
    name: 'James Rodriguez',
    role: 'First-Time Dad',
    image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100&h=100',
    text: 'As a new parent, I want to capture every moment but studio sessions are so pricey. BabyAura gives us professional results at a fraction of the cost.',
    rating: 5
  },
  {
    name: 'Emily Chen',
    role: 'Proud Grandmother',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100',
    text: 'I love sharing beautiful photos of my grandchildren. BabyAura makes it so easy to create stunning portraits that the whole family cherishes.',
    rating: 5
  }
];

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goToPrevious = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section className="py-20 bg-[#FFF9F9]">
      <div className="container mx-auto px-6 lg:px-12 max-w-5xl">
        <div className="text-center mb-16 fade-up">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2E2E2E] mb-4 font-['Poppins']">
            Loved by Families Everywhere
          </h2>
          <p className="text-lg text-[#2E2E2E]/70">
            See what parents are saying about BabyAura
          </p>
        </div>

        <div className="relative">
          <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-xl">
            <div className="flex flex-col items-center text-center">
              <img
                src={testimonials[activeIndex].image}
                alt={`${testimonials[activeIndex].name} testimonial photo`}
                className="w-20 h-20 rounded-full object-cover mb-6 shadow-lg"
                loading="lazy"
              />
              <div className="flex gap-1 mb-4">
                {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#FF9AC1] text-[#FF9AC1]" />
                ))}
              </div>
              <p className="text-xl text-[#2E2E2E]/80 mb-6 max-w-2xl leading-relaxed">
                "{testimonials[activeIndex].text}"
              </p>
              <div>
                <div className="font-bold text-[#2E2E2E] font-['Poppins']">
                  {testimonials[activeIndex].name}
                </div>
                <div className="text-[#2E2E2E]/60">
                  {testimonials[activeIndex].role}
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={goToPrevious}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-12 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-[#FFD6E0] transition-all duration-300 hover:scale-110"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6 text-[#2E2E2E]" />
          </button>

          <button
            onClick={goToNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-12 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-[#FFD6E0] transition-all duration-300 hover:scale-110"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6 text-[#2E2E2E]" />
          </button>

          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  idx === activeIndex ? 'bg-[#FF9AC1] w-8' : 'bg-[#2E2E2E]/20'
                }`}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

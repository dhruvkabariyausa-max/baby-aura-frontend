import { useState } from 'react';

const examples = [
  {
    id: 1,
    category: 'Birthday',
    before: 'https://images.pexels.com/photos/1226398/pexels-photo-1226398.jpeg?auto=compress&cs=tinysrgb&w=400',
    after: 'https://images.pexels.com/photos/1257110/pexels-photo-1257110.jpeg?auto=compress&cs=tinysrgb&w=400',
    alt: 'Baby portrait transformed with Birthday theme background'
  },
  {
    id: 2,
    category: 'Classic',
    before: 'https://images.pexels.com/photos/1648375/pexels-photo-1648375.jpeg?auto=compress&cs=tinysrgb&w=400',
    after: 'https://images.pexels.com/photos/3662667/pexels-photo-3662667.jpeg?auto=compress&cs=tinysrgb&w=400',
    alt: 'AI-enhanced baby portrait with Classic studio background'
  },
  {
    id: 3,
    category: 'Fairy',
    before: 'https://images.pexels.com/photos/1648378/pexels-photo-1648378.jpeg?auto=compress&cs=tinysrgb&w=400',
    after: 'https://images.pexels.com/photos/1648387/pexels-photo-1648387.jpeg?auto=compress&cs=tinysrgb&w=400',
    alt: 'Baby photo editor result with Fairy tale theme'
  },
  {
    id: 4,
    category: 'Minimal',
    before: 'https://images.pexels.com/photos/1648378/pexels-photo-1648378.jpeg?auto=compress&cs=tinysrgb&w=400',
    after: 'https://images.pexels.com/photos/1648391/pexels-photo-1648391.jpeg?auto=compress&cs=tinysrgb&w=400',
    alt: 'Studio-style baby photos with Minimal background'
  },
  {
    id: 5,
    category: 'Birthday',
    before: 'https://images.pexels.com/photos/1166473/pexels-photo-1166473.jpeg?auto=compress&cs=tinysrgb&w=400',
    after: 'https://images.pexels.com/photos/1648375/pexels-photo-1648375.jpeg?auto=compress&cs=tinysrgb&w=400',
    alt: 'Modern baby photography AI transformation for Birthday'
  },
  {
    id: 6,
    category: 'Classic',
    before: 'https://images.pexels.com/photos/1648378/pexels-photo-1648378.jpeg?auto=compress&cs=tinysrgb&w=400',
    after: 'https://images.pexels.com/photos/1648387/pexels-photo-1648387.jpeg?auto=compress&cs=tinysrgb&w=400',
    alt: 'Baby portrait maker showing Classic studio portrait results'
  }
];

const categories = ['All', 'Birthday', 'Classic', 'Fairy', 'Minimal'];

export function Examples() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredExamples = activeCategory === 'All'
    ? examples
    : examples.filter(ex => ex.category === activeCategory);

  return (
    <section id="examples" className="py-20 bg-[#FFF9F9]">
      <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
        <div className="text-center mb-12 fade-up">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2E2E2E] mb-4 font-['Poppins']">
            Studio-Quality Results in Seconds
          </h2>
          <p className="text-lg text-[#2E2E2E]/70 max-w-2xl mx-auto">
            See how everyday photos transform into professional baby portraits with AI
          </p>
        </div>

        <div className="flex flex-wrap gap-3 justify-center mb-12 fade-up">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-[#FF9AC1] text-white shadow-lg scale-105'
                  : 'bg-white text-[#2E2E2E] hover:bg-[#FFD6E0] shadow-md'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredExamples.map((example, idx) => (
            <div
              key={example.id}
              className="group fade-up"
              style={{ animationDelay: `${idx * 80}ms` }}
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className="relative aspect-square">
                  <div className="absolute inset-0 grid grid-cols-2">
                    <div className="relative overflow-hidden">
                      <img
                        src={example.before}
                        alt={example.alt}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full">
                        Before
                      </div>
                    </div>
                    <div className="relative overflow-hidden">
                      <img
                        src={example.after}
                        alt={example.alt}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute top-4 right-4 bg-[#FF9AC1] text-white text-xs px-3 py-1 rounded-full">
                        After
                      </div>
                    </div>
                  </div>
                  <div className="absolute inset-y-0 left-1/2 w-0.5 bg-white shadow-lg"></div>
                </div>
                <div className="p-4">
                  <span className="inline-block px-3 py-1 bg-[#FFD6E0] text-[#2E2E2E] text-sm font-medium rounded-full">
                    {example.category}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

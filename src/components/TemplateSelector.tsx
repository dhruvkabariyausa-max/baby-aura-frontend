import { Cake, Heart, Flower2, Cloud, Sparkles } from 'lucide-react';

interface TemplateSelectorProps {
  selectedTemplate: string;
  onTemplateSelect: (template: string) => void;
}

export const templatePrompts: Record<string, string> = {
  birthday: 'A joyful birthday portrait with colorful balloons, confetti, and a festive celebration atmosphere. Bright, vibrant colors with party decorations in the background.',
  classic: 'A timeless, elegant portrait with soft lighting and a neutral background. Professional studio quality with gentle shadows and warm tones.',
  candid: 'A natural, playful portrait in a garden setting with soft greenery and flowers. Authentic expression with organic, outdoor lighting.',
  minimal: 'A clean, serene portrait with a simple white or pastel background. Minimalist aesthetic with focus on the subject, soft natural light.',
  fairy: 'A magical, whimsical portrait with sparkles, dreamy pastel clouds, and enchanting fairy tale elements. Ethereal atmosphere with soft glowing effects.'
};

const templates = [
  {
    id: 'birthday',
    name: 'Birthday',
    emoji: '🎂',
    icon: Cake,
    description: 'Festive and celebratory',
    color: 'from-orange-100 to-pink-100'
  },
  {
    id: 'classic',
    name: 'Classic',
    emoji: '🧸',
    icon: Heart,
    description: 'Timeless portrait style',
    color: 'from-purple-100 to-pink-100'
  },
  {
    id: 'candid',
    name: 'Candid',
    emoji: '🌿',
    icon: Flower2,
    description: 'Natural and playful',
    color: 'from-green-100 to-blue-100'
  },
  {
    id: 'minimal',
    name: 'Minimal',
    emoji: '☁️',
    icon: Cloud,
    description: 'Clean and serene',
    color: 'from-blue-100 to-cyan-100'
  },
  {
    id: 'fairy',
    name: 'Fairy Tale',
    emoji: '✨',
    icon: Sparkles,
    description: 'Magical and dreamy',
    color: 'from-purple-100 to-indigo-100'
  }
];

export function TemplateSelector({ selectedTemplate, onTemplateSelect }: TemplateSelectorProps) {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-[#2E2E2E] mb-2 font-['Poppins']">
          Choose your portrait style
        </h2>
        <p className="text-[#2E2E2E]/70">
          Select a template or create a custom one
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {templates.map((template) => {
          const isSelected = selectedTemplate === template.id;

          return (
            <button
              key={template.id}
              onClick={() => onTemplateSelect(template.id)}
              className={`group relative p-6 rounded-2xl transition-all duration-300 cursor-pointer ${
                isSelected
                  ? 'ring-2 ring-[#FF9AC1] shadow-lg scale-105 bg-white border-0'
                  : 'bg-gradient-to-br hover:shadow-lg hover:scale-102 border-2 border-transparent hover:border-[#FFD6E0] bg-white'
              }`}
            >
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${template.color} opacity-0 group-hover:opacity-40 transition-opacity`} />

              <div className="relative z-10 space-y-3 text-center">
                <div className="text-4xl">{template.emoji}</div>
                <div>
                  <p className="font-bold text-[#2E2E2E]">{template.name}</p>
                  <p className="text-xs text-[#2E2E2E]/60">{template.description}</p>
                </div>

                {isSelected && (
                  <div className="pt-2">
                    <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-gradient-to-br from-[#FFD6E0] to-[#FF9AC1]">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                )}
              </div>
            </button>
          );
        })}

        <button
          onClick={() => onTemplateSelect('custom')}
          className={`group relative p-6 rounded-2xl transition-all duration-300 cursor-pointer ${
            selectedTemplate === 'custom'
              ? 'ring-2 ring-[#FF9AC1] shadow-lg scale-105 bg-white border-0'
              : 'bg-gradient-to-br hover:shadow-lg hover:scale-102 border-2 border-transparent hover:border-[#FFD6E0] bg-white'
          }`}
        >
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-pink-100 to-blue-100 opacity-0 group-hover:opacity-40 transition-opacity" />

          <div className="relative z-10 space-y-3 text-center">
            <div className="text-4xl">🎨</div>
            <div>
              <p className="font-bold text-[#2E2E2E]">Custom</p>
              <p className="text-xs text-[#2E2E2E]/60">Describe your vision</p>
            </div>

            {selectedTemplate === 'custom' && (
              <div className="pt-2">
                <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-gradient-to-br from-[#FFD6E0] to-[#FF9AC1]">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            )}
          </div>
        </button>
      </div>
    </div>
  );
}

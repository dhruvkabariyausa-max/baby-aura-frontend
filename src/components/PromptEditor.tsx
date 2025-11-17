import { Edit3 } from 'lucide-react';

interface PromptEditorProps {
  prompt: string;
  onChange: (prompt: string) => void;
  templateName?: string;
}

const MAX_CHARS = 500;

export function PromptEditor({ prompt, onChange, templateName }: PromptEditorProps) {
  const remaining = MAX_CHARS - prompt.length;

  return (
    <div className="space-y-4 animate-slideUp">
      <div className="text-center">
        <h3 className="text-2xl font-bold text-[#2E2E2E] mb-2 font-['Poppins']">
          {templateName ? `${templateName} Style Prompt` : 'Custom Prompt'}
        </h3>
        <p className="text-[#2E2E2E]/70">
          {templateName ? 'Edit the prompt below or use as-is' : 'Describe your dream portrait'}
        </p>
      </div>

      <div className="relative">
        <textarea
          value={prompt}
          onChange={(e) => onChange(e.target.value.slice(0, MAX_CHARS))}
          placeholder="Describe the portrait style, colors, mood, background, and any special elements you'd like to see..."
          maxLength={MAX_CHARS}
          rows={6}
          className="w-full px-6 py-4 bg-white border-2 border-[#FFD6E0] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#FF9AC1] focus:border-transparent transition-all resize-none text-[#2E2E2E] text-sm leading-relaxed"
          aria-label="Photo prompt description"
        />
        <div className="absolute bottom-3 right-4 flex items-center gap-2">
          <Edit3 className="w-4 h-4 text-[#2E2E2E]/30" />
          <span className="text-sm text-[#2E2E2E]/50">
            {remaining} characters left
          </span>
        </div>
      </div>

      <div className="bg-gradient-to-br from-[#FFE8F0] to-[#E8F4FF] rounded-2xl p-4 border border-[#FFD6E0]">
        <p className="text-sm text-[#2E2E2E]/80">
          <span className="font-semibold">💡 Pro Tip:</span> Be specific about colors, lighting, background, and mood. Mention artistic styles like watercolor, oil painting, or photography for best results.
        </p>
      </div>
    </div>
  );
}

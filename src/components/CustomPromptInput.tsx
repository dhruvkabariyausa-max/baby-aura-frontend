interface CustomPromptInputProps {
  value: string;
  onChange: (value: string) => void;
}

const MAX_CHARS = 200;

export function CustomPromptInput({ value, onChange }: CustomPromptInputProps) {
  const remaining = MAX_CHARS - value.length;

  return (
    <div className="space-y-4">
      <div className="text-center">
        <h3 className="text-2xl font-bold text-[#2E2E2E] mb-2 font-['Poppins']">
          Want something unique? 🎨
        </h3>
        <p className="text-[#2E2E2E]/70">
          Describe your dream portrait style
        </p>
      </div>

      <div className="relative">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value.slice(0, MAX_CHARS))}
          placeholder="E.g., 'Soft watercolor style with pastel colors' or 'Vintage sepia toned photograph'"
          maxLength={MAX_CHARS}
          rows={4}
          className="w-full px-6 py-4 bg-white border-2 border-[#FFD6E0] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#FF9AC1] focus:border-transparent transition-all resize-none text-[#2E2E2E]"
          aria-label="Custom portrait description"
        />
        <div className="absolute bottom-3 right-4 text-sm text-[#2E2E2E]/50">
          {remaining} characters left
        </div>
      </div>

      <div className="bg-[#FFE8F0] rounded-2xl p-4 border border-[#FFD6E0]">
        <p className="text-sm text-[#2E2E2E]/80">
          <span className="font-semibold">💡 Tip:</span> Be specific! Mention colors, mood, artistic style, or background elements you'd like to see.
        </p>
      </div>
    </div>
  );
}

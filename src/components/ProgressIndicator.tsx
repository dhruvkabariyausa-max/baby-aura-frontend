import { Check } from 'lucide-react';

interface ProgressIndicatorProps {
  currentStep: number;
  steps: string[];
  isStepComplete: (step: number) => boolean;
}

export function ProgressIndicator({ currentStep, steps, isStepComplete }: ProgressIndicatorProps) {
  return (
    <div className="w-full max-w-2xl mx-auto mb-12">
      <div className="flex items-center justify-between">
        {steps.map((step, idx) => {
          const stepNum = idx + 1;
          const isComplete = isStepComplete(stepNum);
          const isCurrent = currentStep === stepNum;

          return (
            <div key={stepNum} className="flex items-center flex-1">
              <div className="flex flex-col items-center">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold text-sm transition-all duration-300 ${
                    isCurrent
                      ? 'bg-gradient-to-br from-[#FFD6E0] to-[#FF9AC1] text-white ring-4 ring-[#FFD6E0]/30 scale-110'
                      : isComplete
                      ? 'bg-gradient-to-br from-[#FFD6E0] to-[#FF9AC1] text-white'
                      : 'bg-[#FFE8F0] text-[#2E2E2E] border-2 border-[#FFD6E0]'
                  }`}
                >
                  {isComplete ? <Check className="w-5 h-5" /> : stepNum}
                </div>
                <span className="text-xs font-medium text-[#2E2E2E] mt-2 text-center w-20 line-clamp-2">
                  {step}
                </span>
              </div>

              {stepNum < steps.length && (
                <div
                  className={`h-1 flex-1 mx-2 transition-colors duration-300 ${
                    isComplete ? 'bg-gradient-to-r from-[#FF9AC1] to-[#FFD6E0]' : 'bg-[#FFE8F0]'
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

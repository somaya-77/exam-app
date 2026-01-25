// components/quiz/QuizNavigation.tsx

import { QuizNavigationProps } from "@/lib/types/types";


export function QuizNavigation({
  onNext,
  onPrev,
  isFirst,
  isLast,
}: QuizNavigationProps) {
  return (
    <div className="flex justify-between mt-8">
      <button
        disabled={isFirst}
        onClick={onPrev}
        className="px-6 py-2 bg-gray-200 rounded disabled:opacity-50"
      >
        Previous
      </button>

      <button
        onClick={onNext}
        className="px-6 py-2 bg-blue-600 text-white rounded"
      >
        {isLast ? "Finish" : "Next"}
      </button>
    </div>
  );
}

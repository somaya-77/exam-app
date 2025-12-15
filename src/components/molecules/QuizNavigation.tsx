// components/quiz/QuizNavigation.tsx
interface Props {
  onNext: () => void;
  onPrev: () => void;
  isFirst: boolean;
  isLast: boolean;
}

export function QuizNavigation({
  onNext,
  onPrev,
  isFirst,
  isLast,
}: Props) {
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

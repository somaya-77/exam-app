import { QuizProgressProps } from "@/lib/types/types";

export default function QuizProgress({ current, total }: QuizProgressProps) {
  const percent = (current / total) * 100;

  return (
    <div className="space-y-1">
      <div className="flex justify-between text-sm text-gray-500">
        <span>Frontend Development - CSS Quiz</span>
        <span>
          Question {current} of {total}
        </span>
      </div>

      <div className="h-2 bg-gray-200 rounded">
        <div
          className="h-2 bg-blue-600 rounded transition-all"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

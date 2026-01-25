// components/quiz/QuestionCard.tsx
export default function QuestionCard({ title }: { title: string }) {
  return (
    <h2 className="text-blue-600 font-bold text-lg mt-6">
      {title}
    </h2>
  );
}

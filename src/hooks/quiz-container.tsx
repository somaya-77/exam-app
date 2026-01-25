'use client'
import { Quiz } from "@/lib/types/types";
import { useState } from "react";


export default function useQuiz(quiz: Quiz) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const question = quiz.questions[index];

  return {
    question,
    index,
    total: quiz.questions.length,
    answer: answers[question.id],
    setAnswer: (value: string) =>
      setAnswers({ ...answers, [question.id]: value }),
    next: () => setIndex((i) => i + 1),
    prev: () => setIndex((i) => i - 1),
  };
}

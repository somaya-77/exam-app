// features/quiz/types.ts
export interface Option {
  id: string;
  label: string;
}

export interface Question {
  id: string;
  title: string;
  options: Option[];
}

export interface Quiz {
  title: string;
  category: string;
  questions: Question[];
}

import { FieldValues, UseFormReturn } from "react-hook-form";


export type Status = "default" | "error" | "disabled";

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


export type Subject = {
    _id: string;
    name: string;
    icon: string;
};

export interface PlatformData {
    id: number;
    icon: React.ReactNode;
    title: string;
    description: string;
};

export interface Data {
    id: number;
    label: string;
    placeholder?: string | undefined;
    type: string;
    name: string;
}

export interface AuthFormProps<T extends FieldValues> {
    title: "Login" | "Create Account" | "Create a New Password" | "Forgot Password" | "Verify OTP";
    data: Data[];
    titleBtn: string;
    handleSubmit: (e?: React.BaseSyntheticEvent) => void;
    path: string;
    form: UseFormReturn<T>;
    titleLinkPage?: string;
    description?: string;
    icon?: boolean;
    email?: string | null | undefined;
}

export interface DataProps {
    id: number;
    title: string;
    icon: string;
    path: string;
}

export interface QuizProgressProps {
    current: number;
    total: number;
}

export interface QuestionOptionsProps {
    options: Option[];
    value?: string;
    onChange: (id: string) => void;
}

export interface QuizNavigationProps {
    onNext: () => void;
    onPrev: () => void;
    isFirst: boolean;
    isLast: boolean;
}

export interface Exam {
    duration: number;
    numberOfQuestions: number;
    title: string;
    active: boolean;
}

export interface AnswersProps {
    answer: string;
    key: string;
    correct: string;
}
export interface SingleQuestionProps {
    question: string;
    exam: Exam;
    answers: AnswersProps[]
}


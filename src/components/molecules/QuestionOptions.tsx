import { Option } from "@/lib/features/types";


interface Props {
    options: Option[];
    value?: string;
    onChange: (id: string) => void;
}

export function QuestionOptions({ options, value, onChange }: Props) {
    return (
        <div className="space-y-3 mt-4">
            {options.map((option) => (
                <label
                    key={option.id}
                    className="flex items-center gap-3 p-3 bg-gray-50 rounded cursor-pointer"
                >
                    <input
                        type="radio"
                        checked={value === option.id}
                        onChange={() => onChange(option.id)}
                    />
                    {option.label}
                </label>
            ))}
        </div>
    );
}

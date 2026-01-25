import { QuestionOptionsProps } from "@/lib/types/types";
import { Label } from "@/components";

export default function QuestionOptions({ options, value, onChange }: QuestionOptionsProps) {
    return (
        <div className="space-y-3 mt-4">
            {options.map((option) => (
                <Label
                    key={option.id}
                    className="flex items-center gap-3 p-3 bg-gray-50 rounded cursor-pointer"
                >
                    <input
                        type="radio"
                        checked={value === option.id}
                        onChange={() => onChange(option.id)}
                    />
                    {option.label}
                </Label>
            ))}
        </div>
    );
}

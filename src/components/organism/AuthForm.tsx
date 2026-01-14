
import TypeInputs from "../molecules/TypeInputs";
import RePathForm from "../atoms/RePathForm";
import { UseFormReturn, FieldValues } from "react-hook-form";
import { Button } from "../atoms/Button";


export interface Data {
    id: number;
    label: string;
    placeholder?: string | undefined;
    type: string;
    name: string;
}

interface AuthFormProps<T extends FieldValues> {
    title: "login" | "create account" | "Create a New Password";
    data: Data[];
    titleBtn: string;
    handleSubmit: (e?: React.BaseSyntheticEvent) => void;
    path: string;
    form: UseFormReturn<T>;
}

const AuthForm = <T extends FieldValues>({ title, data, titleBtn, handleSubmit, path, form }: AuthFormProps<T>) => {
    return (
        <form onSubmit={handleSubmit} className="h-screen flex flex-col gap-4 w-2/3 mx-auto justify-center">
            <h3 className="capitalize font-bold text-3xl">{title}</h3>
            <div className="flex flex-col gap-6 justify-center items-center w-full">
                <div className="flex gap-6 w-full">
                    {data
                        .filter(item => item.name === "firstName" || item.name === "lastName")
                        .map(item => (
                            <div key={item.id} className="w-1/2">
                                <TypeInputs {...item} form={form} />
                            </div>
                        ))}
                </div>

                {data
                    .filter(item => item.name !== "firstName" && item.name !== "lastName")
                    .map(item => (
                        <div key={item.id} className="w-full">
                            <TypeInputs {...item} form={form} />
                        </div>
                    ))}


            </div>
            <div className="flex flex-col gap-6 justify-center items-center">
                <Button type="submit">{titleBtn}</Button>
                <RePathForm title={title} />
            </div>
        </form>
    )
}

export default AuthForm;









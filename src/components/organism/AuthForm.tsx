
import TypeInputs from "../molecules/TypeInputs";
import RePathForm from "../atoms/RePathForm";
import { Form, UseFormReturn, FieldValues } from "react-hook-form";
import { Button } from "../atoms/Button";


export interface Data {
    id: number;
    label: string;
    placeholder?: string | undefined;
    type: string;
    name: string;
}

interface AuthFormProps<T extends FieldValues> {
    title: "login" | "create account"|"Create a New Password"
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
            <div className="flex flex-col gap-6 justify-center items-center">
                {data.map((item: Data) => {
                    return (
                        <TypeInputs key={item.id} {...item} form={form}/>
                    )
                })}
            </div>
            {title === "login" && <div className="flex justify-end">
                <p className="text-primary font-medium text-sm">Forgot your password?</p>
            </div>}
            <div className="flex flex-col gap-6 justify-center items-center">
                <Button type="submit">{titleBtn}</Button>
                <RePathForm title={title} />
            </div>
        </form>
    )
}

export default AuthForm;









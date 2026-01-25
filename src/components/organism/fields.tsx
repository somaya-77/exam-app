import Link from "next/link";
import { FieldValues } from "react-hook-form";
import { AuthFormProps } from "@/lib/types/types";
import TypeInputs from "../molecules/type-inputs";
import { Button } from "../atoms/button";
import RePathForm from "../atoms/re-path-form";
import { MoveRight } from "lucide-react";

export default function Fields<T extends FieldValues>({ title, data, titleBtn, handleSubmit, path, form, titleLinkPage, icon }: AuthFormProps<T>) {

    return (
        <form onSubmit={handleSubmit} >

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

                <div className="w-full flex justify-end ">
                    <Link className="text-blue-600 font-medium -mt-2 mb-4" href={path}>{titleLinkPage}</Link>
                </div>
            </div>

            {title === "Verify OTP" && <p className="text-sm w-full mb-4 flex items-center justify-center gap-2">
                <span className="text-gray-500">Didn't receive the code?</span>
                <Link className="text-blue-600" href={path}>Resend</Link>
            </p>}

            <div className="flex flex-col gap-6 justify-center items-center font-medium">
                <Button className="my-6" type="submit">{titleBtn} {icon && <span className="ml-2"><MoveRight /></span>}</Button>
                <RePathForm title={title} />
            </div>
        </form>

    )
}
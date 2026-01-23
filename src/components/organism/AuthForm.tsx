'use client';

import Link from "next/link";
import { Button } from "../atoms/button";
import RePathForm from "../atoms/RePathForm";
import { FieldValues } from "react-hook-form";
import TypeInputs from "../molecules/TypeInputs";
import { AuthFormProps } from "@/lib/types/types";

export default function AuthForm<T extends FieldValues>({ title, data, titleBtn, handleSubmit, path, form, titleLinkPage }: AuthFormProps<T>) {
    return (
        <form onSubmit={handleSubmit} className="h-screen flex flex-col gap-4 w-2/3 mx-auto justify-center my-16">
            <h3 className="capitalize title font-bold text-3xl">{title}</h3>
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
            <div className="flex flex-col gap-6 justify-center items-center font-medium">
                <Button type="submit">{titleBtn}</Button>
                <RePathForm title={title} />
            </div>
        </form>
    )
}










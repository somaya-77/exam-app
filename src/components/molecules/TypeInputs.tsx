
'use client'
import { Controller, useForm } from "react-hook-form";
import { Input } from "../atoms/Input";
import { Data } from "../organism/AuthForm";
import { Label } from "../ui/label";

const TypeInputs = ({ form, ...props }: Data) => {

    const inputStyle = "w-full flex flex-col gap-2"
    
    switch (props.type) {
        case "text":
            return (
                <div className={inputStyle}>
                    <Label>{props.label}</Label>
                    <Controller
                        control={form.control}
                        name={props.name}
                        render={({ field }) => (
                            <Input {...field} placeholder={props.placeholder} />
                        )}
                    />

                </div>
            )
        case "password":
            return (
                <div className={inputStyle}>
                    <Label>{props.label}</Label>
                    <Controller
                        control={form.control}
                        name={props.name}
                        render={({ field }) => (
                            <Input {...field} placeholder={props.placeholder} />
                        )}
                    />

                </div>
            )
        case "phone":
            return (
                <div className={inputStyle}>
                    <Label>{props.label}</Label>
                    <Controller
                        control={form.control}
                        name={props.name}
                        render={({ field }) => (
                            <Input {...field} placeholder={props.placeholder} />
                        )}
                    />

                </div>
            )

        default:
            return null;
    }

}

export default TypeInputs;

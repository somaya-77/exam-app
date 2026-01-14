
'use client'
import { Controller, useForm } from "react-hook-form";
import { PhoneInput } from 'react-international-phone';
import 'react-international-phone/style.css';
import { Input } from "../atoms/Input";
import { Data } from "../organism/AuthForm";
import { Label } from "../ui/label";

const TypeInputs = ({ form, ...props }: any) => {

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
                        rules={{ required: "Phone number is required" }}
                        render={({ field, fieldState }) => (
                            <>
                                <PhoneInput
                                    {...field}
                                    defaultCountry='eg'
                                    onChange={field.onChange}
                                    onBlur={field.onBlur}
                                    value={field.value}
                                />
                                {fieldState.error && (
                                    <p className="text-red-500 text-sm">{fieldState.error.message}</p>
                                )}
                            </>
                        )}
                    />

                </div>
            )

        default:
            return null;
    }

}

export default TypeInputs;

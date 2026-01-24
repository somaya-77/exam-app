// import { Controller } from "react-hook-form"
// import { PhoneInput } from 'react-international-phone';
// import 'react-international-phone/style.css';
// const CustomPhoneInput = (props: { label: string; name: string; form: any }) => {
//     return (
//         <div>
//             <Label>{props.label}</Label>
//             <Controller
//                 control={form.control}
//                 name={props.name}
//                 rules={{ required: "Phone number is required" }}
//                 render={({ field, fieldState }) => (
//                     <>
//                         <PhoneInput
//                             {...field}
//                             country={'eg'}
//                             inputProps={{
//                                 name: props.name,
//                                 required: true,
//                             }}
//                             specialLabel=""
//                             inputClass="w-full"
//                             containerClass="w-full"
//                         />
//                         {fieldState.error && (
//                             <p className="text-red-500 text-sm">{fieldState.error.message}</p>
//                         )}
//                     </>
//                 )}
//             />
//         </div>
//     )
// }

// export default CustomPhoneInput

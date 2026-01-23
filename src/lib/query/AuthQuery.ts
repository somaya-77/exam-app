// import Cookies from "js-cookie";
import { useMutation } from "@tanstack/react-query";
import { RegisterFormValues } from "../schemas/register.schema";
import { loginFormValues } from "../schemas/login.schema";
import { createPasswordFormValues } from "../schemas/create-password.schema";
import { axiosInstance } from "../axios";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

// React Query mutation hooks
export const useRegisterMutation = () => {
    return useMutation({
        mutationFn: async (data: RegisterFormValues) => {
            const res = await axiosInstance.post(`auth/signup`, data);
            return res.data;
        },
        onSuccess: (data) => {
            console.log("Registered successfully:", data);

            const token = data?.token;

             if (token) {
                // Cookies.set("token", token, {
                //     expires: 7,
                //     path: "/",
                //     sameSite: "lax",
                // });
            }
        },
        onError: (error: any) => {
            console.log("Error during registration:", error.response?.data || error.message);
        },
    });
};

export const useLoginMutation = () => {
    return useMutation({
        mutationFn: async (data: loginFormValues) => {
            const { data: res } = await axiosInstance.post("auth/signin", data);
            return res;
        },
        onSuccess: (data) => {
            const token = data?.token;

            if (token) {
                // Cookies.set("token", token, {
                //     expires: 7,
                //     path: "/",
                //     sameSite: "lax",
                // });
            }
        },
    });
};


export const useCreatePasswordMutation = () => {
    return useMutation({
        mutationFn: async (data: createPasswordFormValues) => {
            const res = await axiosInstance.post(`auth/create-password`, data);
            return res.data;
        },
        onSuccess: (data) => {
            console.log("Registered successfully:", data);
        },
        onError: (error: any) => {
            console.log("Error during registration:", error.response?.data || error.message);
        },
    });
};

// forgot password mutation
export const useForgotPasswordMutation = () => {
    return useMutation({
        mutationFn: async (data: createPasswordFormValues) => {
            const res = await axiosInstance.post(`auth/forgot-password`, data);
            return res.data;
        },
        onSuccess: (data) => {
            console.log("Registered successfully:", data);
        },
        onError: (error: any) => {
            console.log("Error during registration:", error.response?.data || error.message);
        },
    });
};

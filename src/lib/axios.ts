import axios from "axios";
import { useSession } from "next-auth/react";
// import Cookies from "js-cookie";

export const axiosInstance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_BASE_URL,
});

// axiosInstance.interceptors.request.use(
//     (config) => {

//            const session = useSession()
//            const token = session?.accessToken;
//         if (token) {
//             config.headers.token = token;

//         }

//         return config;
//     },
//     (error) => Promise.reject(error)
// );

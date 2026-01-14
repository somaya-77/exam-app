import axios from "axios";
// import Cookies from "js-cookie";

export const axiosInstance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_BASE_URL,
});

axiosInstance.interceptors.request.use(
    (config) => {
        // const token = Cookies.get("token");
        // console.log("Token from cookie:", token);
        // if (token) {
        //     config.headers.token = token;

        // }

        return config;
    },
    (error) => Promise.reject(error)
);

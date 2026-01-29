import { DataProps, PlatformData } from "../types/types";
import { FocusedIcon, SmartIcon, TailoredIcon } from "../svg";

export const registerInputs = [
    { id: 1, label: "First Name", type: "text", name: "firstName", placeholder: "Ahmed" },
    { id: 2, label: "Last Name", type: "text", name: "lastName", placeholder: "Abdullah" },
    { id: 3, label: "username", type: "text", name: "username", placeholder: "user123" },
    { id: 4, label: "Email", type: "text", name: "email", placeholder: "user@example.com" },
    { id: 5, label: "Phone", type: "phone", name: "phone", placeholder: "1012345678" },
    { id: 6, label: "Password", type: "password", name: "password" },
    { id: 7, label: "Confirm Password", type: "password", name: "rePassword" }
];

export const profileInputs = [
    { id: 1, label: "First Name", type: "text", name: "firstName", placeholder: "Ahmed" },
    { id: 2, label: "Last Name", type: "text", name: "lastName", placeholder: "Abdullah" },
    { id: 3, label: "username", type: "text", name: "username", placeholder: "user123" },
    { id: 4, label: "Email", type: "text", name: "email", placeholder: "user@example.com" },
    { id: 5, label: "Phone", type: "phone", name: "phone", placeholder: "1012345678" },
];

export const changePasswordInputs = [
    { id: 1, label: "Current Password", type: "password", name: "oldPassword" },
    { id: 2, label: "New Password", type: "password", name: "password" },
    { id: 3, label: "Confirm New Password", type: "password", name: "rePassword" },
];

export const loginInputs = [
    { id: 1, label: "Email", placeholder: "user@example.com", type: "text", name: "email" },
    { id: 2, label: "Password", type: "password", name: "password" }
];

export const forgotPasswordInputs = [
    { id: 1, label: "Email", placeholder: "user@example.com", type: "text", name: "email" },

];

export const confirmInputs = [
    { id: 1, label: "Your Email", type: "text", name: "email" },
    { id: 2, label: "New Password", type: "password", name: "newPassword" }
];

export const otpInputs = [
    { id: 1, label: "OTP Code", type: "otp", name: "resetCode" },
];

export const platformData: PlatformData[] = [
    { id: 1, icon: <TailoredIcon />, title: "Tailored Diplomas", description: "Choose from specialized tracks like Frontend, Backend, and Mobile Development." },
    { id: 2, icon: <FocusedIcon />, title: "Focused Exams", description: "Access topic-specific tests including HTML, CSS, JavaScript, and more." },
    { id: 3, icon: <SmartIcon />, title: "Smart Multi-Step Forms", description: "Choose from specialized tracks like Frontend, Backend, and Mobile Development." },
];

export const data: DataProps[] = [
    { id: 1, title: "Diplomas", icon: "GraduationCap", path: "/" },
    { id: 2, title: "Account Settings", icon: "UserRound", path: "/account/profile" }
];


export const accountSettingsData: DataProps[] = [
    { id: 1, title: "Profile", icon: "CircleUserRound", path: "/account/profile" },
    { id: 2, title: "Change Password", icon: "Lock", path: "/account/change-password" }
];
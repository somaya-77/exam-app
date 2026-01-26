import Link from "next/link";

export default function RePathForm({ title }: { title: string }) {
    let text = "";
    let link = "";
    let path = "";

    switch (title) {
        case "Login":
            text = "Don’t have an account?";
            link = "Create yours";
            path = "/register";
            break;

        case "Create Account":
            text = "Already have an account?";
            link = "Login";
            path = "/login";
            break;

        case "Create a New Password":
        case "Forgot Password":
        case "Verify OTP":
            text = "Don't have an account?";
            link = "Create yours";
            path = "/register";
            break;

        default:
            return null;
    }

    return (
        <p className="text-sm text-accent flex gap-2">
            <span className="text-gray-500">{text}</span>
            <Link className="text-blue-600" href={path}>{link}</Link>
        </p>
    );
};

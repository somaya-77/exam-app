import Link from "next/link";

const RePathForm = ({ title }: { title: string }) => {
    let text = "";
    let link = "";
    let path = "";

    switch (title) {
        case "login":
            text = "Don’t have an account?";
            link = "Create yours";
            path = "/register";
            break;

              case "create account":
            text = "Already have an account?";
            link = "Login";
            path = "/login";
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

export default RePathForm;
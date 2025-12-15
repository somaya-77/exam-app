import Link from "next/link";

const RePathForm = ({ title }: { title: string }) => {
    let text = "";
    let link = "";
    let path = "";

    switch (title) {
        case "login":
            text = "Don’t have an account? ";
            link = "Create yours";
            path = "/register";
            break;

        default:
            return null;
    }

    return (
        <Link href={path}>
            <p className="text-sm text-accent flex gap-2">
                {text}
                <span className="text-primary">{link}</span>
            </p>
        </Link>
    );
};

export default RePathForm;
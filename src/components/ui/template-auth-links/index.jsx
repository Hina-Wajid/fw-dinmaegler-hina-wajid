import Link from "next/link";
import { IconUserLogin } from "../../layout/icons";
import checkcookies from "@/utility-library/checkcookies";



export default async function TemplateAuthLinks() {

    const isLoggedIn = await checkcookies();

    return (
        <div className="flex gap-2">
            <Link href={isLoggedIn ? "/" : "/login"}>
                <IconUserLogin />
            </Link>

            {isLoggedIn ? (
                <Link href="/">
                    <h2 className="text-lg font-normal">Log ud</h2>
                </Link>
            ) : (
                <Link href="/login">
                    <h2 className="text-lg font-normal">Log ind</h2>
                </Link>
            )}
        </div>
    );
}




import Link from "next/link";
import { IconUserLogin } from "../../layout/icons";
import checkcookies from "@/utility-library/checkcookies";
import logoutAction from "@/utility-library/logout-action";

export default async function AuthLinks() {
    const isLoggedIn = await checkcookies();

    return (
        <div className="flex gap-2">

            <IconUserLogin />
            {isLoggedIn ? (
                <>
                    <form action={logoutAction}>
                        <button
                            type="submit"
                            className="text-lg font-normal"
                        >
                            Log ud
                        </button>
                    </form>
                </>
            ) : (
                <Link href="/login">

                    <h2 className="text-lg font-normal">
                        Log ind
                    </h2>
                </Link>
            )}
        </div>
    );
}

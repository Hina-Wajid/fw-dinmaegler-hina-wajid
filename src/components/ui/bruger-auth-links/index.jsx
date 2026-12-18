import Link from "next/link";
import { IconUserLogin } from "../../layout/icons";
import checkcookies from "@/utility-library/checkcookies";



export default async function BrugerAuthLinks() {

    const isLoggedIn = await checkcookies();

    return (
        <>
            {!isLoggedIn && (
                <li>
                    <Link href="/register-user">Opret bruger</Link>
                </li>
            )
            }
        </>
    );
}


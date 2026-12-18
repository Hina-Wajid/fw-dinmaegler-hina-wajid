import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";
export const instant = false;
export default async function Favourites() {
    const cookieStore = await cookies();
    if (!cookieStore.has("token")) {
        redirect("/login");
    }
    return (
        <>
            <Suspense fallback={<span>Loading...</span>}>
                <h2>Her er dine favoritter</h2>
            </Suspense>

        </>);
}

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
export const instant = false;
export default async function checkcookies() {
    const cookieStore = await cookies();
    // console.log(cookieStore.get("token").value);

    if (!cookieStore.has("token")) {
        return false;
    }

    else {
        return true;

    }
}
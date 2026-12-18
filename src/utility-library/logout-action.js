
"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function logoutAction() {
    const cookieStore = await cookies();

    cookieStore.delete("token");
    revalidatePath("/") //what should be refreshed? what if i want to refresh whole project
    redirect("/");
}

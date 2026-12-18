"use server"
import { userFormSchema } from "@/utility-library/schema";
import serverFetch from "@/utility-library/server-fetch";
import z from "zod";

export default async function registerUserAction(preState, formData) {

    const { name, email, password, confirmPassword } = Object.fromEntries(formData)

    const validated = userFormSchema.safeParse({ name, email, password, confirmPassword });
    console.log(validated.data);

    if (!validated.success)
        return {
            name,
            email,
            password,
            confirmPassword,
            error: z.flattenError(validated.error).fieldErrors
        }

    try {
        const addUser = await serverFetch({
            endpoint: "/auth/register",
            method: "POST",

            body: {
                ...validated.data
            }

        }
        );
        console.log(addUser);

    }

    catch (error) {
        if (error.message === "API_RESPONSE_NOT_OK") {
            return {
                name: validated.data.name,
                email: validated.data.email,
                password: validated.data.password,
                confirmPassword: validated.data.confirmPassword,
                message: "Noget gik galt , prøv igen!"
            }
        }
    }

    return {
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        message: "Brugeren er oprettet"
    }
}
/* {
                name: validated.data.name,
                email: validated.data.email,
                password: validated.data.password
            } */

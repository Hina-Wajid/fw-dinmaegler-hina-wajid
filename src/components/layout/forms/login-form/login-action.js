"use server"
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { loginFormSchema } from "@/utility-library/schema"
import serverFetch from "@/utility-library/server-fetch";
import z from "zod";
let data;
export default async function loginAction(preState, FormData) {
    const { email, password } = Object.fromEntries(FormData);

    const validated = loginFormSchema.safeParse({ email, password })
    if (!validated.success) {
        return {
            email,
            password,
            error: z.flattenError(validated.error).fieldErrors
        };
    }

    //after validation code with go further and we will send data to api. POST method
    //we will use try to get any error
    try {

        data = await serverFetch({
            endpoint: "/auth/login",
            method: "POST",
            body: {
                ...validated.data
            }
        })

    }
    catch (error) {
        if (error.message === "API_RESPONSE_NOT_OK") {
            return {
                email: validated.data.email,
                password: validated.data.password,
                message: "forkert brugernavn eller password , prøv igen!"
            }
        }


    }
    //create a constant with cookie() is a function from next/headers library
    const cookieStore = await cookies();
    //we are setting cookie config object. where we have name, inhold and config info. how long it will stay fresh, access mode
    cookieStore.set("token", data.user.accessToken, {
        maxAge: 3600,
        sameSite: "strict"
    })



    redirect("/favourites");

}

/* overblik over hvad forgår i den her fil, hvad er formål med den her dokument

- vi validere formData ved hælp af zod. vi validere noget data der kommer fra fomular. lykkes det 
- hvis validering lykkes
-vi sender request til api 
-hvis vi får svar som token
- opretter vi en cookie ved hælp af next cookies()
-side bliver redirect til favourite side. 
*/
/* så kan man forklar 
-hvordan du validere det .
- zod er en bibliotek som inholder predefineret methoder . så vi kan lave en schema.  den bevøver ikke være kun formular 
- forskellen mellem parse og safeParse er at parse har ikke try and catch. vi ungår try/catch throw med safeparse method
-define a scheme with zod object z . den  giver et skabalon for regler for validate.
-sammenlign schema med den object 
hvad gøre vi med den object vi har fået
- svar er den object assign til constant name validated. 
- geneem gaurd clause vi checker om true/false (fordi validate .success er en boolean)
-can vi går videre. vi returene et objekt som inholder userame, password

-in case of error  :object  bliver return to form-to scheme
-validereings fejl bliver skrev på form. 

- hvis kommer igennem guard clause . 
- vi laver en request 
- vi sender request til bestemmte api- med vores endpoint , method POST
-post inholder brugernavn adgangskode

-hvad får vi tilbage fra api?
-vi får ikke en json men Promise. og TOKEN
await promise bliver resolved /opfylde eller await
JSON WEB TOKEN
-vi get JWT back from api. and vi gemmer den i en cookie. 

*/

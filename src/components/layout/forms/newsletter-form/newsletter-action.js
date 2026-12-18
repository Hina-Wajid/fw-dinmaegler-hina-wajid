"use server";
import serverFetch from "@/utility-library/server-fetch";
import z from "zod";
//see zod documentation 

export default async function newsletterAction(prevState, formData) {
    //we recieve an object named FormData.
    //console.log(formData);
    //console.log(formData.get("name"));

    //extract name and email- it has getter setter function to get value from object
    const email = formData.get("email");
    //alternatively we can use this method and write as 
    //const{name, email} =Object.fromEntries(formData)

    //create an object using z from zod with standard object for our input name and values. using z's object
    const schema = z.object(
        {
            email: z.email(" Det er ikke email")
        }
    )//hvordan den skal se ud

    const validated = schema.safeParse({ email }) //vi tage scehma og bruger method safeParse to check


    //console.log(z.flattenError(validated.error))
    //checks if 
    if (!validated.success)
        return {
            email,
            error: z.flattenError(validated.error).fieldErrors
        }

    //after validation code with go further and we will send data to api. POST method
    //we will use try to get any error
    try {
        const subscriber = await serverFetch({
            endpoint: "/subscribers",
            method: "POST",
            body: { ...validated.data }
        }
        );
        console.log(subscriber);
    }
    // if try worked go to return or catch the error and handle it. 
    //hvis try ikke virker så behandler vi error
    catch (error) {
        if (error.message === "API_RESPONSE_NOT_OK") {
            return {
                email: validated.data.email,
                message: "Noget gik galt , prøv igen!"
            }
        }
    }

    //everything that we are returning here becomes formState

    //return empty strings  og send tak besked
    return {
        email: "",
        message: "tak for tilmelding"
    }
}

// if (error.message === "API_RESPONSE_NOT_OK")
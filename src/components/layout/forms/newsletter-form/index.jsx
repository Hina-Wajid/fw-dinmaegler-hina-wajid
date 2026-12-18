"use client"
//client side hona zaroori hai
//abb iss wali excercise mein user ko error message bhejnay k liayay kaisay kartay hain daikhtay hain

import { useActionState } from "react";
//ye react ka hook hai jo form k liyay use hota hai
//useActionState say hum ssr action ka jawab laingy 

import newsletterAction from "./newsletter-action"; //same folder mein hai
//ye wow function hai jo form par kiayay janay walya action ko handle karay ga 
//action wraper 
export default function NewsletterForm() {
    const [formState, formAction, pending] = useActionState(newsletterAction, { email: "" })
    // const[variable name, edge function (jo action mein bheja jayay ga), status] =useActionState -ye aik react hook hai (initialise formSate, edge function wrapper)
    return (
        <form action={formAction} className="col-span-6 flex gap-4 items-center">
            <div >
                <label>
                    <input className="border-solid min-w-px bg-white" type="email" name="email" id="email" placeholder="Indtast din email adresse" defaultValue={formState.email} />
                    {formState.error?.email && <span>{formState.error?.email[0]}</span>}
                </label>
            </div>
            <button type="submit" className="navy-background-white-text text-bold px-4 py-1 rounded-md"
                disabled={pending}>
                {pending ? "Tilmelder..." : "Tilmeld"}
            </button>
            {formState.message && <span>{formState.message} </span>}
        </form>
    );
}
//formData will be sent
"use client"
import { useState } from "react";
import { useActionState } from "react";
import registerUserAction from "./register-user-action";

const initialState = { name: "", email: "", password: "", confirmPassword: "", error: undefined }

export default function RegisterUserForm() {
    const [formState, formAction, pending] = useActionState(registerUserAction, initialState)

    return (
        <form action={formAction} className="col-start-5 col-span-4 my-4">
            <div className="my-4">
                <label className="flex flex-col">
                    <span>Fuld Navn</span>
                    <input type="text" name="name" className="border round-md py-2 px-1.5" placeholder="Fuld Navn" defaultValue={formState.name} />
                    {formState.error?.name && <span>{formState.error?.name}</span>}
                </label>
            </div >
            <div className="my-4">
                <label className="flex flex-col">
                    <span>Email</span>
                    <input className="border-solid py-2 px-1.5 bg-white outline" type="email" name="email" id="email" placeholder="Email adresse" defaultValue={formState.email} />
                    {formState.error?.email && <span>{formState.error?.email[0]}</span>}
                </label>
            </div>
            <div className="my-4">
                <label className="flex flex-col">
                    <span>Adgangkode</span>
                    <input type="password" name="password" placeholder="Password" className="border round-md py-2 px-1.5" />
                    {formState.error?.password && <span>{formState.error?.password}</span>}
                </label>
            </div>
            <div className="my-4">
                <label className="flex flex-col">
                    <span>Bekræft password</span>
                    <input type="password" name="confirmPassword" placeholder="Bekræft password" className="border round-md py-2 px-1.5" />
                    {formState.error?.confirmPassword && <span>{formState.error?.confirmPassword}</span>}
                </label>
            </div>
            {/* <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-md">Log ind</button> */}
            <button type="submit" className="bg-blue-500 text-white text-bold px-4 py-1 rounded-md"
                disabled={pending}>
                {pending ? "Opretter..." : "Opret bruger"}
            </button>
            {formState.message && <span>{formState.message} </span>}
        </form>
    );
}

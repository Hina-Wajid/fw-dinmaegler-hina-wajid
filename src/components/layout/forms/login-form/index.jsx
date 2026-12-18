"use client"

import { useActionState } from "react";
import loginAction from "./login-action.js"

const initialState = { email: "", password: "", error: undefined }

export default function LoginForm() {
    const [formState, formAction, pending] = useActionState(loginAction, initialState)

    return (
        <form action={formAction} className="col-start-5 col-span-4">
            <div className="my-2">
                <label className="flex flex-col">
                    <span className="my-1">Email</span>
                    <input type="text" name="email" className="border round-md" placeholder="Email" defaultValue={formState.email} />
                    {formState.error?.email && <span>{formState.error?.email}</span>}
                </label>
            </div>
            <div className="my-3">
                <label className="flex flex-col">
                    <span className="my-1">Password</span>
                    <input type="password" name="password" placeholder="Password" className="border round-md" />
                    {formState.error?.password && <span>{formState.error?.password}</span>}
                </label>
            </div>
            {/* <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-md">Log ind</button> */}
            <button type="submit" className="bg-blue-500 text-white text-bold px-4 py-1 rounded-md"
                disabled={pending}>
                {pending ? "Logger ind..." : "Login"}
            </button>
            {formState.message && <span>{formState.message} </span>}
        </form>
    );
}

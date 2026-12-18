import z from "zod";
export const loginFormSchema = z.object({
    email: z.string().min(4, "Dit brugernavn skal være mindst 4 tegn"),
    password: z.string().min(6, "Dit adgangkode skal være mindst 6 tegn")
});
export const userFormSchema = z.object({
    name: z.string().min(4, "Dit brugernavn skal være mindst 4 tegn"),
    email: z.email(" Indtast en gyldig e-mailadresse."),
    password: z.string().min(6, "Dit adgangkode skal være mindst 6 tegn"),
    confirmPassword: z.string()

}).refine((data) => data.password === data.confirmPassword, {
    message: "Adgangskode matcher ikke",
    path: ["confirmPassword"],
})

export const strictPassword = z.object({
    password: z.string()
        .min(8, "Password must be at least 8 characters")
        .regex(/[A-Z]/, "At least one uppercase letter required")
        .regex(/[a-z]/, "At least one lowercase letter required")
        .regex(/[0-9]/, "At least one number required")
        .regex(/[^A-Za-z0-9]/, "At least one special character required"),

})
/* - .min() → Length check karta hai.
- .max() → Maximum length check karta hai.
- .regex() → Pattern check karta hai.
- .refine() → Custom condition check karta hai. */
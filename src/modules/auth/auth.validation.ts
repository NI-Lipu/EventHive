import { z } from "zod";


const signupValidationSchema = z.object({
    name: z.string().trim().min(2).max(50),
    email: z.email({ error: "Please provide a valid email" }),
    password: z.string().min(6, { error: "Password must be at least 6 characters" }),
    role: z.enum(["attendee", "organizer"], {error:"Role must be either attendee or organizer"}).default("attendee")
});

const loginValidationSchema = z.object({
    email: z.email({ error: "Please provide a valid email" }),
    password: z.string().min(6, { error: "Password must be at least 6 characters" })

})




export const authValidation = {
    signupValidationSchema,
    loginValidationSchema
}

type SingupInput = z.infer<typeof signupValidationSchema>
type loginInput = z.infer<typeof loginValidationSchema>
export type {
    SingupInput,
    loginInput
}
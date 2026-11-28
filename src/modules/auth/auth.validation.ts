import { z } from "zod";


const signupValidationSchema = z.object({
    name: z.string().trim().min(2).max(50),
    email: z.email({ error: "Please provide a valid email" }),
    password: z.string().min(6, { error: "Password must be at least 6 characters" }),
    role: z.enum(["attendee", "organizer"]).default("attendee")
});

type SingupInput = z.infer<typeof signupValidationSchema>


export const authValidation = {
    signupValidationSchema
}
export type {
    SingupInput
}
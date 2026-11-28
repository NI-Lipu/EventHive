import { z } from "zod";

const createEventValidationSchema = z.object({
    title: z.string()
        .trim()
        .min(3, { error: "Title must be at least 3 characters" })
        .max(300, { error: "Title cannot exceed 300 characters" }),

    description: z.string()
        .trim()
        .min(10, { error: "Description must be at least 10 characters" }),

    category: z.string()
        .trim()
        .min(1, { error: "Category is required" })
        .max(20, { error: "Category cannot exceed 20 characters" }),

    date: z.iso.datetime({
        error: "Please provide a valid date and time",
    }),

    location: z.string()
        .trim()
        .min(1, { error: "Location is required" }),

    total_seats: z.number()
        .int({ error: "Total seats must be an integer" })
        .positive({ error: "Total seats must be greater than 0" }),

    price: z.number()
        .nonnegative({ error: "Price cannot be negative" }),
});


export const eventValidation = {
    createEventValidationSchema,
};

export type CreateEventInput = z.infer<typeof createEventValidationSchema>;
import z from "zod";

export const expensesValidation = z.object({
    title: z.string()
        .min(1, { message: "This field require more than 2 character" })
        .max(20, { message: "This feild less than 20 character" }),
    category: z.string()
        .min(1, { message: "Please select any one" }),
    amount: z.coerce.string()
        .regex(/^[1-9]\d*(\.\d+)?$/, { message: "Enter a valid amount" })
})

export type expenses = z.infer<typeof expensesValidation>;

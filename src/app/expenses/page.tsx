"use client"

import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Controller, SubmitHandler, useForm } from "react-hook-form"
import { expenses, expensesValidation } from "../schema/validation"
import { zodResolver } from "@hookform/resolvers/zod"
import useExpensesStore from "../store/expensesStore"


const category = [
    { value: "Shopping", label: "Shopping" },
    { value: "Grocery", label: "Grocery" },
    { value: "Bills", label: "Bills" },
    { value: "Education", label: "Education" },
    { value: "Medical", label: "Medical" },
]
const ExpenseForm = () => {

    const { register, handleSubmit, control, reset, formState: { errors } } = useForm<expenses>({
        defaultValues: {
            title: "",
            amount: "",
            category: "",
        },
        resolver: zodResolver(expensesValidation)
    });

    const addExpense = useExpensesStore((state) => state.addExpense);

    const onSubmit: SubmitHandler<expenses> = (data) => {
        addExpense({
            id: crypto.randomUUID(),
            title: data.title,
            amount: Number(data.amount),
            category: data.category,
            createdAt: new Date().toISOString(),
        });
        reset();
        console.log(data)
    }

    return (
        <Card className="w-full max-w-sm">
            <CardHeader>
                <CardTitle>Add Your Expenses</CardTitle>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="flex flex-col gap-6">
                        <div className="grid gap-2">
                            <Label htmlFor="title">Expenses</Label>
                            <Input
                                {...register("title")}
                                id="title"
                                placeholder="Clothes, Medicene, etc."
                            />
                            {errors.title && (
                                <span className="text-red-700 text-sm">{errors.title?.message}</span>
                            )}
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="category">Select Your Expenses Type</Label>

                            <Controller
                                name="category"
                                control={control}
                                render={({ field }) => (
                                    <Select onValueChange={field.onChange} value={field.value}>
                                        <SelectTrigger className="w-full ">
                                            <SelectValue placeholder="Select a Expense" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectGroup>
                                                {
                                                    category.map((type) => (
                                                        <SelectItem key={type.value} value={type.value}>
                                                            {type.label}
                                                        </SelectItem>
                                                    ))
                                                }
                                            </SelectGroup>
                                        </SelectContent>
                                        {errors.category && (
                                            <span className="text-red-700 text-sm">{errors.category?.message}</span>
                                        )}
                                    </Select>
                                )}
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="amount">Amount</Label>
                            <Input
                                {...register("amount", { valueAsNumber: true })}
                                id="amount"
                                type="number"
                            />
                            {errors.amount && (
                                <span className="text-red-700 text-sm">{errors.amount?.message}</span>
                            )}
                        </div>
                        <div className="grid gap-2">
                            <Button type="submit" className="w-full cursor-pointer">
                                Add
                            </Button>
                        </div>
                    </div>
                </form>
            </CardContent>
        </Card>
    )
}

export default ExpenseForm

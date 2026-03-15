"use client"

import {
    Table,
    TableBody,
    TableCell,
    TableFooter,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import useExpensesStore from "../store/expensesStore";


export function ExpensesTable() {

    const expenses = useExpensesStore((state) => state.expenses);
    const total = useExpensesStore((state) => state.getTotal());

    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead className="w-25">Title</TableHead>
                    <TableHead className="text-center">All</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {expenses.map((data) => (
                    <TableRow key={data.id}>
                        <TableCell className="font-medium">{data.title}</TableCell>
                        <TableCell className="text-center">{data.category}</TableCell>
                        <TableCell className="text-right">{data.amount}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
            <TableFooter>
                <TableRow>
                    <TableCell colSpan={2}>Total</TableCell>
                    <TableCell className="text-right">{total}</TableCell>
                </TableRow>
            </TableFooter>
        </Table>
    )
}

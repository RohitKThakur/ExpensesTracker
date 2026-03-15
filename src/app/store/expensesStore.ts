import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Expense {
    id: string;
    title: string;
    amount: number;
    category: string;
    createdAt: string;
}

interface ExpensesState {
    expenses: Expense[];

    addExpense: (expense: Expense) => void;
    deleteExpense: (id: string) => void;
    updateExpense: (id: string, data: Partial<Expense>) => void;

    getTotal: () => number;
}

const useExpensesStore = create<ExpensesState>()(
    persist(
        (set, get) => ({
            expenses: [],

            addExpense: (expense) =>
                set((state) => ({
                    expenses: [...state.expenses, expense],
                })),

            deleteExpense: (id) =>
                set((state) => ({
                    expenses: state.expenses.filter((exp) => exp.id !== id),
                })),

            updateExpense: (id, data) =>
                set((state) => ({
                    expenses: state.expenses.map((exp) =>
                        exp.id === id ? { ...exp, ...data } : exp
                    ),
                })),

            getTotal: () =>
                get().expenses.reduce((total, curr) => total + curr.amount, 0),
        }),
        {
            name: "expenses-storage",
        }
    )
);

export default useExpensesStore;
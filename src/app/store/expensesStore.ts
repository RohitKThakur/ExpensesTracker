import { create } from 'zustand'

export interface ExpensesInterface {
    id: string;
    title: string;
    amount: number;
    select: [];
    createdAt: string
}

interface ExpensesInterfaceState {
    expenses: ExpensesInterface[]
}

const useExpensesStore = create<ExpensesInterfaceState>(() => {
    return {
        expenses: [],
    }
});

export default useExpensesStore;
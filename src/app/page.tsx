import ExpenseForm from "./expenses/page";
import { ExpensesTable } from "./expensestable/page";


export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold text-center mb-8">
          Expense Tracker
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">

          {/* Expense Form */}
          <div className="w-full">
            <ExpenseForm />
          </div>

          {/* Expense Table */}
          <div className="bg-white rounded-xl shadow p-4">
            <ExpensesTable />
          </div>

        </div>
      </div>
    </main>
  );
}

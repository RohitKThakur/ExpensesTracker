import ExpenseForm from "./expenses/page";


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
            <h2 className="text-xl font-semibold mb-4">
              Expense List
            </h2>
            ExpenseTable
          </div>

        </div>
      </div>
    </main>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";

interface Expense {
  id: number;
  matchName: string;
  description: string;
  totalAmount: number;
  paidBy: string;
  splitAmong: number;
  yourShare: number;
  settled: boolean;
  date: string;
}

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState<Expense[]>([
    {
      id: 1,
      matchName: "Cricket - Sector 18",
      description: "Turf booking + Water bottles",
      totalAmount: 500,
      paidBy: "Rahul Kumar",
      splitAmong: 10,
      yourShare: 50,
      settled: false,
      date: "2025-11-15"
    },
    {
      id: 2,
      matchName: "Badminton - PlayZone",
      description: "Court rental",
      totalAmount: 400,
      paidBy: "You",
      splitAmong: 4,
      yourShare: 100,
      settled: true,
      date: "2025-11-14"
    },
    {
      id: 3,
      matchName: "Football - JN Stadium",
      description: "Refreshments",
      totalAmount: 300,
      paidBy: "Amit Singh",
      splitAmong: 8,
      yourShare: 37.5,
      settled: false,
      date: "2025-11-13"
    }
  ]);

  const [showAddExpense, setShowAddExpense] = useState(false);
  const [newExpense, setNewExpense] = useState({
    matchName: "",
    description: "",
    totalAmount: "",
    splitAmong: "",
  });

  const totalOwed = expenses
    .filter(e => !e.settled && e.paidBy !== "You")
    .reduce((sum, e) => sum + e.yourShare, 0);

  const totalOwedToYou = expenses
    .filter(e => !e.settled && e.paidBy === "You")
    .reduce((sum, e) => sum + (e.totalAmount - e.yourShare), 0);

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    const expense: Expense = {
      id: expenses.length + 1,
      matchName: newExpense.matchName,
      description: newExpense.description,
      totalAmount: parseFloat(newExpense.totalAmount),
      paidBy: "You",
      splitAmong: parseInt(newExpense.splitAmong),
      yourShare: parseFloat(newExpense.totalAmount) / parseInt(newExpense.splitAmong),
      settled: false,
      date: new Date().toISOString().split('T')[0]
    };
    setExpenses([expense, ...expenses]);
    setShowAddExpense(false);
    setNewExpense({ matchName: "", description: "", totalAmount: "", splitAmong: "" });
  };

  const handleSettle = (id: number) => {
    setExpenses(expenses.map(e => e.id === id ? { ...e, settled: true } : e));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/dashboard" className="text-gray-700 hover:text-blue-600 transition-colors">
              ← Back to Dashboard
            </Link>
            <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
              ⚽ SportMatch
            </Link>
            <div className="w-32"></div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">💰</div>
          <h1 className="text-4xl font-bold mb-2">Expense Sharing</h1>
          <p className="text-xl text-gray-600">Split costs easily with your teammates</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Summary Cards */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-2xl p-6 text-white">
                <div className="text-sm opacity-90 mb-2">You Owe</div>
                <div className="text-4xl font-bold mb-1">₹{totalOwed.toFixed(2)}</div>
                <div className="text-sm opacity-90">To teammates</div>
              </div>
              <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white">
                <div className="text-sm opacity-90 mb-2">You're Owed</div>
                <div className="text-4xl font-bold mb-1">₹{totalOwedToYou.toFixed(2)}</div>
                <div className="text-sm opacity-90">From teammates</div>
              </div>
            </div>

            {/* Add Expense Button */}
            <button
              onClick={() => setShowAddExpense(!showAddExpense)}
              className="w-full py-4 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
            >
              + Add New Expense
            </button>

            {/* Add Expense Form */}
            {showAddExpense && (
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h2 className="text-2xl font-bold mb-6">Add Expense</h2>
                <form onSubmit={handleAddExpense} className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Match Name
                    </label>
                    <input
                      type="text"
                      value={newExpense.matchName}
                      onChange={(e) => setNewExpense({ ...newExpense, matchName: e.target.value })}
                      placeholder="e.g., Cricket - Sector 18"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Description
                    </label>
                    <input
                      type="text"
                      value={newExpense.description}
                      onChange={(e) => setNewExpense({ ...newExpense, description: e.target.value })}
                      placeholder="e.g., Turf booking + Water"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                      required
                    />
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Total Amount (₹)
                      </label>
                      <input
                        type="number"
                        value={newExpense.totalAmount}
                        onChange={(e) => setNewExpense({ ...newExpense, totalAmount: e.target.value })}
                        placeholder="500"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        required
                        min="0"
                        step="0.01"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Split Among (People)
                      </label>
                      <input
                        type="number"
                        value={newExpense.splitAmong}
                        onChange={(e) => setNewExpense({ ...newExpense, splitAmong: e.target.value })}
                        placeholder="10"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        required
                        min="1"
                      />
                    </div>
                  </div>
                  {newExpense.totalAmount && newExpense.splitAmong && (
                    <div className="bg-blue-50 rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">Each person pays:</div>
                      <div className="text-2xl font-bold text-blue-600">
                        ₹{(parseFloat(newExpense.totalAmount) / parseInt(newExpense.splitAmong)).toFixed(2)}
                      </div>
                    </div>
                  )}
                  <div className="flex space-x-3">
                    <button
                      type="submit"
                      className="flex-1 py-3 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
                    >
                      Add Expense
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowAddExpense(false)}
                      className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Expenses List */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold mb-6">All Expenses</h2>
              <div className="space-y-4">
                {expenses.map((expense) => (
                  <div
                    key={expense.id}
                    className={`border rounded-lg p-6 transition-all ${
                      expense.settled
                        ? "border-gray-200 bg-gray-50"
                        : "border-blue-200 bg-blue-50 hover:shadow-md"
                    }`}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-bold text-lg">{expense.matchName}</h3>
                        <p className="text-gray-600 text-sm">{expense.description}</p>
                      </div>
                      {expense.settled ? (
                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                          ✓ Settled
                        </span>
                      ) : (
                        <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-semibold">
                          Pending
                        </span>
                      )}
                    </div>

                    <div className="grid md:grid-cols-3 gap-4 mb-4">
                      <div>
                        <div className="text-sm text-gray-500">Total Amount</div>
                        <div className="font-semibold text-lg">₹{expense.totalAmount}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-500">Paid By</div>
                        <div className="font-semibold">{expense.paidBy}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-500">Your Share</div>
                        <div className="font-semibold text-lg text-blue-600">₹{expense.yourShare.toFixed(2)}</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                      <div className="text-sm text-gray-500">
                        Split among {expense.splitAmong} people • {expense.date}
                      </div>
                      {!expense.settled && expense.paidBy !== "You" && (
                        <button
                          onClick={() => handleSettle(expense.id)}
                          className="px-4 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors"
                        >
                          Mark as Settled
                        </button>
                      )}
                      {!expense.settled && expense.paidBy === "You" && (
                        <button className="px-4 py-2 bg-blue-100 text-blue-600 rounded-lg font-semibold hover:bg-blue-200 transition-colors">
                          Send Reminder
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="font-bold text-lg mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full py-3 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all">
                  Settle All Dues
                </button>
                <button className="w-full py-3 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-colors">
                  Export History
                </button>
                <button className="w-full py-3 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-colors">
                  View Analytics
                </button>
              </div>
            </div>

            {/* How It Works */}
            <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-6">
              <h3 className="font-bold text-lg mb-4">How It Works</h3>
              <div className="space-y-4 text-sm">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    1
                  </div>
                  <div>
                    <div className="font-semibold mb-1">Add Expense</div>
                    <div className="text-gray-600">Enter the total amount and number of people</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    2
                  </div>
                  <div>
                    <div className="font-semibold mb-1">Auto Split</div>
                    <div className="text-gray-600">Amount is automatically divided equally</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    3
                  </div>
                  <div>
                    <div className="font-semibold mb-1">Track & Settle</div>
                    <div className="text-gray-600">See who owes what and mark as settled</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="font-bold text-lg mb-4">Your Stats</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Expenses</span>
                  <span className="font-semibold">{expenses.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Settled</span>
                  <span className="font-semibold text-green-600">
                    {expenses.filter(e => e.settled).length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Pending</span>
                  <span className="font-semibold text-orange-600">
                    {expenses.filter(e => !e.settled).length}
                  </span>
                </div>
                <div className="flex justify-between pt-3 border-t border-gray-200">
                  <span className="text-gray-600">Total Spent</span>
                  <span className="font-semibold text-lg">
                    ₹{expenses.reduce((sum, e) => sum + e.yourShare, 0).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6">
              <h3 className="font-bold text-lg mb-3">Payment Methods</h3>
              <p className="text-sm text-gray-600 mb-4">
                Settle expenses using your preferred payment method
              </p>
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <span className="text-green-500">✓</span>
                  <span>UPI / PhonePe / GPay</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-green-500">✓</span>
                  <span>Bank Transfer</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-green-500">✓</span>
                  <span>Cash</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

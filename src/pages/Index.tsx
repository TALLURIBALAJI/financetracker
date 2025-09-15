import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  Target, 
  PlusCircle,
  Wallet,
  CreditCard,
  PiggyBank,
  ArrowUpCircle,
  ArrowDownCircle,
  Calendar,
  BarChart3
} from "lucide-react";
import { ExpenseForm } from "@/components/finance/ExpenseForm";
import { ExpenseList } from "@/components/finance/ExpenseList";
import { FinanceChart } from "@/components/finance/FinanceChart";

const Index = () => {
  // Mock data for demonstration
  const financialData = {
    totalBalance: 12840.50,
    monthlyIncome: 5200.00,
    monthlyExpenses: 3850.75,
    savings: 8990.25,
    savingsGoal: 15000,
    expenseCategories: [
      { category: "Food & Dining", amount: 1250, budget: 1500, color: "bg-gradient-expense" },
      { category: "Transportation", amount: 680, budget: 800, color: "bg-gradient-primary" },
      { category: "Entertainment", amount: 420, budget: 600, color: "bg-gradient-savings" },
      { category: "Shopping", amount: 890, budget: 1000, color: "bg-gradient-income" },
    ],
    recentTransactions: [
      { id: 1, description: "Grocery Store", amount: -85.50, category: "Food & Dining", date: "2024-01-15" },
      { id: 2, description: "Salary Deposit", amount: 2600.00, category: "Income", date: "2024-01-15" },
      { id: 3, description: "Coffee Shop", amount: -12.75, category: "Food & Dining", date: "2024-01-14" },
      { id: 4, description: "Gas Station", amount: -45.20, category: "Transportation", date: "2024-01-14" },
      { id: 5, description: "Online Purchase", amount: -129.99, category: "Shopping", date: "2024-01-13" },
    ]
  };

  const savingsProgress = (financialData.savings / financialData.savingsGoal) * 100;
  const monthlyNetIncome = financialData.monthlyIncome - financialData.monthlyExpenses;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-hero rounded-lg flex items-center justify-center">
                <Wallet className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-hero bg-clip-text text-transparent">
                  FinanceTracker
                </h1>
                <p className="text-sm text-muted-foreground">Your Personal Finance Dashboard</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">
                <Calendar className="h-4 w-4 mr-2" />
                This Month
              </Button>
              <Button size="sm" className="bg-gradient-primary border-0 hover:opacity-90">
                <PlusCircle className="h-4 w-4 mr-2" />
                Add Transaction
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Financial Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="shadow-card hover:shadow-elevated transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Balance</CardTitle>
              <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center">
                <DollarSign className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${financialData.totalBalance.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-income flex items-center">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +2.5% from last month
                </span>
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-card hover:shadow-elevated transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Monthly Income</CardTitle>
              <div className="w-8 h-8 bg-gradient-income rounded-full flex items-center justify-center">
                <ArrowUpCircle className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-income">${financialData.monthlyIncome.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">Last payment: Jan 15</p>
            </CardContent>
          </Card>

          <Card className="shadow-card hover:shadow-elevated transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Monthly Expenses</CardTitle>
              <div className="w-8 h-8 bg-gradient-expense rounded-full flex items-center justify-center">
                <ArrowDownCircle className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-expense">${financialData.monthlyExpenses.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-income">
                  ${monthlyNetIncome.toLocaleString()} saved this month
                </span>
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-card hover:shadow-elevated transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Savings Goal</CardTitle>
              <div className="w-8 h-8 bg-gradient-savings rounded-full flex items-center justify-center">
                <Target className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${financialData.savings.toLocaleString()}</div>
              <div className="mt-2">
                <Progress value={savingsProgress} className="h-2" />
                <p className="text-xs text-muted-foreground mt-1">
                  {Math.round(savingsProgress)}% of ${financialData.savingsGoal.toLocaleString()} goal
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chart Section */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Spending Overview
                </CardTitle>
                <CardDescription>Your spending patterns over the last 6 months</CardDescription>
              </CardHeader>
              <CardContent>
                <FinanceChart />
              </CardContent>
            </Card>

            {/* Expense Categories */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Category Budgets</CardTitle>
                <CardDescription>Track your spending by category this month</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {financialData.expenseCategories.map((category, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{category.category}</span>
                      <div className="text-right">
                        <span className="font-bold">${category.amount}</span>
                        <span className="text-muted-foreground text-sm"> / ${category.budget}</span>
                      </div>
                    </div>
                    <Progress value={(category.amount / category.budget) * 100} className="h-2" />
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>{Math.round((category.amount / category.budget) * 100)}% used</span>
                      <span>${category.budget - category.amount} remaining</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Add Expense */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Quick Add Expense</CardTitle>
                <CardDescription>Record a new transaction</CardDescription>
              </CardHeader>
              <CardContent>
                <ExpenseForm />
              </CardContent>
            </Card>

            {/* Recent Transactions */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
                <CardDescription>Your latest financial activity</CardDescription>
              </CardHeader>
              <CardContent>
                <ExpenseList transactions={financialData.recentTransactions} />
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
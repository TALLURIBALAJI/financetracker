import { Badge } from "@/components/ui/badge";
import { ArrowUpCircle, ArrowDownCircle } from "lucide-react";

interface Transaction {
  id: number;
  description: string;
  amount: number;
  category: string;
  date: string;
}

interface ExpenseListProps {
  transactions: Transaction[];
}

export const ExpenseList = ({ transactions }: ExpenseListProps) => {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      "Food & Dining": "bg-orange-100 text-orange-700",
      "Transportation": "bg-blue-100 text-blue-700", 
      "Entertainment": "bg-purple-100 text-purple-700",
      "Shopping": "bg-pink-100 text-pink-700",
      "Income": "bg-green-100 text-green-700",
      "Utilities": "bg-gray-100 text-gray-700",
      "Healthcare": "bg-red-100 text-red-700",
    };
    return colors[category] || "bg-gray-100 text-gray-700";
  };

  return (
    <div className="space-y-3">
      {transactions.map((transaction) => (
        <div key={transaction.id} className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors">
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              transaction.amount > 0 ? 'bg-income/10' : 'bg-expense/10'
            }`}>
              {transaction.amount > 0 ? (
                <ArrowUpCircle className="h-4 w-4 text-income" />
              ) : (
                <ArrowDownCircle className="h-4 w-4 text-expense" />
              )}
            </div>
            <div>
              <p className="font-medium text-sm">{transaction.description}</p>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="secondary" className={`text-xs ${getCategoryColor(transaction.category)}`}>
                  {transaction.category}
                </Badge>
                <span className="text-xs text-muted-foreground">
                  {formatDate(transaction.date)}
                </span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <p className={`font-semibold ${
              transaction.amount > 0 ? 'text-income' : 'text-expense'
            }`}>
              {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
            </p>
          </div>
        </div>
      ))}
      
      {transactions.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          <p>No transactions yet</p>
          <p className="text-sm">Add your first transaction to get started</p>
        </div>
      )}
    </div>
  );
};
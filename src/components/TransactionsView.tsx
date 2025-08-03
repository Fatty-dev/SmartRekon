import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Upload, Search, CheckCircle, AlertCircle, Clock, Filter } from "lucide-react";

const TransactionsView = () => {
  const transactions = [
    {
      id: "TXN001",
      date: "2024-01-15",
      amount: "£1,200.00",
      description: "SARAH JOHNSON 15 OAK ST",
      type: "Bank Transfer",
      status: "matched",
      tenancyRef: "TEN001",
      property: "15 Oak Street",
      tenant: "Sarah Johnson"
    },
    {
      id: "TXN002", 
      date: "2024-01-14",
      amount: "£450.00",
      description: "ROOM 3 PAYMENT",
      type: "Bank Transfer",
      status: "unmatched",
      tenancyRef: null,
      property: null,
      tenant: null
    },
    {
      id: "TXN003",
      date: "2024-01-13", 
      amount: "£2,500.00",
      description: "ABC CORP BUSINESS PARK",
      type: "Bank Transfer",
      status: "matched",
      tenancyRef: "TEN003",
      property: "Unit 12, Business Park",
      tenant: "ABC Corp"
    },
    {
      id: "TXN004",
      date: "2024-01-12",
      amount: "£850.00", 
      description: "MIKE WILSON CHURCH LANE",
      type: "Cash Payment",
      status: "pending",
      tenancyRef: "TEN004",
      property: "22 Church Lane",
      tenant: "Mike Wilson"
    },
    {
      id: "TXN005",
      date: "2024-01-11",
      amount: "£420.00",
      description: "EMMA D ROOM5",
      type: "Bank Transfer", 
      status: "unmatched",
      tenancyRef: null,
      property: null,
      tenant: null
    },
    {
      id: "TXN006",
      date: "2024-01-10",
      amount: "£1,800.00",
      description: "TECH SOLUTIONS PAYMENT",
      type: "Bank Transfer",
      status: "unmatched", 
      tenancyRef: null,
      property: null,
      tenant: null
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'matched':
        return <CheckCircle className="h-4 w-4 text-success" />;
      case 'unmatched':
        return <AlertCircle className="h-4 w-4 text-destructive" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-warning" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'matched':
        return <Badge variant="default" className="bg-success">Matched</Badge>;
      case 'unmatched':
        return <Badge variant="destructive">Unmatched</Badge>;
      case 'pending':
        return <Badge variant="secondary" className="bg-warning text-warning-foreground">Pending</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold mb-2">Transactions</h1>
          <p className="text-muted-foreground">Manage and reconcile payment transactions</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Upload className="h-4 w-4" />
            Import Bank Statement
          </Button>
          <Button className="gap-2">
            <Search className="h-4 w-4" />
            Smart Match All
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-success" />
              <div>
                <p className="text-2xl font-bold text-success">£5,550</p>
                <p className="text-sm text-muted-foreground">Matched Transactions</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-destructive" />
              <div>
                <p className="text-2xl font-bold text-destructive">£2,670</p>
                <p className="text-sm text-muted-foreground">Unmatched Transactions</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-warning" />
              <div>
                <p className="text-2xl font-bold text-warning">£850</p>
                <p className="text-sm text-muted-foreground">Pending Review</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div>
              <p className="text-2xl font-bold">23</p>
              <p className="text-sm text-muted-foreground">Total Transactions</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex gap-4">
        <Input placeholder="Search transactions..." className="max-w-sm" />
        <Button variant="outline" className="gap-2">
          <Filter className="h-4 w-4" />
          Filter
        </Button>
      </div>

      {/* Transactions List */}
      <Card>
        <CardHeader>
          <CardTitle>Transaction History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {transactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50">
                <div className="flex items-center gap-4 flex-1">
                  {getStatusIcon(transaction.status)}
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-1">
                      <p className="font-medium">{transaction.amount}</p>
                      <p className="text-sm text-muted-foreground">{transaction.date}</p>
                      <Badge variant="outline">{transaction.type}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">{transaction.description}</p>
                    {transaction.status === 'matched' && (
                      <div className="text-xs text-muted-foreground">
                        <span className="font-medium">Tenancy:</span> {transaction.tenancyRef} • 
                        <span className="font-medium"> Property:</span> {transaction.property} • 
                        <span className="font-medium"> Tenant:</span> {transaction.tenant}
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {getStatusBadge(transaction.status)}
                  {transaction.status === 'unmatched' && (
                    <Button size="sm" variant="outline">
                      Match
                    </Button>
                  )}
                  {transaction.status === 'pending' && (
                    <Button size="sm" variant="outline">
                      Review
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TransactionsView;
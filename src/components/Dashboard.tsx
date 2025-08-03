import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building, Users, Home, Receipt, AlertTriangle, TrendingUp } from "lucide-react";

const Dashboard = () => {
  const stats = [
    {
      title: "Total Properties",
      value: "47",
      icon: Home,
      change: "+3 this month",
      color: "primary"
    },
    {
      title: "Active Tenancies",
      value: "94",
      icon: Users,
      change: "+8 this month",
      color: "accent"
    },
    {
      title: "Monthly Revenue",
      value: "£84,250",
      icon: TrendingUp,
      change: "+12% vs last month",
      color: "success"
    },
    {
      title: "Pending Transactions",
      value: "23",
      icon: Receipt,
      change: "Needs attention",
      color: "warning"
    }
  ];

  const recentTransactions = [
    { id: "T001", tenant: "John Smith", property: "15 Oak Street", amount: "£1,200", status: "matched", date: "2024-01-15" },
    { id: "T002", tenant: "Sarah Johnson", property: "Room 3, 45 High St", amount: "£450", status: "unmatched", date: "2024-01-14" },
    { id: "T003", tenant: "ABC Corp", property: "Unit 12, Business Park", amount: "£2,500", status: "matched", date: "2024-01-13" },
    { id: "T004", tenant: "Mike Wilson", property: "22 Church Lane", amount: "£850", status: "pending", date: "2024-01-12" },
  ];

  const arrearsProperties = [
    { property: "78 Main Street", tenant: "David Brown", amount: "£1,800", days: 14 },
    { property: "Room 5, 12 Victoria Road", tenant: "Emma Davis", amount: "£420", days: 7 },
    { property: "33 Park Avenue", tenant: "Tech Solutions Ltd", amount: "£3,200", days: 21 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Estate Management Dashboard</h1>
        <p className="text-muted-foreground">Overview of your property portfolio and financial reconciliation</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Transactions */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
            <CardDescription>Latest payment activities requiring attention</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentTransactions.map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium">{transaction.tenant}</p>
                    <p className="text-sm text-muted-foreground">{transaction.property}</p>
                    <p className="text-xs text-muted-foreground">{transaction.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{transaction.amount}</p>
                    <Badge variant={
                      transaction.status === 'matched' ? 'default' : 
                      transaction.status === 'unmatched' ? 'destructive' : 'secondary'
                    }>
                      {transaction.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Properties in Arrears */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-warning" />
              Properties in Arrears
            </CardTitle>
            <CardDescription>Properties with outstanding rental payments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {arrearsProperties.map((property, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg bg-warning/5">
                  <div className="flex-1">
                    <p className="font-medium">{property.property}</p>
                    <p className="text-sm text-muted-foreground">{property.tenant}</p>
                    <p className="text-xs text-warning">{property.days} days overdue</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-warning">{property.amount}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
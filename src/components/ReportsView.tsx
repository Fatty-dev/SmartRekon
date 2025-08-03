import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Calendar, Filter, TrendingUp, TrendingDown } from "lucide-react";

const ReportsView = () => {
  const landlordPayments = [
    {
      landlord: "John Properties Ltd",
      property: "15 Oak Street",
      grossRent: "£1,200.00",
      commission: "£120.00",
      maintenance: "£0.00",
      netPayable: "£1,080.00",
      status: "paid"
    },
    {
      landlord: "Property Investments Corp", 
      property: "45 High Street (HMO)",
      grossRent: "£2,250.00",
      commission: "£270.00",
      maintenance: "£150.00",
      netPayable: "£1,830.00",
      status: "pending"
    },
    {
      landlord: "Mike Wilson",
      property: "22 Church Lane", 
      grossRent: "£850.00",
      commission: "£68.00",
      maintenance: "£75.00",
      netPayable: "£707.00",
      status: "paid"
    },
    {
      landlord: "ABC Properties",
      property: "78 Main Street",
      grossRent: "£1,800.00", 
      commission: "£270.00",
      maintenance: "£0.00",
      netPayable: "£1,530.00",
      status: "overdue"
    }
  ];

  const arrearsSummary = [
    {
      property: "78 Main Street",
      tenant: "David Brown", 
      tenancyRef: "TEN008",
      expectedRent: "£1,800.00",
      lastPayment: "2023-12-28",
      daysOverdue: 18,
      amountDue: "£1,800.00"
    },
    {
      property: "Room 3, 45 High Street",
      tenant: "Charlie Davis",
      tenancyRef: "TEN012",
      expectedRent: "£480.00", 
      lastPayment: "2024-01-08",
      daysOverdue: 7,
      amountDue: "£480.00"
    }
  ];

  const financialSummary = {
    totalCollected: "£8,270.00",
    totalCommissions: "£728.00",
    totalMaintenance: "£225.00", 
    netLandlordPayments: "£7,317.00",
    outstandingArrears: "£2,280.00"
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold mb-2">Reports</h1>
          <p className="text-muted-foreground">Financial reports and landlord reconciliation</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Calendar className="h-4 w-4" />
            Date Range
          </Button>
          <Button variant="outline" className="gap-2">
            <Filter className="h-4 w-4" />
            Filter
          </Button>
          <Button className="gap-2">
            <Download className="h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Financial Summary */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-success" />
              <div>
                <p className="text-2xl font-bold text-success">{financialSummary.totalCollected}</p>
                <p className="text-sm text-muted-foreground">Total Collected</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div>
              <p className="text-2xl font-bold">{financialSummary.totalCommissions}</p>
              <p className="text-sm text-muted-foreground">Total Commissions</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div>
              <p className="text-2xl font-bold">{financialSummary.totalMaintenance}</p>
              <p className="text-sm text-muted-foreground">Maintenance Costs</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div>
              <p className="text-2xl font-bold text-primary">{financialSummary.netLandlordPayments}</p>
              <p className="text-sm text-muted-foreground">Net to Landlords</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <TrendingDown className="h-5 w-5 text-destructive" />
              <div>
                <p className="text-2xl font-bold text-destructive">{financialSummary.outstandingArrears}</p>
                <p className="text-sm text-muted-foreground">Outstanding Arrears</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Landlord Payments Report */}
        <Card>
          <CardHeader>
            <CardTitle>Landlord Payments Due</CardTitle>
            <p className="text-sm text-muted-foreground">January 2024 reconciliation</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {landlordPayments.map((payment, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <p className="font-medium">{payment.landlord}</p>
                      <p className="text-sm text-muted-foreground">{payment.property}</p>
                    </div>
                    <Badge variant={
                      payment.status === 'paid' ? 'default' : 
                      payment.status === 'pending' ? 'secondary' : 'destructive'
                    }>
                      {payment.status}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Gross Rent</p>
                      <p className="font-medium">{payment.grossRent}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Commission</p>
                      <p className="font-medium text-destructive">-{payment.commission}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Maintenance</p>
                      <p className="font-medium text-destructive">-{payment.maintenance}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Net Payable</p>
                      <p className="font-bold text-success">{payment.netPayable}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-4 pt-4 border-t">
              <div className="flex justify-between items-center font-bold">
                <span>Total Net Payable:</span>
                <span className="text-success text-lg">£5,147.00</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Arrears Report */}
        <Card>
          <CardHeader>
            <CardTitle>Properties in Arrears</CardTitle>
            <p className="text-sm text-muted-foreground">Properties with outstanding payments</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {arrearsSummary.map((arrear, index) => (
                <div key={index} className="p-4 border rounded-lg bg-destructive/5">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <p className="font-medium">{arrear.property}</p>
                      <p className="text-sm text-muted-foreground">{arrear.tenant}</p>
                      <p className="text-xs text-muted-foreground">Tenancy: {arrear.tenancyRef}</p>
                    </div>
                    <Badge variant="destructive">
                      {arrear.daysOverdue} days
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Expected Rent</p>
                      <p className="font-medium">{arrear.expectedRent}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Amount Due</p>
                      <p className="font-bold text-destructive">{arrear.amountDue}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Last Payment</p>
                      <p className="font-medium">{arrear.lastPayment}</p>
                    </div>
                    <div>
                      <Button size="sm" variant="outline" className="w-full">
                        Contact Tenant
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-4 pt-4 border-t">
              <div className="flex justify-between items-center font-bold">
                <span>Total Arrears:</span>
                <span className="text-destructive text-lg">£2,280.00</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ReportsView;
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { FileText, User, Home, Calendar, Plus, DollarSign } from "lucide-react";

const TenanciesView = () => {
  const [tenancies, setTenancies] = useState([
    {
      id: "TEN001",
      tenancyRef: "TEN001",
      tenant: "Sarah Johnson",
      property: "15 Oak Street, Manchester",
      room: null,
      startDate: "2024-01-01",
      endDate: "2025-01-01",
      rentAmount: "£1,200",
      status: "Active",
      paymentFrequency: "Monthly"
    },
    {
      id: "TEN002",
      tenancyRef: "TEN002", 
      tenant: "Tech Solutions Ltd",
      property: "22 Church Lane, Manchester",
      room: null,
      startDate: "2024-02-01",
      endDate: "2025-02-01",
      rentAmount: "£850",
      status: "Active",
      paymentFrequency: "Monthly"
    },
    {
      id: "TEN003",
      tenancyRef: "TEN003",
      tenant: "David Brown",
      property: "78 Main Street, Manchester",
      room: null,
      startDate: "2023-12-01",
      endDate: "2024-12-01",
      rentAmount: "£1,800",
      status: "Arrears",
      paymentFrequency: "Monthly"
    },
    {
      id: "TEN004",
      tenancyRef: "TEN004",
      tenant: "Alice Cooper",
      property: "45 High Street, Manchester",
      room: "Room 1",
      startDate: "2024-01-15",
      endDate: "2025-01-15",
      rentAmount: "£450",
      status: "Active",
      paymentFrequency: "Monthly"
    }
  ]);

  const [newTenancy, setNewTenancy] = useState({
    tenancyRef: "",
    tenant: "",
    property: "",
    room: "",
    startDate: "",
    endDate: "",
    rentAmount: "",
    paymentFrequency: "Monthly"
  });

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const handleAddTenancy = () => {
    const tenancy = {
      id: `TEN${String(tenancies.length + 1).padStart(3, '0')}`,
      tenancyRef: newTenancy.tenancyRef || `TEN${String(tenancies.length + 1).padStart(3, '0')}`,
      tenant: newTenancy.tenant,
      property: newTenancy.property,
      room: newTenancy.room || null,
      startDate: newTenancy.startDate,
      endDate: newTenancy.endDate,
      rentAmount: `£${newTenancy.rentAmount}`,
      status: "Active",
      paymentFrequency: newTenancy.paymentFrequency
    };

    setTenancies([...tenancies, tenancy]);
    setNewTenancy({
      tenancyRef: "",
      tenant: "",
      property: "",
      room: "",
      startDate: "",
      endDate: "",
      rentAmount: "",
      paymentFrequency: "Monthly"
    });
    setIsAddDialogOpen(false);
  };

  return (
    <div className="space-y-6 p-4 lg:p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold mb-2">Tenancies</h1>
          <p className="text-muted-foreground">Manage tenancy agreements and rental terms</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2 w-full sm:w-auto">
              <Plus className="h-4 w-4" />
              Create Tenancy
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md mx-4 sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Create New Tenancy</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 max-h-[70vh] overflow-y-auto">
              <div>
                <Label>Tenancy Reference</Label>
                <Input 
                  value={newTenancy.tenancyRef}
                  onChange={(e) => setNewTenancy({...newTenancy, tenancyRef: e.target.value})}
                  placeholder="Auto-generated if empty"
                />
              </div>

              <div>
                <Label>Tenant</Label>
                <Select value={newTenancy.tenant} onValueChange={(value) => setNewTenancy({...newTenancy, tenant: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select tenant" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Sarah Johnson">Sarah Johnson</SelectItem>
                    <SelectItem value="Tech Solutions Ltd">Tech Solutions Ltd</SelectItem>
                    <SelectItem value="David Brown">David Brown</SelectItem>
                    <SelectItem value="Alice Cooper">Alice Cooper</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Property</Label>
                <Select value={newTenancy.property} onValueChange={(value) => setNewTenancy({...newTenancy, property: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select property" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="15 Oak Street, Manchester">15 Oak Street, Manchester</SelectItem>
                    <SelectItem value="22 Church Lane, Manchester">22 Church Lane, Manchester</SelectItem>
                    <SelectItem value="78 Main Street, Manchester">78 Main Street, Manchester</SelectItem>
                    <SelectItem value="45 High Street, Manchester">45 High Street, Manchester (HMO)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Room (For HMO properties)</Label>
                <Input 
                  value={newTenancy.room}
                  onChange={(e) => setNewTenancy({...newTenancy, room: e.target.value})}
                  placeholder="Leave empty for single let"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label>Start Date</Label>
                  <Input 
                    type="date"
                    value={newTenancy.startDate}
                    onChange={(e) => setNewTenancy({...newTenancy, startDate: e.target.value})}
                  />
                </div>
                <div>
                  <Label>End Date</Label>
                  <Input 
                    type="date"
                    value={newTenancy.endDate}
                    onChange={(e) => setNewTenancy({...newTenancy, endDate: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <Label>Rent Amount (£)</Label>
                <Input 
                  type="number"
                  value={newTenancy.rentAmount}
                  onChange={(e) => setNewTenancy({...newTenancy, rentAmount: e.target.value})}
                  placeholder="1200"
                />
              </div>

              <div>
                <Label>Payment Frequency</Label>
                <Select value={newTenancy.paymentFrequency} onValueChange={(value) => setNewTenancy({...newTenancy, paymentFrequency: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Weekly">Weekly</SelectItem>
                    <SelectItem value="Monthly">Monthly</SelectItem>
                    <SelectItem value="Quarterly">Quarterly</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 pt-4">
              <Button onClick={handleAddTenancy} className="flex-1">Create Tenancy</Button>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)} className="flex-1">Cancel</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <Input placeholder="Search tenancies..." className="flex-1" />
        <Button variant="outline" className="w-full sm:w-auto">Filter</Button>
      </div>

      <div className="grid gap-4">
        {tenancies.map((tenancy) => (
          <Card key={tenancy.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex flex-col lg:flex-row justify-between items-start gap-4">
                <div className="flex-1 min-w-0">
                  <CardTitle className="flex items-center gap-2 text-lg break-words">
                    <FileText className="h-5 w-5 flex-shrink-0" />
                    {tenancy.tenancyRef}
                  </CardTitle>
                  <div className="flex flex-wrap items-center gap-2 mt-2 text-sm text-muted-foreground">
                    <Badge variant={tenancy.status === 'Arrears' ? 'destructive' : 'default'}>
                      {tenancy.status}
                    </Badge>
                    <Badge variant="secondary">{tenancy.paymentFrequency}</Badge>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="shrink-0">
                  Edit
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                    <User className="h-4 w-4" />
                    Tenant
                  </div>
                  <p className="font-medium break-words">{tenancy.tenant}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                    <Home className="h-4 w-4" />
                    Property
                  </div>
                  <p className="font-medium break-words">
                    {tenancy.property}
                    {tenancy.room && <span className="block text-sm text-muted-foreground">{tenancy.room}</span>}
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                    <DollarSign className="h-4 w-4" />
                    Rent Amount
                  </div>
                  <p className="font-medium">{tenancy.rentAmount}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                    <Calendar className="h-4 w-4" />
                    Duration
                  </div>
                  <p className="font-medium text-sm">
                    {tenancy.startDate} to<br/>
                    {tenancy.endDate}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default TenanciesView;
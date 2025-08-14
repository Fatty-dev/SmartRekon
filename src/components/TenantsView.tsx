import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { User, Building, Mail, Phone, MapPin, Plus, Home } from "lucide-react";

const TenantsView = () => {
  const [tenants, setTenants] = useState([
    {
      id: "T001",
      type: "Individual",
      name: "Sarah Johnson",
      title: "Ms",
      email: "sarah.johnson@email.com",
      phone: "07123 456789",
      property: "15 Oak Street, Manchester",
      tenancyRef: "TEN001",
      status: "Active",
      rentAmount: "£1,200"
    },
    {
      id: "T002",
      type: "Company", 
      name: "Tech Solutions Ltd",
      email: "rent@techsolutions.co.uk",
      phone: "0161 234 5678",
      property: "22 Church Lane, Manchester",
      tenancyRef: "TEN002",
      status: "Active",
      rentAmount: "£850"
    },
    {
      id: "T003",
      type: "Individual",
      name: "David Brown",
      title: "Mr",
      email: "david.brown@email.com",
      phone: "07234 567890",
      property: "78 Main Street, Manchester",
      tenancyRef: "TEN003",
      status: "Arrears",
      rentAmount: "£1,800"
    },
    {
      id: "T004",
      type: "Individual",
      name: "Alice Cooper",
      title: "Ms",
      email: "alice.cooper@email.com",
      phone: "07345 678901",
      property: "45 High Street, Room 1",
      tenancyRef: "TEN004",
      status: "Active",
      rentAmount: "£450"
    }
  ]);

  const [newTenant, setNewTenant] = useState({
    type: "Individual",
    title: "Mr",
    firstName: "",
    lastName: "",
    companyName: "",
    email: "",
    phone: ""
  });

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const handleAddTenant = () => {
    const tenant = {
      id: `T${String(tenants.length + 1).padStart(3, '0')}`,
      type: newTenant.type,
      name: newTenant.type === "Individual" 
        ? `${newTenant.firstName} ${newTenant.lastName}`
        : newTenant.companyName,
      title: newTenant.title,
      email: newTenant.email,
      phone: newTenant.phone,
      property: "Unassigned",
      tenancyRef: "Pending",
      status: "Pending",
      rentAmount: "£0"
    };

    setTenants([...tenants, tenant]);
    setNewTenant({
      type: "Individual",
      title: "Mr",
      firstName: "",
      lastName: "",
      companyName: "",
      email: "",
      phone: ""
    });
    setIsAddDialogOpen(false);
  };

  return (
    <div className="space-y-6 p-4 lg:p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold mb-2">Tenants</h1>
          <p className="text-muted-foreground">Manage tenant profiles and contact information</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2 w-full sm:w-auto">
              <Plus className="h-4 w-4" />
              Add Tenant
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md mx-4 sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Add New Tenant</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Tenant Type</Label>
                <Select value={newTenant.type} onValueChange={(value) => setNewTenant({...newTenant, type: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Individual">Individual</SelectItem>
                    <SelectItem value="Company">Company</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {newTenant.type === "Individual" ? (
                <>
                  <div>
                    <Label>Title</Label>
                    <Select value={newTenant.title} onValueChange={(value) => setNewTenant({...newTenant, title: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Mr">Mr</SelectItem>
                        <SelectItem value="Ms">Ms</SelectItem>
                        <SelectItem value="Mrs">Mrs</SelectItem>
                        <SelectItem value="Dr">Dr</SelectItem>
                        <SelectItem value="Prof">Prof</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label>First Name</Label>
                      <Input 
                        value={newTenant.firstName}
                        onChange={(e) => setNewTenant({...newTenant, firstName: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label>Last Name</Label>
                      <Input 
                        value={newTenant.lastName}
                        onChange={(e) => setNewTenant({...newTenant, lastName: e.target.value})}
                      />
                    </div>
                  </div>
                </>
              ) : (
                <div>
                  <Label>Company Name</Label>
                  <Input 
                    value={newTenant.companyName}
                    onChange={(e) => setNewTenant({...newTenant, companyName: e.target.value})}
                  />
                </div>
              )}

              <div>
                <Label>Email</Label>
                <Input 
                  type="email"
                  value={newTenant.email}
                  onChange={(e) => setNewTenant({...newTenant, email: e.target.value})}
                />
              </div>

              <div>
                <Label>Phone</Label>
                <Input 
                  value={newTenant.phone}
                  onChange={(e) => setNewTenant({...newTenant, phone: e.target.value})}
                />
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 pt-4">
              <Button onClick={handleAddTenant} className="flex-1">Add Tenant</Button>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)} className="flex-1">Cancel</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <Input placeholder="Search tenants..." className="flex-1" />
        <Button variant="outline" className="w-full sm:w-auto">Filter</Button>
      </div>

      <div className="grid gap-4">
        {tenants.map((tenant) => (
          <Card key={tenant.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex flex-col lg:flex-row justify-between items-start gap-4">
                <div className="flex-1 min-w-0">
                  <CardTitle className="flex items-center gap-2 text-lg break-words">
                    {tenant.type === "Individual" ? <User className="h-5 w-5 flex-shrink-0" /> : <Building className="h-5 w-5 flex-shrink-0" />}
                    {tenant.type === "Individual" && tenant.title} {tenant.name}
                  </CardTitle>
                  <div className="flex flex-wrap items-center gap-2 mt-2 text-sm text-muted-foreground">
                    <Badge variant="secondary">{tenant.type}</Badge>
                    <Badge variant={tenant.status === 'Arrears' ? 'destructive' : tenant.status === 'Active' ? 'default' : 'secondary'}>
                      {tenant.status}
                    </Badge>
                    <span>ID: {tenant.id}</span>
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
                    <Mail className="h-4 w-4" />
                    Email
                  </div>
                  <p className="font-medium break-words">{tenant.email}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                    <Phone className="h-4 w-4" />
                    Phone
                  </div>
                  <p className="font-medium">{tenant.phone}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                    <Home className="h-4 w-4" />
                    Tenancy Ref
                  </div>
                  <p className="font-medium">{tenant.tenancyRef}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                    <span>£</span>
                    Monthly Rent
                  </div>
                  <p className="font-medium">{tenant.rentAmount}</p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                  <MapPin className="h-4 w-4" />
                  Property
                </div>
                <p className="font-medium break-words">{tenant.property}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default TenantsView;
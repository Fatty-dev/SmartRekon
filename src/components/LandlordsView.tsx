import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { User, Building, Mail, Phone, MapPin, Plus, Percent, Calendar } from "lucide-react";

const LandlordsView = () => {
  const [landlords, setLandlords] = useState([
    {
      id: "L001",
      type: "Individual",
      name: "John Properties Ltd",
      email: "john@properties.com",
      phone: "0161 234 5678",
      address: "15 Business Park, Manchester M1 1AA",
      commission: "10%",
      properties: 3,
      totalRent: "£4,250"
    },
    {
      id: "L002", 
      type: "Company",
      name: "Property Investments Corp",
      email: "info@propinvest.co.uk",
      phone: "0161 345 6789",
      address: "Tower Block, Manchester M2 2BB",
      commission: "12%",
      properties: 5,
      totalRent: "£8,500"
    },
    {
      id: "L003",
      type: "Individual",
      name: "Mike Wilson",
      email: "mike.wilson@email.com",
      phone: "0161 456 7890",
      address: "22 Residential Ave, Manchester M3 3CC",
      commission: "8%",
      properties: 2,
      totalRent: "£2,650"
    }
  ]);

  const [newLandlord, setNewLandlord] = useState({
    type: "Individual",
    firstName: "",
    lastName: "",
    companyName: "",
    email: "",
    phone: "",
    address: "",
    commission: "",
    financialYearStart: "",
    financialYearEnd: ""
  });

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const handleAddLandlord = () => {
    const landlord = {
      id: `L${String(landlords.length + 1).padStart(3, '0')}`,
      type: newLandlord.type,
      name: newLandlord.type === "Individual" 
        ? `${newLandlord.firstName} ${newLandlord.lastName}`
        : newLandlord.companyName,
      email: newLandlord.email,
      phone: newLandlord.phone,
      address: newLandlord.address,
      commission: newLandlord.commission + "%",
      properties: 0,
      totalRent: "£0"
    };

    setLandlords([...landlords, landlord]);
    setNewLandlord({
      type: "Individual",
      firstName: "",
      lastName: "",
      companyName: "",
      email: "",
      phone: "",
      address: "",
      commission: "",
      financialYearStart: "",
      financialYearEnd: ""
    });
    setIsAddDialogOpen(false);
  };

  return (
    <div className="space-y-6 p-4 lg:p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold mb-2">Landlords</h1>
          <p className="text-muted-foreground">Manage landlord profiles and commission rates</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2 w-full sm:w-auto">
              <Plus className="h-4 w-4" />
              Add Landlord
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md mx-4 sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Add New Landlord</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 max-h-[70vh] overflow-y-auto">
              <div>
                <Label>Landlord Type</Label>
                <Select value={newLandlord.type} onValueChange={(value) => setNewLandlord({...newLandlord, type: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Individual">Individual</SelectItem>
                    <SelectItem value="Company">Company</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {newLandlord.type === "Individual" ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label>First Name</Label>
                    <Input 
                      value={newLandlord.firstName}
                      onChange={(e) => setNewLandlord({...newLandlord, firstName: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label>Last Name</Label>
                    <Input 
                      value={newLandlord.lastName}
                      onChange={(e) => setNewLandlord({...newLandlord, lastName: e.target.value})}
                    />
                  </div>
                </div>
              ) : (
                <div>
                  <Label>Company Name</Label>
                  <Input 
                    value={newLandlord.companyName}
                    onChange={(e) => setNewLandlord({...newLandlord, companyName: e.target.value})}
                  />
                </div>
              )}

              <div>
                <Label>Email</Label>
                <Input 
                  type="email"
                  value={newLandlord.email}
                  onChange={(e) => setNewLandlord({...newLandlord, email: e.target.value})}
                />
              </div>

              <div>
                <Label>Phone</Label>
                <Input 
                  value={newLandlord.phone}
                  onChange={(e) => setNewLandlord({...newLandlord, phone: e.target.value})}
                />
              </div>

              <div>
                <Label>Address</Label>
                <Input 
                  value={newLandlord.address}
                  onChange={(e) => setNewLandlord({...newLandlord, address: e.target.value})}
                />
              </div>

              <div>
                <Label>Commission (%)</Label>
                <Input 
                  type="number"
                  value={newLandlord.commission}
                  onChange={(e) => setNewLandlord({...newLandlord, commission: e.target.value})}
                />
              </div>

              {newLandlord.type === "Company" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label>Financial Year Start</Label>
                    <Input 
                      type="date"
                      value={newLandlord.financialYearStart}
                      onChange={(e) => setNewLandlord({...newLandlord, financialYearStart: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label>Financial Year End</Label>
                    <Input 
                      type="date"
                      value={newLandlord.financialYearEnd}
                      onChange={(e) => setNewLandlord({...newLandlord, financialYearEnd: e.target.value})}
                    />
                  </div>
                </div>
              )}
            </div>
            <div className="flex flex-col sm:flex-row gap-2 pt-4">
              <Button onClick={handleAddLandlord} className="flex-1">Add Landlord</Button>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)} className="flex-1">Cancel</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <Input placeholder="Search landlords..." className="flex-1" />
        <Button variant="outline" className="w-full sm:w-auto">Filter</Button>
      </div>

      <div className="grid gap-4">
        {landlords.map((landlord) => (
          <Card key={landlord.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex flex-col lg:flex-row justify-between items-start gap-4">
                <div className="flex-1 min-w-0">
                  <CardTitle className="flex items-center gap-2 text-lg break-words">
                    {landlord.type === "Individual" ? <User className="h-5 w-5 flex-shrink-0" /> : <Building className="h-5 w-5 flex-shrink-0" />}
                    {landlord.name}
                  </CardTitle>
                  <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
                    <Badge variant="secondary">{landlord.type}</Badge>
                    <span>ID: {landlord.id}</span>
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
                  <p className="font-medium break-words">{landlord.email}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                    <Phone className="h-4 w-4" />
                    Phone
                  </div>
                  <p className="font-medium">{landlord.phone}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                    <Percent className="h-4 w-4" />
                    Commission
                  </div>
                  <p className="font-medium">{landlord.commission}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                    <Building className="h-4 w-4" />
                    Properties
                  </div>
                  <p className="font-medium">{landlord.properties}</p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                  <MapPin className="h-4 w-4" />
                  Address
                </div>
                <p className="font-medium break-words">{landlord.address}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default LandlordsView;
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Home, MapPin, Users, DollarSign, Settings, Plus } from "lucide-react";

const PropertiesView = () => {
  const properties = [
    {
      id: "P001",
      address: "15 Oak Street, Manchester, M1 2AB",
      type: "Single Let",
      landlord: "John Properties Ltd",
      tenant: "Sarah Johnson",
      rent: "£1,200",
      commission: "10%",
      status: "Occupied",
      lastPayment: "2024-01-15"
    },
    {
      id: "P002", 
      address: "45 High Street, Manchester, M1 3CD",
      type: "HMO - 5 Rooms",
      landlord: "Property Investments Corp",
      tenant: "Multiple",
      rent: "£2,250",
      commission: "12%",
      status: "Fully Occupied",
      lastPayment: "2024-01-14"
    },
    {
      id: "P003",
      address: "22 Church Lane, Manchester, M2 4EF", 
      type: "Single Let",
      landlord: "Mike Wilson",
      tenant: "Tech Solutions Ltd",
      rent: "£850",
      commission: "8%",
      status: "Occupied",
      lastPayment: "2024-01-10"
    },
    {
      id: "P004",
      address: "78 Main Street, Manchester, M3 5GH",
      type: "Single Let", 
      landlord: "ABC Properties",
      tenant: "David Brown",
      rent: "£1,800",
      commission: "15%",
      status: "Arrears",
      lastPayment: "2023-12-28"
    }
  ];

  const hmoRooms = [
    { room: "Room 1", size: "12m²", rent: "£450", tenant: "Alice Cooper", status: "Occupied" },
    { room: "Room 2", size: "10m²", rent: "£420", tenant: "Bob Smith", status: "Occupied" },
    { room: "Room 3", size: "15m²", rent: "£480", tenant: "Charlie Davis", status: "Vacant" },
    { room: "Room 4", size: "11m²", rent: "£430", tenant: "Diana Wilson", status: "Occupied" },
    { room: "Room 5", size: "13m²", rent: "£470", tenant: "Eve Johnson", status: "Occupied" }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold mb-2">Properties</h1>
          <p className="text-muted-foreground">Manage your property portfolio</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Add Property
        </Button>
      </div>

      <div className="flex gap-4 mb-6">
        <Input placeholder="Search properties..." className="max-w-sm" />
        <Button variant="outline">Filter</Button>
      </div>

      <div className="grid gap-4">
        {properties.map((property) => (
          <Card key={property.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Home className="h-5 w-5" />
                    {property.address}
                  </CardTitle>
                  <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {property.type}
                    </span>
                    <span>Landlord: {property.landlord}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Badge variant={property.status === 'Arrears' ? 'destructive' : 'default'}>
                    {property.status}
                  </Badge>
                  <Button variant="outline" size="sm">
                    <Settings className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Current Tenant</p>
                  <p className="font-medium">{property.tenant}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Monthly Rent</p>
                  <p className="font-medium">{property.rent}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Commission</p>
                  <p className="font-medium">{property.commission}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Last Payment</p>
                  <p className="font-medium">{property.lastPayment}</p>
                </div>
              </div>

              {/* Show HMO rooms for property P002 */}
              {property.id === "P002" && (
                <div className="mt-4 pt-4 border-t">
                  <h4 className="font-semibold mb-3">HMO Room Details</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {hmoRooms.map((room, index) => (
                      <div key={index} className="p-3 border rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <h5 className="font-medium">{room.room}</h5>
                          <Badge variant={room.status === 'Vacant' ? 'secondary' : 'default'} className="text-xs">
                            {room.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{room.size} • {room.rent}/month</p>
                        <p className="text-sm">{room.tenant}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default PropertiesView;
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Trash2, Home } from "lucide-react";

interface Room {
  id: string;
  roomName: string;
  roomNumber: string;
  roomSize: string;
  rentPrice: string;
  description: string;
}

const PropertyForm = () => {
  const [formData, setFormData] = useState({
    postCode: "",
    houseName: "",
    houseNumber: "",
    streetAddress: "",
    locality: "",
    isHMO: false,
    landlord: "",
    estateAgent: ""
  });

  const [rooms, setRooms] = useState<Room[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const addRoom = () => {
    const newRoom: Room = {
      id: Date.now().toString(),
      roomName: "",
      roomNumber: "",
      roomSize: "",
      rentPrice: "",
      description: ""
    };
    setRooms([...rooms, newRoom]);
  };

  const updateRoom = (roomId: string, field: keyof Room, value: string) => {
    setRooms(rooms.map(room => 
      room.id === roomId ? { ...room, [field]: value } : room
    ));
  };

  const removeRoom = (roomId: string) => {
    setRooms(rooms.filter(room => room.id !== roomId));
  };

  const handleSubmit = () => {
    console.log("Property data:", formData);
    console.log("Rooms data:", rooms);
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Add Property
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Home className="h-5 w-5" />
            Add New Property
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Basic Property Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Property Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="postCode">Post Code</Label>
                  <Input 
                    id="postCode"
                    value={formData.postCode}
                    onChange={(e) => setFormData({...formData, postCode: e.target.value})}
                    placeholder="M1 1AA"
                  />
                </div>
                <div>
                  <Label htmlFor="houseName">House Name (Optional)</Label>
                  <Input 
                    id="houseName"
                    value={formData.houseName}
                    onChange={(e) => setFormData({...formData, houseName: e.target.value})}
                    placeholder="Rose Cottage"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="houseNumber">House Number</Label>
                  <Input 
                    id="houseNumber"
                    value={formData.houseNumber}
                    onChange={(e) => setFormData({...formData, houseNumber: e.target.value})}
                    placeholder="123"
                  />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="streetAddress">Street Address</Label>
                  <Input 
                    id="streetAddress"
                    value={formData.streetAddress}
                    onChange={(e) => setFormData({...formData, streetAddress: e.target.value})}
                    placeholder="Main Street"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="locality">Locality/Area</Label>
                <Input 
                  id="locality"
                  value={formData.locality}
                  onChange={(e) => setFormData({...formData, locality: e.target.value})}
                  placeholder="City Centre"
                />
              </div>
            </CardContent>
          </Card>

          {/* Property Type and Associations */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Property Management</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2">
                <Switch 
                  id="isHMO"
                  checked={formData.isHMO}
                  onCheckedChange={(checked) => setFormData({...formData, isHMO: checked})}
                />
                <Label htmlFor="isHMO">This is a House in Multiple Occupation (HMO)</Label>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="landlord">Landlord</Label>
                  <Select value={formData.landlord} onValueChange={(value) => setFormData({...formData, landlord: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select landlord" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="john-properties">John Properties Ltd</SelectItem>
                      <SelectItem value="property-investments">Property Investments Corp</SelectItem>
                      <SelectItem value="mike-wilson">Mike Wilson</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="estateAgent">Estate Agent</Label>
                  <Select value={formData.estateAgent} onValueChange={(value) => setFormData({...formData, estateAgent: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select estate agent" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="estateflow">EstateFlow Property Management</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* HMO Room Details */}
          {formData.isHMO && (
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="text-lg">HMO Room Details</CardTitle>
                  <Button onClick={addRoom} variant="outline" size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Room
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {rooms.length === 0 ? (
                  <p className="text-muted-foreground text-center py-4">
                    No rooms added yet. Click "Add Room" to start.
                  </p>
                ) : (
                  rooms.map((room) => (
                    <div key={room.id} className="border rounded-lg p-4 space-y-3">
                      <div className="flex justify-between items-center">
                        <h4 className="font-medium">Room {rooms.indexOf(room) + 1}</h4>
                        <Button 
                          onClick={() => removeRoom(room.id)}
                          variant="outline"
                          size="sm"
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                          <Label>Room Name</Label>
                          <Input 
                            value={room.roomName}
                            onChange={(e) => updateRoom(room.id, 'roomName', e.target.value)}
                            placeholder="Front Bedroom"
                          />
                        </div>
                        <div>
                          <Label>Room Number</Label>
                          <Input 
                            value={room.roomNumber}
                            onChange={(e) => updateRoom(room.id, 'roomNumber', e.target.value)}
                            placeholder="1"
                          />
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                          <Label>Room Size</Label>
                          <Input 
                            value={room.roomSize}
                            onChange={(e) => updateRoom(room.id, 'roomSize', e.target.value)}
                            placeholder="12m²"
                          />
                        </div>
                        <div>
                          <Label>Rent Price (£)</Label>
                          <Input 
                            type="number"
                            value={room.rentPrice}
                            onChange={(e) => updateRoom(room.id, 'rentPrice', e.target.value)}
                            placeholder="450"
                          />
                        </div>
                      </div>
                      
                      <div>
                        <Label>Description</Label>
                        <Input 
                          value={room.description}
                          onChange={(e) => updateRoom(room.id, 'description', e.target.value)}
                          placeholder="Spacious double bedroom with en-suite"
                        />
                      </div>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-2 pt-4">
            <Button onClick={handleSubmit} className="flex-1">
              Add Property
            </Button>
            <Button variant="outline" onClick={() => setIsOpen(false)} className="flex-1">
              Cancel
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PropertyForm;
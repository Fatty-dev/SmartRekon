import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Settings, User, Bell, Shield, Download, Mail, Palette } from "lucide-react";

const SettingsView = () => {
  const [settings, setSettings] = useState({
    // Agency Profile
    agencyName: "EstateFlow Property Management",
    contactName: "John Smith",
    contactEmail: "john@estateflow.com",
    contactPhone: "0161 234 5678",
    address: "123 Business Street, Manchester M1 1AA",
    registrationDate: "2023-01-15",
    
    // Notifications
    emailNotifications: true,
    paymentAlerts: true,
    arrearsAlerts: true,
    maintenanceAlerts: false,
    
    // Financial Settings
    defaultCommissionRate: "10",
    currency: "GBP",
    financialYearStart: "04-01",
    
    // System Preferences
    theme: "light",
    dateFormat: "DD/MM/YYYY",
    timeZone: "Europe/London"
  });

  const handleSave = () => {
    // Save settings logic would go here
    console.log("Settings saved:", settings);
  };

  return (
    <div className="space-y-6 p-4 lg:p-6">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold mb-2">Settings</h1>
        <p className="text-muted-foreground">Manage your application preferences and agency profile</p>
      </div>

      <div className="grid gap-6">
        {/* Agency Profile */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Agency Profile
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="agencyName">Agency Name</Label>
                <Input 
                  id="agencyName"
                  value={settings.agencyName}
                  onChange={(e) => setSettings({...settings, agencyName: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="contactName">Primary Contact Name</Label>
                <Input 
                  id="contactName"
                  value={settings.contactName}
                  onChange={(e) => setSettings({...settings, contactName: e.target.value})}
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="contactEmail">Primary Contact Email</Label>
                <Input 
                  id="contactEmail"
                  type="email"
                  value={settings.contactEmail}
                  onChange={(e) => setSettings({...settings, contactEmail: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="contactPhone">Primary Contact Phone</Label>
                <Input 
                  id="contactPhone"
                  value={settings.contactPhone}
                  onChange={(e) => setSettings({...settings, contactPhone: e.target.value})}
                />
              </div>
            </div>
            
            <div>
              <Label htmlFor="address">Address</Label>
              <Input 
                id="address"
                value={settings.address}
                onChange={(e) => setSettings({...settings, address: e.target.value})}
              />
            </div>
            
            <div>
              <Label htmlFor="registrationDate">Date Registered</Label>
              <Input 
                id="registrationDate"
                type="date"
                value={settings.registrationDate}
                onChange={(e) => setSettings({...settings, registrationDate: e.target.value})}
              />
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Notification Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Email Notifications</Label>
                <p className="text-sm text-muted-foreground">Receive email notifications for important events</p>
              </div>
              <Switch 
                checked={settings.emailNotifications}
                onCheckedChange={(checked) => setSettings({...settings, emailNotifications: checked})}
              />
            </div>
            
            <Separator />
            
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Payment Alerts</Label>
                <p className="text-sm text-muted-foreground">Get notified when payments are received</p>
              </div>
              <Switch 
                checked={settings.paymentAlerts}
                onCheckedChange={(checked) => setSettings({...settings, paymentAlerts: checked})}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Arrears Alerts</Label>
                <p className="text-sm text-muted-foreground">Get notified when tenants are in arrears</p>
              </div>
              <Switch 
                checked={settings.arrearsAlerts}
                onCheckedChange={(checked) => setSettings({...settings, arrearsAlerts: checked})}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Maintenance Alerts</Label>
                <p className="text-sm text-muted-foreground">Get notified about maintenance requests</p>
              </div>
              <Switch 
                checked={settings.maintenanceAlerts}
                onCheckedChange={(checked) => setSettings({...settings, maintenanceAlerts: checked})}
              />
            </div>
          </CardContent>
        </Card>

        {/* Financial Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Financial Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="defaultCommission">Default Commission Rate (%)</Label>
                <Input 
                  id="defaultCommission"
                  type="number"
                  value={settings.defaultCommissionRate}
                  onChange={(e) => setSettings({...settings, defaultCommissionRate: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="currency">Currency</Label>
                <Select value={settings.currency} onValueChange={(value) => setSettings({...settings, currency: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="GBP">GBP (£)</SelectItem>
                    <SelectItem value="USD">USD ($)</SelectItem>
                    <SelectItem value="EUR">EUR (€)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="financialYear">Financial Year Start</Label>
                <Input 
                  id="financialYear"
                  placeholder="MM-DD"
                  value={settings.financialYearStart}
                  onChange={(e) => setSettings({...settings, financialYearStart: e.target.value})}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* System Preferences */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="h-5 w-5" />
              System Preferences
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="theme">Theme</Label>
                <Select value={settings.theme} onValueChange={(value) => setSettings({...settings, theme: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">Light</SelectItem>
                    <SelectItem value="dark">Dark</SelectItem>
                    <SelectItem value="system">System</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="dateFormat">Date Format</Label>
                <Select value={settings.dateFormat} onValueChange={(value) => setSettings({...settings, dateFormat: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                    <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                    <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="timeZone">Time Zone</Label>
                <Select value={settings.timeZone} onValueChange={(value) => setSettings({...settings, timeZone: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Europe/London">Europe/London</SelectItem>
                    <SelectItem value="Europe/Dublin">Europe/Dublin</SelectItem>
                    <SelectItem value="UTC">UTC</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Data Management */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Download className="h-5 w-5" />
              Data Management
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button variant="outline" className="h-auto p-4">
                <div className="text-left">
                  <p className="font-medium">Export Data</p>
                  <p className="text-sm text-muted-foreground">Export all your data to CSV/Excel</p>
                </div>
              </Button>
              <Button variant="outline" className="h-auto p-4">
                <div className="text-left">
                  <p className="font-medium">Backup Settings</p>
                  <p className="text-sm text-muted-foreground">Create a backup of your configuration</p>
                </div>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Save Button */}
        <div className="flex justify-end">
          <Button onClick={handleSave} size="lg">
            Save Settings
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SettingsView;
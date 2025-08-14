import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Upload, Download, FileText, AlertCircle, CheckCircle, Users, Building, Home } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

const BulkUploadView = () => {
  const [uploadStatus, setUploadStatus] = useState({
    tenants: { uploaded: 0, errors: 0, success: false },
    landlords: { uploaded: 0, errors: 0, success: false },
    properties: { uploaded: 0, errors: 0, success: false },
    tenancies: { uploaded: 0, errors: 0, success: false }
  });

  const handleFileUpload = (type: string, file: File | null) => {
    if (!file) return;
    
    // Simulate upload process
    console.log(`Uploading ${type} file:`, file.name);
    
    // Simulate processing with random results
    setTimeout(() => {
      const success = Math.random() > 0.3;
      const uploaded = Math.floor(Math.random() * 50) + 10;
      const errors = success ? Math.floor(Math.random() * 3) : Math.floor(Math.random() * 10) + 5;
      
      setUploadStatus(prev => ({
        ...prev,
        [type]: { uploaded, errors, success }
      }));
    }, 2000);
  };

  const downloadTemplate = (type: string) => {
    // In a real app, this would download the actual template
    console.log(`Downloading ${type} template`);
  };

  const UploadSection = ({ type, icon: Icon, title, description }: { 
    type: string; 
    icon: any; 
    title: string; 
    description: string; 
  }) => (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Icon className="h-5 w-5" />
          {title}
        </CardTitle>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-2">
          <Button variant="outline" onClick={() => downloadTemplate(type)} className="flex-1">
            <Download className="h-4 w-4 mr-2" />
            Download Template
          </Button>
          <div className="flex-1">
            <Input 
              type="file" 
              accept=".csv,.xlsx,.xls"
              onChange={(e) => handleFileUpload(type, e.target.files?.[0] || null)}
              className="file:mr-2 file:px-2 file:py-1 file:rounded file:border-0 file:bg-muted file:text-muted-foreground"
            />
          </div>
        </div>
        
        {uploadStatus[type as keyof typeof uploadStatus].uploaded > 0 && (
          <Alert className={uploadStatus[type as keyof typeof uploadStatus].success ? "border-green-200 bg-green-50" : "border-yellow-200 bg-yellow-50"}>
            {uploadStatus[type as keyof typeof uploadStatus].success ? (
              <CheckCircle className="h-4 w-4 text-green-600" />
            ) : (
              <AlertCircle className="h-4 w-4 text-yellow-600" />
            )}
            <AlertDescription className="text-sm">
              {uploadStatus[type as keyof typeof uploadStatus].success ? "Upload completed successfully!" : "Upload completed with warnings"}
              <br />
              Records processed: {uploadStatus[type as keyof typeof uploadStatus].uploaded}
              {uploadStatus[type as keyof typeof uploadStatus].errors > 0 && (
                <span className="text-yellow-600"> | Errors: {uploadStatus[type as keyof typeof uploadStatus].errors}</span>
              )}
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6 p-4 lg:p-6">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold mb-2">Bulk Upload</h1>
        <p className="text-muted-foreground">Upload multiple records at once using CSV or Excel files</p>
      </div>

      <Tabs defaultValue="upload" className="space-y-6">
        <TabsList className="grid grid-cols-2 w-full max-w-md">
          <TabsTrigger value="upload">Upload Data</TabsTrigger>
          <TabsTrigger value="templates">Templates & Help</TabsTrigger>
        </TabsList>

        <TabsContent value="upload" className="space-y-6">
          <div className="grid gap-6">
            <UploadSection 
              type="tenants"
              icon={Users}
              title="Upload Tenants"
              description="Bulk upload tenant profiles (individuals and companies)"
            />
            
            <UploadSection 
              type="landlords"
              icon={Building}
              title="Upload Landlords"
              description="Bulk upload landlord profiles with commission rates"
            />
            
            <UploadSection 
              type="properties"
              icon={Home}
              title="Upload Properties"
              description="Bulk upload property details including HMO room information"
            />
            
            <UploadSection 
              type="tenancies"
              icon={FileText}
              title="Upload Tenancies"
              description="Bulk upload tenancy agreements and rental terms"
            />
          </div>
        </TabsContent>

        <TabsContent value="templates" className="space-y-6">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Template Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <h4 className="font-semibold">File Format Requirements:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                    <li>Supported formats: CSV, Excel (.xlsx, .xls)</li>
                    <li>Maximum file size: 10MB</li>
                    <li>Maximum records per file: 5,000</li>
                    <li>Use the exact column headers from our templates</li>
                  </ul>
                </div>
                
                <div className="space-y-3">
                  <h4 className="font-semibold">Important Notes:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                    <li>Required fields are marked with asterisks (*) in templates</li>
                    <li>Date format should be DD/MM/YYYY or YYYY-MM-DD</li>
                    <li>Phone numbers should include country code</li>
                    <li>Email addresses must be valid format</li>
                    <li>Duplicates will be skipped automatically</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Template Downloads</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button variant="outline" onClick={() => downloadTemplate('tenants')} className="h-auto p-4">
                    <div className="text-left w-full">
                      <div className="flex items-center gap-2 mb-1">
                        <Users className="h-4 w-4" />
                        <span className="font-medium">Tenants Template</span>
                      </div>
                      <p className="text-sm text-muted-foreground">Individual and company tenant details</p>
                    </div>
                  </Button>
                  
                  <Button variant="outline" onClick={() => downloadTemplate('landlords')} className="h-auto p-4">
                    <div className="text-left w-full">
                      <div className="flex items-center gap-2 mb-1">
                        <Building className="h-4 w-4" />
                        <span className="font-medium">Landlords Template</span>
                      </div>
                      <p className="text-sm text-muted-foreground">Landlord profiles and commission rates</p>
                    </div>
                  </Button>
                  
                  <Button variant="outline" onClick={() => downloadTemplate('properties')} className="h-auto p-4">
                    <div className="text-left w-full">
                      <div className="flex items-center gap-2 mb-1">
                        <Home className="h-4 w-4" />
                        <span className="font-medium">Properties Template</span>
                      </div>
                      <p className="text-sm text-muted-foreground">Property details and HMO rooms</p>
                    </div>
                  </Button>
                  
                  <Button variant="outline" onClick={() => downloadTemplate('tenancies')} className="h-auto p-4">
                    <div className="text-left w-full">
                      <div className="flex items-center gap-2 mb-1">
                        <FileText className="h-4 w-4" />
                        <span className="font-medium">Tenancies Template</span>
                      </div>
                      <p className="text-sm text-muted-foreground">Tenancy agreements and terms</p>
                    </div>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default BulkUploadView;
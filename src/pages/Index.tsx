import { useState } from "react";
import Navigation from "@/components/Navigation";
import Dashboard from "@/components/Dashboard";
import PropertiesView from "@/components/PropertiesView";
import TransactionsView from "@/components/TransactionsView";
import ReportsView from "@/components/ReportsView";
import SmartMatchingView from "@/components/SmartMatchingView";

const Index = () => {
  const [currentPage, setCurrentPage] = useState("dashboard");

  const renderCurrentPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <Dashboard />;
      case "properties":
        return <PropertiesView />;
      case "transactions":
        return <TransactionsView />;
      case "reports":
        return <ReportsView />;
      case "matching":
        return <SmartMatchingView />;
      case "landlords":
        return <div className="p-6"><h1 className="text-3xl font-bold">Landlords</h1><p className="text-muted-foreground">Landlord management coming soon...</p></div>;
      case "tenants":
        return <div className="p-6"><h1 className="text-3xl font-bold">Tenants</h1><p className="text-muted-foreground">Tenant management coming soon...</p></div>;
      case "tenancies":
        return <div className="p-6"><h1 className="text-3xl font-bold">Tenancies</h1><p className="text-muted-foreground">Tenancy management coming soon...</p></div>;
      case "bulk-upload":
        return <div className="p-6"><h1 className="text-3xl font-bold">Bulk Upload</h1><p className="text-muted-foreground">Bulk upload facility coming soon...</p></div>;
      case "settings":
        return <div className="p-6"><h1 className="text-3xl font-bold">Settings</h1><p className="text-muted-foreground">App settings coming soon...</p></div>;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
      <main className="flex-1 p-6">
        {renderCurrentPage()}
      </main>
    </div>
  );
};

export default Index;

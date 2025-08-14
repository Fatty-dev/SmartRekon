import { useState } from "react";
import Navigation from "@/components/Navigation";
import Dashboard from "@/components/Dashboard";
import PropertiesView from "@/components/PropertiesView";
import TransactionsView from "@/components/TransactionsView";
import ReportsView from "@/components/ReportsView";
import SmartMatchingView from "@/components/SmartMatchingView";
import LandlordsView from "@/components/LandlordsView";
import TenantsView from "@/components/TenantsView";
import TenanciesView from "@/components/TenanciesView";
import SettingsView from "@/components/SettingsView";
import BulkUploadView from "@/components/BulkUploadView";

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
        return <LandlordsView />;
      case "tenants":
        return <TenantsView />;
      case "tenancies":
        return <TenanciesView />;
      case "bulk-upload":
        return <BulkUploadView />;
      case "settings":
        return <SettingsView />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
      <main className="flex-1 lg:p-6 pt-16 lg:pt-6">
        {renderCurrentPage()}
      </main>
    </div>
  );
};

export default Index;

import { useState } from "react";
import { BarChart3, Building, Users, FileText, Target, UserCheck, Home, Upload, Settings, Menu } from "lucide-react";

interface NavigationProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

const Navigation = ({ currentPage, onPageChange }: NavigationProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "properties", label: "Properties", icon: Building },
    { id: "landlords", label: "Landlords", icon: UserCheck },
    { id: "tenants", label: "Tenants", icon: Users },
    { id: "tenancies", label: "Tenancies", icon: FileText },
    { id: "transactions", label: "Transactions", icon: Target },
    { id: "matching", label: "Smart Matching", icon: Target },
    { id: "reports", label: "Reports", icon: FileText },
    { id: "bulk-upload", label: "Bulk Upload", icon: Upload },
    { id: "settings", label: "Settings", icon: Settings }
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden" 
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
      
      {/* Mobile menu button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-card border border-border rounded-md"
      >
        <Menu className="h-5 w-5" />
      </button>

      <nav className={`
        fixed lg:static top-0 left-0 h-full w-64 bg-card border-r border-border p-6 z-50
        transform transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-primary">EstateFlow</h2>
          <p className="text-sm text-muted-foreground">Reconciliation System</p>
        </div>
        
        <div className="space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onPageChange(item.id);
                setIsMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                currentPage === item.id
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-accent hover:text-accent-foreground text-muted-foreground"
              }`}
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </button>
          ))}
        </div>
      </nav>
    </>
  );
};

export default Navigation;
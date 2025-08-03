import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Home,
  Building,
  Users,
  UserCheck,
  Receipt,
  FileText,
  Settings,
  BarChart3,
  Upload,
  Search
} from "lucide-react";

interface NavigationProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

const Navigation = ({ currentPage, onPageChange }: NavigationProps) => {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "properties", label: "Properties", icon: Building, badge: "47" },
    { id: "landlords", label: "Landlords", icon: UserCheck, badge: "23" },
    { id: "tenants", label: "Tenants", icon: Users, badge: "94" },
    { id: "tenancies", label: "Tenancies", icon: FileText, badge: "89" },
    { id: "transactions", label: "Transactions", icon: Receipt, badge: "23" },
    { id: "matching", label: "Smart Matching", icon: Search, badge: "12" },
    { id: "reports", label: "Reports", icon: BarChart3 },
    { id: "bulk-upload", label: "Bulk Upload", icon: Upload },
    { id: "settings", label: "Settings", icon: Settings }
  ];

  return (
    <nav className="w-64 bg-card border-r border-border p-4 space-y-2">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-primary">PropertySync</h2>
        <p className="text-sm text-muted-foreground">Estate Reconciliation</p>
      </div>
      
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = currentPage === item.id;
        
        return (
          <Button
            key={item.id}
            variant={isActive ? "default" : "ghost"}
            className="w-full justify-start gap-3"
            onClick={() => onPageChange(item.id)}
          >
            <Icon className="h-4 w-4" />
            <span className="flex-1 text-left">{item.label}</span>
            {item.badge && (
              <Badge variant={isActive ? "secondary" : "outline"} className="ml-auto">
                {item.badge}
              </Badge>
            )}
          </Button>
        );
      })}
    </nav>
  );
};

export default Navigation;
import React from 'react';
import { 
  BarChart3,
  Building2,
  Users,
  DollarSign,
  Calendar,
  AlertCircle,
  FileText,
  Settings
} from 'lucide-react';

interface SidebarProps {
  activeView: string;
  onViewChange: (view: string) => void;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
  { id: 'stalls', label: 'Stalls', icon: Building2 },
  { id: 'vendors', label: 'Vendors', icon: Users },
  { id: 'payments', label: 'Payments', icon: DollarSign },
  { id: 'schedule', label: 'Payment Schedule', icon: Calendar },
  { id: 'overdue', label: 'Overdue Accounts', icon: AlertCircle },
  { id: 'reports', label: 'Reports', icon: FileText },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function Sidebar({ activeView, onViewChange }: SidebarProps) {
  return (
    <div className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-[#28a745] text-white overflow-y-auto">
      <nav className="py-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`w-full flex items-center gap-3 px-6 py-3 text-left transition-colors ${
                isActive 
                  ? 'bg-[#1e7e34] border-l-4 border-white' 
                  : 'hover:bg-[#1e7e34]/50'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
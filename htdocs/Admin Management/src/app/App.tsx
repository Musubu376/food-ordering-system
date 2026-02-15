import React, { useState } from 'react';
import { Header } from './components/admin/Header';
import { Sidebar } from './components/admin/Sidebar';
import { Dashboard } from './components/admin/Dashboard';
import { StallsManagement } from './components/admin/StallsManagement';
import { VendorsManagement } from './components/admin/VendorsManagement';
import { PaymentRecording } from './components/admin/PaymentRecording';
import { PaymentSchedule } from './components/admin/PaymentSchedule';
import { OverdueAccounts } from './components/admin/OverdueAccounts';
import { Reports } from './components/admin/Reports';
import { Settings } from './components/admin/Settings';

function App() {
  const [activeView, setActiveView] = useState('dashboard');

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard onViewChange={setActiveView} />;
      case 'stalls':
        return <StallsManagement />;
      case 'vendors':
        return <VendorsManagement />;
      case 'payments':
        return <PaymentRecording />;
      case 'schedule':
        return <PaymentSchedule />;
      case 'overdue':
        return <OverdueAccounts />;
      case 'reports':
        return <Reports />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard onViewChange={setActiveView} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      <Header />
      <Sidebar activeView={activeView} onViewChange={setActiveView} />
      <main className="ml-64 mt-16 p-6">
        {renderView()}
      </main>
    </div>
  );
}

export default App;
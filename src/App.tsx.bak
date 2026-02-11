import { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Login from './components/Login';
import DashboardLayout from './components/DashboardLayout';
import NotificationSystem from './components/NotificationSystem';
import Home from './pages/Home';
import Clients from './pages/Clients';
import Assets from './pages/Assets';
import Maintenances from './pages/Maintenances';
import Installations from './pages/Installations';
import PurchaseOrders from './pages/PurchaseOrders';
import Tickets from './pages/Tickets';
import UserManagement from './pages/UserManagement';
import ReportsPage from './pages/ReportsPage';

function DashboardContent() {
  const { user, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState('home');

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!user) {
    return <Login />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />;
      case 'clients':
        return <Clients />;
      case 'assets':
        return <Assets />;
      case 'maintenances':
        return <Maintenances />;
      case 'installations':
        return <Installations />;
      case 'purchase-orders':
        return <PurchaseOrders />;
      case 'tickets':
        return <Tickets />;
      case 'users':
        return <UserManagement />;
      case 'reports':
        return <ReportsPage />;
      default:
        return <Home />;
    }
  };

  return (
    <DashboardLayout currentPage={currentPage} onNavigate={setCurrentPage}>
      {renderPage()}
    </DashboardLayout>
  );
}

function App() {
  return (
    <AuthProvider>
      <NotificationSystem />
      <DashboardContent />
    </AuthProvider>
  );
}

export default App;

import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './src/contexts/AuthContext';
import MobileLayout from './src/components/MobileLayout';
import LoginScreen from './src/screens/auth/LoginScreen';
import GeneralHomeScreen from './src/screens/general/GeneralHomeScreen';
import AdminDashboard from './src/screens/admin/AdminDashboard';
import AdminAssetsScreen from './src/screens/admin/AdminAssetsScreen';
import AdminTicketsScreen from './src/screens/admin/AdminTicketsScreen';
import AdminOrdersScreen from './src/screens/admin/AdminOrdersScreen';
import AdminInstallationsScreen from './src/screens/admin/AdminInstallationsScreen';
import AdminMaintenanceScreen from './src/screens/admin/AdminMaintenanceScreen';
import ClientsScreen from './src/screens/general/ClientsScreen';
import CompanyInfoScreen from './src/screens/general/CompanyInfoScreen';
import SuccessCasesScreen from './src/screens/general/SuccessCasesScreen';
import EquipmentListScreen from './src/screens/general/EquipmentListScreen';
import ProfileScreen from './src/screens/ProfileScreen';

function MobileApp() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="min-h-screen bg-slate-50 flex items-center justify-center"><div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div></div>;
  }

  return (
    <Routes>
      <Route path="/login" element={!user ? <LoginScreen /> : <Navigate to="/mobile/home" />} />
      <Route path="/*" element={user ? (
        <MobileLayout>
          <Outlet />
        </MobileLayout>
      ) : (<Navigate to="/mobile/login" />)} />
      <Route path="/mobile/home" element={<GeneralHomeScreen />} />
      <Route path="/mobile/stats" element={<AdminDashboard />} />
      <Route path="/mobile/assets" element={<AdminAssetsScreen />} />
      <Route path="/mobile/tickets" element={<AdminTicketsScreen />} />
      <Route path="/mobile/orders" element={<AdminOrdersScreen />} />
      <Route path="/mobile/installations" element={<AdminInstallationsScreen />} />
      <Route path="/mobile/maintenances" element={<AdminMaintenanceScreen />} />
      <Route path="/mobile/clients" element={<ClientsScreen />} />
      <Route path="/mobile/about" element={<CompanyInfoScreen />} />
      <Route path="/mobile/success" element={<SuccessCasesScreen />} />
      <Route path="/mobile/equipment" element={<EquipmentListScreen />} />
      <Route path="/mobile/contact" element={<CompanyInfoScreen />} />
      <Route path="/mobile/profile" element={<ProfileScreen />} />
    </Routes>
  );
}

export default function MobileRoutes() {
  return <AuthProvider><BrowserRouter><MobileApp /></BrowserRouter></AuthProvider>;
}

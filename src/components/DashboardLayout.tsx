import { ReactNode, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { usePermissions } from '../hooks/usePermissions';
import {
  LayoutDashboard,
  Users,
  Package,
  Wrench,
  HardHat,
  ShoppingCart,
  Ticket,
  LogOut,
  Menu,
  X,
  ChevronRight,
  BarChart3,
} from 'lucide-react';

interface DashboardLayoutProps {
  children: ReactNode;
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function DashboardLayout({ children, currentPage, onNavigate }: DashboardLayoutProps) {
  const { profile, signOut } = useAuth();
  const { isSuperAdmin } = usePermissions();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const baseNavigation = [
    { name: 'Panel Principal', icon: LayoutDashboard, page: 'home' },
    { name: 'Clientes', icon: Users, page: 'clients' },
    { name: 'Activos', icon: Package, page: 'assets' },
    { name: 'Mantenimientos', icon: Wrench, page: 'maintenances' },
    { name: 'Instalaciones', icon: HardHat, page: 'installations' },
    { name: 'Órdenes de Compra', icon: ShoppingCart, page: 'purchase-orders' },
    { name: 'Tickets', icon: Ticket, page: 'tickets' },
    { name: 'Reportes', icon: BarChart3, page: 'reports' },
  ];

  const navigation = isSuperAdmin 
    ? [...baseNavigation, { name: 'Gestión de Usuarios', icon: Users, page: 'users' }]
    : baseNavigation;

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-72 lg:flex-col">
        <div className="flex flex-col flex-grow bg-gradient-to-b from-slate-900 to-slate-800 pt-5 overflow-y-auto">
          <div className="flex items-center flex-shrink-0 px-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                <LayoutDashboard className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Dashboard</h1>
                <p className="text-xs text-slate-400">Management System</p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex-1 flex flex-col px-4">
            <nav className="flex-1 space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = currentPage === item.page;
                return (
                  <button
                    key={item.name}
                    onClick={() => {
                      onNavigate(item.page);
                      setSidebarOpen(false);
                    }}
                    className={`
                      w-full group flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-all
                      ${
                        isActive
                          ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/50'
                          : 'text-slate-300 hover:bg-slate-700/50 hover:text-white'
                      }
                    `}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    <span className="flex-1 text-left">{item.name}</span>
                    {isActive && <ChevronRight className="w-4 h-4" />}
                  </button>
                );
              })}
            </nav>

            <div className="mt-8 pt-6 border-t border-slate-700">
              <div className="px-4 py-3 bg-slate-700/50 rounded-lg mb-4">
                <p className="text-xs text-slate-400 mb-1">Sesión iniciada como</p>
                <p className="text-sm font-medium text-white truncate">{profile?.full_name}</p>
                <p className="text-xs text-slate-400 truncate">{profile?.email}</p>
                <div className="mt-2">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    profile?.role === 'superadmin'
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                  }`}>
                    {profile?.role === 'superadmin' ? 'Superadministrador' : 'Administrador'}
                  </span>
                </div>
              </div>

              <button
                onClick={handleSignOut}
                className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-300 hover:bg-red-600/20 hover:text-red-400 rounded-lg transition-all group"
              >
                <LogOut className="w-5 h-5" />
                Cerrar Sesión
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:pl-72 flex flex-col flex-1">
        <div className="sticky top-0 z-10 flex h-16 flex-shrink-0 bg-white border-b border-slate-200 lg:hidden">
          <button
            type="button"
            className="px-4 text-slate-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>
          <div className="flex-1 flex items-center justify-center">
            <h1 className="text-lg font-semibold text-slate-900">Panel de Control</h1>
          </div>
        </div>

        <main className="flex-1">
          <div className="py-6 px-4 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>
      </div>

      {sidebarOpen && (
        <div className="relative z-40 lg:hidden">
          <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <div className="fixed inset-0 flex">
            <div className="relative flex w-full max-w-xs flex-1 flex-col bg-gradient-to-b from-slate-900 to-slate-800">
              <div className="absolute top-0 right-0 -mr-12 pt-2">
                <button
                  type="button"
                  className="ml-1 flex h-10 w-10 items-center justify-center rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                  onClick={() => setSidebarOpen(false)}
                >
                  <X className="h-6 w-6 text-white" />
                </button>
              </div>

              <div className="flex items-center flex-shrink-0 px-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                    <LayoutDashboard className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-xl font-bold text-white">Panel de Control</h1>
                    <p className="text-xs text-slate-400">Sistema de Gestión</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex-1 flex flex-col px-4 overflow-y-auto">
                <nav className="flex-1 space-y-2">
                  {navigation.map((item) => {
                    const Icon = item.icon;
                    const isActive = currentPage === item.page;
                    return (
                      <button
                        key={item.name}
                        onClick={() => {
                          onNavigate(item.page);
                          setSidebarOpen(false);
                        }}
                        className={`
                          w-full group flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-all
                          ${
                            isActive
                              ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/50'
                              : 'text-slate-300 hover:bg-slate-700/50 hover:text-white'
                          }
                        `}
                      >
                        <Icon className="w-5 h-5 flex-shrink-0" />
                        <span className="flex-1 text-left">{item.name}</span>
                        {isActive && <ChevronRight className="w-4 h-4" />}
                      </button>
                    );
                  })}
                </nav>

                <div className="mt-8 pt-6 border-t border-slate-700 pb-6">
                  <div className="px-4 py-3 bg-slate-700/50 rounded-lg mb-4">
                    <p className="text-xs text-slate-400 mb-1">Sesión iniciada como</p>
                    <p className="text-sm font-medium text-white truncate">{profile?.full_name}</p>
                    <p className="text-xs text-slate-400 truncate">{profile?.email}</p>
                    <div className="mt-2">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        profile?.role === 'superadmin'
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                      }`}>
                        {profile?.role === 'superadmin' ? 'Superadministrador' : 'Administrador'}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={handleSignOut}
                    className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-300 hover:bg-red-600/20 hover:text-red-400 rounded-lg transition-all"
                  >
                    <LogOut className="w-5 h-5" />
                    Cerrar Sesión
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

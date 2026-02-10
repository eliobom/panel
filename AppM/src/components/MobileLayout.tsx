import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const MobileLayout: React.FC = () => {
  const { user, signOut } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const getNavItems = () => {
    if (!user) return [];

    switch (user.userType) {
      case 'admin':
        return [
          { path: '/mobile/home', label: 'Inicio', icon: '🏠' },
          { path: '/mobile/stats', label: 'Estadísticas', icon: '📊' },
          { path: '/mobile/assets', label: 'Activos', icon: '🔧' },
          { path: '/mobile/tickets', label: 'Tickets', icon: '🎫' },
          { path: '/mobile/orders', label: 'Órdenes', icon: '📋' },
          { path: '/mobile/profile', label: 'Perfil', icon: '👤' },
        ];
      case 'technician':
        return [
          { path: '/mobile/home', label: 'Inicio', icon: '🏠' },
          { path: '/mobile/assets', label: 'Equipos', icon: '🔧' },
          { path: '/mobile/tickets', label: 'Tickets', icon: '🎫' },
          { path: '/mobile/profile', label: 'Perfil', icon: '👤' },
        ];
      case 'general':
        return [
          { path: '/mobile/home', label: 'Inicio', icon: '🏠' },
          { path: '/mobile/equipment', label: 'Equipos', icon: '🔧' },
          { path: '/mobile/about', label: 'Nosotros', icon: 'ℹ️' },
          { path: '/mobile/contact', label: 'Contacto', icon: '📞' },
          { path: '/mobile/profile', label: 'Perfil', icon: '👤' },
        ];
      default:
        return [];
    }
  };

  const navItems = getNavItems();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="px-4 py-3 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-gray-900">
            {user?.name || 'App Móvil'}
          </h1>
          <button
            onClick={signOut}
            className="text-sm text-red-600 hover:text-red-700 font-medium"
          >
            Cerrar Sesión
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-16">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
        <div className="flex justify-around items-center py-2">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors ${
                isActive(item.path)
                  ? 'text-blue-600 bg-blue-50'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <span className="text-xl mb-1">{item.icon}</span>
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
};

export default MobileLayout;

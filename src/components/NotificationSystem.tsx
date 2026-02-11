import { useEffect } from 'react';
import { useNotifications } from '../hooks/useNotifications';
import { useAutomatedAlerts } from '../hooks/useNotifications';
import { Bell, X, AlertTriangle, CheckCircle, Info, AlertCircle } from 'lucide-react';

export default function NotificationSystem() {
  const { notifications, removeNotification, markAsRead, markAllAsRead, unreadCount } = useNotifications();
  const { runAllChecks } = useAutomatedAlerts();

  useEffect(() => {
    // Run automated checks every 5 minutes
    const interval = setInterval(runAllChecks, 5 * 60 * 1000);
    
    // Run initial check
    runAllChecks();

    return () => clearInterval(interval);
  }, []);

  const getIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-emerald-600" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-600" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-amber-600" />;
      default:
        return <Info className="w-5 h-5 text-blue-600" />;
    }
  };

  const getBackgroundColor = (type: string) => {
    switch (type) {
      case 'success':
        return 'bg-emerald-50 border-emerald-200';
      case 'error':
        return 'bg-red-50 border-red-200';
      case 'warning':
        return 'bg-amber-50 border-amber-200';
      default:
        return 'bg-blue-50 border-blue-200';
    }
  };

  const getTextColor = (type: string) => {
    switch (type) {
      case 'success':
        return 'text-emerald-800';
      case 'error':
        return 'text-red-800';
      case 'warning':
        return 'text-amber-800';
      default:
        return 'text-blue-800';
    }
  };

  if (notifications.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2 max-w-sm">
      {/* Notification Bell with Badge */}
      <div className="relative">
        <button
          onClick={markAllAsRead}
          className="relative p-2 bg-white rounded-lg shadow-lg border border-slate-200 hover:bg-slate-50 transition-colors"
        >
          <Bell className="w-5 h-5 text-slate-600" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </button>
      </div>

      {/* Notifications List */}
      {notifications.slice(0, 5).map((notification) => (
        <div
          key={notification.id}
          className={`relative p-4 rounded-lg border ${getBackgroundColor(notification.type)} shadow-lg transition-all transform hover:scale-[1.02]`}
        >
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-0.5">
              {getIcon(notification.type)}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className={`text-sm font-semibold ${getTextColor(notification.type)}`}>
                {notification.title}
              </h4>
              <p className={`text-sm ${getTextColor(notification.type)} opacity-80 mt-1`}>
                {notification.message}
              </p>
              <p className="text-xs text-slate-500 mt-2">
                {notification.timestamp.toLocaleTimeString()}
              </p>
              {notification.actionUrl && (
                <button
                  onClick={() => {
                    // Navigate to action URL (would need router integration)
                    window.location.href = notification.actionUrl || '#';
                  }}
                  className={`text-xs font-medium ${getTextColor(notification.type)} underline mt-2 hover:opacity-80`}
                >
                  Ver Detalles
                </button>
              )}
            </div>
            <button
              onClick={() => {
                removeNotification(notification.id);
                markAsRead(notification.id);
              }}
              className="flex-shrink-0 p-1 hover:bg-white/50 rounded transition-colors"
            >
              <X className="w-4 h-4 text-slate-600" />
            </button>
          </div>
          
          {!notification.read && (
            <div className="absolute top-2 right-2 w-2 h-2 bg-blue-600 rounded-full"></div>
          )}
        </div>
      ))}
      
      {notifications.length > 5 && (
        <div className="text-center">
          <p className="text-xs text-slate-500">
            {notifications.length - 5} más notificaciones
          </p>
        </div>
      )}
    </div>
  );
}

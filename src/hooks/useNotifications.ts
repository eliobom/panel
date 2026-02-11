import { useState, useEffect } from 'react';

export interface Notification {
  id: string;
  type: 'info' | 'warning' | 'error' | 'success';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  actionUrl?: string;
}

export function useNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const addNotification = (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      timestamp: new Date(),
      read: false,
    };
    
    setNotifications(prev => [newNotification, ...prev]);
    
    // Auto-remove success notifications after 5 seconds
    if (notification.type === 'success') {
      setTimeout(() => {
        removeNotification(newNotification.id);
      }, 5000);
    }
  };

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(n => ({ ...n, read: true }))
    );
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return {
    notifications,
    addNotification,
    removeNotification,
    markAsRead,
    markAllAsRead,
    unreadCount,
  };
}

export function useAutomatedAlerts() {
  const { addNotification } = useNotifications();

  // Check for upcoming calibrations
  const checkCalibrationAlerts = async () => {
    try {
      // This would typically be a API call
      const upcomingCalibrations = [
        { assetName: 'Equipment A', daysUntilCalibration: 7 },
        { assetName: 'Equipment B', daysUntilCalibration: 3 },
      ];

      upcomingCalibrations.forEach(calibration => {
        if (calibration.daysUntilCalibration <= 7) {
          addNotification({
            type: calibration.daysUntilCalibration <= 3 ? 'error' : 'warning',
            title: 'Calibración Próxima',
            message: `${calibration.assetName} requiere calibración en ${calibration.daysUntilCalibration} días`,
            actionUrl: '/dashboard/assets',
          });
        }
      });
    } catch (error) {
      console.error('Error checking calibration alerts:', error);
    }
  };

  // Check for expiring certifications
  const checkCertificationAlerts = async () => {
    try {
      const expiringCertifications = [
        { certification: 'ISO 9001', daysUntilExpiry: 30 },
        { certification: 'Safety Certificate', daysUntilExpiry: 15 },
      ];

      expiringCertifications.forEach(cert => {
        if (cert.daysUntilExpiry <= 30) {
          addNotification({
            type: cert.daysUntilExpiry <= 15 ? 'error' : 'warning',
            title: 'Certificación por Vencer',
            message: `${cert.certification} vence en ${cert.daysUntilExpiry} días`,
            actionUrl: '/dashboard/maintenances',
          });
        }
      });
    } catch (error) {
      console.error('Error checking certification alerts:', error);
    }
  };

  // Check for high-priority tickets
  const checkUrgentTickets = async () => {
    try {
      const urgentTickets = [
        { ticketNumber: 'TK-001', client: 'Client A', priority: 'urgent' },
        { ticketNumber: 'TK-002', client: 'Client B', priority: 'urgent' },
      ];

      urgentTickets.forEach(ticket => {
        addNotification({
          type: 'error',
          title: 'Ticket Urgente',
          message: `${ticket.ticketNumber} de ${ticket.client} requiere atención inmediata`,
          actionUrl: '/dashboard/tickets',
        });
      });
    } catch (error) {
      console.error('Error checking urgent tickets:', error);
    }
  };

  // Run all checks
  const runAllChecks = () => {
    checkCalibrationAlerts();
    checkCertificationAlerts();
    checkUrgentTickets();
  };

  return {
    checkCalibrationAlerts,
    checkCertificationAlerts,
    checkUrgentTickets,
    runAllChecks,
  };
}

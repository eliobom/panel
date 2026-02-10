import { createClient } from '@supabase/supabase-js';
import { User, Equipment, Maintenance, Installation, Order, Ticket, Notification } from '../types';

// Configuración temporal para desarrollo
// Para producción, configura las variables de entorno en .env
const supabaseUrl = 'https://demo.supabase.co';
const supabaseAnonKey = 'demo-key-for-development';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Authentication services (Modo Demo)
export const authService = {
  async signIn(email: string, password: string) {
    // Simulación de login para demo
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    let userType: 'admin' | 'technician' | 'general' = 'general';
    
    if (email.includes('admin')) {
      userType = 'admin';
    } else if (email.includes('tech')) {
      userType = 'technician';
    }
    
    const mockUser = {
      id: 'demo-user-id',
      email,
      user_metadata: {
        name: email.split('@')[0] || 'Usuario Demo',
        user_type: userType,
      }
    };
    
    return { data: { user: mockUser }, error: null };
  },

  async signUp(email: string, password: string, userData: Partial<User>) {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return { data: { user: null }, error: null };
  },

  async signOut() {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { error: null };
  },

  async getCurrentUser() {
    return {
      id: 'demo-user-id',
      email: 'demo@example.com',
      user_metadata: {
        name: 'Usuario Demo',
        user_type: 'general',
      }
    };
  },

  async getUserType(userId: string) {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { data: { user_type: 'general', client_id: null }, error: null };
  }
};

// Equipment services
export const equipmentService = {
  async getEquipmentByClient(clientId: string) {
    const { data, error } = await supabase
      .from('equipment')
      .select('*')
      .eq('client_id', clientId);
    return { data, error };
  },

  async getEquipmentByTechnician(technicianId: string) {
    const { data, error } = await supabase
      .from('equipment')
      .select('*')
      .eq('technician_id', technicianId);
    return { data, error };
  },

  async updateEquipmentLocation(equipmentId: string, location: string, responsible: string) {
    const { data, error } = await supabase
      .from('equipment')
      .update({ location, responsible })
      .eq('id', equipmentId);
    return { data, error };
  },

  async updateEquipmentCoordinates(equipmentId: string, coordinates: { latitude: number; longitude: number }) {
    const { data, error } = await supabase
      .from('equipment')
      .update({ coordinates })
      .eq('id', equipmentId);
    return { data, error };
  }
};

// Ticket services
export const ticketService = {
  async createTicket(ticket: Omit<Ticket, 'id' | 'createdAt'>) {
    const { data, error } = await supabase
      .from('tickets')
      .insert([ticket])
      .select();
    return { data, error };
  },

  async getTicketsByUser(userId: string) {
    const { data, error } = await supabase
      .from('tickets')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    return { data, error };
  },

  async updateTicketStatus(ticketId: string, status: Ticket['status']) {
    const { data, error } = await supabase
      .from('tickets')
      .update({ status, resolved_at: status === 'resolved' ? new Date().toISOString() : null })
      .eq('id', ticketId);
    return { data, error };
  }
};

// Maintenance services
export const maintenanceService = {
  async getMaintenanceByClient(clientId: string) {
    const { data, error } = await supabase
      .from('maintenance')
      .select('*, equipment(*)')
      .eq('equipment.client_id', clientId);
    return { data, error };
  },

  async getMaintenanceByTechnician(technicianId: string) {
    const { data, error } = await supabase
      .from('maintenance')
      .select('*, equipment(*)')
      .eq('technician_id', technicianId);
    return { data, error };
  }
};

// Installation services
export const installationService = {
  async getInstallationsByClient(clientId: string) {
    const { data, error } = await supabase
      .from('installations')
      .select('*, equipment(*)')
      .eq('equipment.client_id', clientId);
    return { data, error };
  },

  async getInstallationsByTechnician(technicianId: string) {
    const { data, error } = await supabase
      .from('installations')
      .select('*, equipment(*)')
      .eq('technician_id', technicianId);
    return { data, error };
  }
};

// Order services
export const orderService = {
  async getOrdersByClient(clientId: string) {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .eq('client_id', clientId)
      .order('created_at', { ascending: false });
    return { data, error };
  }
};

// Notification services
export const notificationService = {
  async getNotificationsByUser(userId: string) {
    const { data, error } = await supabase
      .from('notifications')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    return { data, error };
  },

  async markNotificationAsRead(notificationId: string) {
    const { data, error } = await supabase
      .from('notifications')
      .update({ read: true })
      .eq('id', notificationId);
    return { data, error };
  }
};

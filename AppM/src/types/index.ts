export interface User {
  id: string;
  email: string;
  name: string;
  userType: 'admin' | 'technician' | 'general';
  clientId?: string;
  profileImage?: string;
  phone?: string;
}

export interface Equipment {
  id: string;
  name: string;
  model: string;
  type: string;
  status: 'available' | 'in_certification' | 'active' | 'maintenance';
  location?: string;
  responsible?: string;
  imageUrl?: string;
  clientId?: string;
  technicianId?: string;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
}

export interface Maintenance {
  id: string;
  equipmentId: string;
  type: string;
  scheduledDate: string;
  status: 'pending' | 'in_progress' | 'completed';
  technicianId?: string;
  description?: string;
}

export interface Installation {
  id: string;
  equipmentId: string;
  location: string;
  scheduledDate: string;
  status: 'pending' | 'in_progress' | 'completed';
  technicianId?: string;
  clientRequirements?: string;
}

export interface Order {
  id: string;
  clientId: string;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'approved' | 'completed';
  createdAt: string;
  pdfUrl?: string;
}

export interface OrderItem {
  equipmentId: string;
  quantity: number;
  unitPrice: number;
}

export interface Ticket {
  id: string;
  equipmentId?: string;
  maintenanceId?: string;
  installationId?: string;
  userId: string;
  title: string;
  description: string;
  status: 'open' | 'in_progress' | 'resolved';
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
  resolvedAt?: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  body: string;
  type: 'ticket' | 'maintenance' | 'certification' | 'general';
  read: boolean;
  createdAt: string;
}

export interface CompanyInfo {
  name: string;
  description: string;
  logo: string;
  contact: {
    email: string;
    phone: string;
    whatsapp: string;
    address: string;
  };
}

export interface SuccessCase {
  id: string;
  title: string;
  description: string;
  client: string;
  imageUrl: string;
  results: string;
}

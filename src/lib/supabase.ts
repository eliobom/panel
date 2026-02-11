import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  role: 'superadmin' | 'admin';
  created_at: string;
  updated_at: string;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  client_type: 'company' | 'individual';
  status: 'active' | 'inactive';
  created_at: string;
  updated_at: string;
}

export interface Asset {
  id: string;
  client_id: string;
  name: string;
  type: 'equipment' | 'tool';
  brand: string;
  model: string;
  serial_number: string;
  status: 'active' | 'maintenance' | 'inactive';
  location: string;
  responsible: string;
  purchase_date: string;
  created_at: string;
  updated_at: string;
}

export interface Maintenance {
  id: string;
  asset_id: string;
  title: string;
  description: string;
  scheduled_date: string;
  completed_date: string | null;
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  technician: string;
  next_calibration: string | null;
  certifications: string[];
  created_at: string;
  updated_at: string;
}

export interface Installation {
  id: string;
  client_id: string;
  title: string;
  description: string;
  location: string;
  start_date: string;
  end_date: string | null;
  status: 'planning' | 'in_progress' | 'completed' | 'cancelled';
  team_leader: string;
  team_members: string[];
  asset_ids: string[];
  created_at: string;
  updated_at: string;
}

export interface PurchaseOrder {
  id: string;
  order_number: string;
  supplier: string;
  items: Array<{ name: string; quantity: number; price: number }>;
  total_amount: number;
  status: 'draft' | 'pending' | 'approved' | 'received' | 'cancelled';
  order_date: string;
  delivery_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface Ticket {
  id: string;
  ticket_number: string;
  client_id: string | null;
  asset_id: string | null;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  assigned_to: string;
  created_at: string;
  updated_at: string;
  resolved_at: string | null;
  response_history: Array<{
    timestamp: string;
    message: string;
    author: string;
    type: 'note' | 'status_change' | 'assignment';
  }>;
}

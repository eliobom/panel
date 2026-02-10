import { useAuth } from '../contexts/AuthContext';

export type Permission = 
  | 'view_clients'
  | 'create_clients'
  | 'edit_clients'
  | 'delete_clients'
  | 'view_assets'
  | 'create_assets'
  | 'edit_assets'
  | 'delete_assets'
  | 'view_maintenances'
  | 'create_maintenances'
  | 'edit_maintenances'
  | 'delete_maintenances'
  | 'view_installations'
  | 'create_installations'
  | 'edit_installations'
  | 'delete_installations'
  | 'view_purchase_orders'
  | 'create_purchase_orders'
  | 'edit_purchase_orders'
  | 'delete_purchase_orders'
  | 'view_tickets'
  | 'create_tickets'
  | 'edit_tickets'
  | 'delete_tickets'
  | 'view_reports'
  | 'manage_users'
  | 'view_all_clients';

const rolePermissions: Record<string, Permission[]> = {
  superadmin: [
    'view_clients', 'create_clients', 'edit_clients', 'delete_clients',
    'view_assets', 'create_assets', 'edit_assets', 'delete_assets',
    'view_maintenances', 'create_maintenances', 'edit_maintenances', 'delete_maintenances',
    'view_installations', 'create_installations', 'edit_installations', 'delete_installations',
    'view_purchase_orders', 'create_purchase_orders', 'edit_purchase_orders', 'delete_purchase_orders',
    'view_tickets', 'create_tickets', 'edit_tickets', 'delete_tickets',
    'view_reports', 'manage_users', 'view_all_clients'
  ],
  admin: [
    'view_clients', 'create_clients', 'edit_clients',
    'view_assets', 'create_assets', 'edit_assets',
    'view_maintenances', 'create_maintenances', 'edit_maintenances',
    'view_installations', 'create_installations', 'edit_installations',
    'view_purchase_orders', 'create_purchase_orders', 'edit_purchase_orders',
    'view_tickets', 'create_tickets', 'edit_tickets',
    'view_reports'
  ]
};

export function usePermissions() {
  const { profile, demoMode } = useAuth();
  
  const hasPermission = (permission: Permission): boolean => {
    if (demoMode) return true; // Demo mode has all permissions
    
    if (!profile) return false;
    
    const userPermissions = rolePermissions[profile.role] || [];
    return userPermissions.includes(permission);
  };

  const canDelete = (resource: string): boolean => {
    const deletePermission = `delete_${resource}` as Permission;
    return hasPermission(deletePermission);
  };

  const canCreate = (resource: string): boolean => {
    const createPermission = `create_${resource}` as Permission;
    return hasPermission(createPermission);
  };

  const canEdit = (resource: string): boolean => {
    const editPermission = `edit_${resource}` as Permission;
    return hasPermission(editPermission);
  };

  const canView = (resource: string): boolean => {
    const viewPermission = `view_${resource}` as Permission;
    return hasPermission(viewPermission);
  };

  return {
    hasPermission,
    canDelete,
    canCreate,
    canEdit,
    canView,
    isSuperAdmin: profile?.role === 'superadmin',
    isAdmin: profile?.role === 'admin',
    permissions: profile ? rolePermissions[profile.role] || [] : []
  };
}

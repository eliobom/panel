import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import {
  Users,
  Package,
  Wrench,
  Ticket,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Clock,
} from 'lucide-react';

interface Stats {
  totalClients: number;
  activeClients: number;
  totalAssets: number;
  activeAssets: number;
  assetsInMaintenance: number;
  pendingMaintenances: number;
  openTickets: number;
  urgentTickets: number;
}

interface TicketsByStatus {
  open: number;
  in_progress: number;
  resolved: number;
  closed: number;
}

export default function Home() {
  const [stats, setStats] = useState<Stats>({
    totalClients: 0,
    activeClients: 0,
    totalAssets: 0,
    activeAssets: 0,
    assetsInMaintenance: 0,
    pendingMaintenances: 0,
    openTickets: 0,
    urgentTickets: 0,
  });
  const [ticketsByStatus, setTicketsByStatus] = useState<TicketsByStatus>({
    open: 0,
    in_progress: 0,
    resolved: 0,
    closed: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [clients, assets, maintenances, tickets] = await Promise.all([
        supabase.from('clients').select('status', { count: 'exact' }),
        supabase.from('assets').select('status', { count: 'exact' }),
        supabase.from('maintenances').select('status', { count: 'exact' }),
        supabase.from('tickets').select('status, priority', { count: 'exact' }),
      ]);

      const clientsData = clients.data || [];
      const assetsData = assets.data || [];
      const maintenancesData = maintenances.data || [];
      const ticketsData = tickets.data || [];

      setStats({
        totalClients: clients.count || 0,
        activeClients: clientsData.filter((c) => c.status === 'active').length,
        totalAssets: assets.count || 0,
        activeAssets: assetsData.filter((a) => a.status === 'active').length,
        assetsInMaintenance: assetsData.filter((a) => a.status === 'maintenance').length,
        pendingMaintenances: maintenancesData.filter((m) => m.status === 'pending').length,
        openTickets: ticketsData.filter((t) => t.status === 'open').length,
        urgentTickets: ticketsData.filter((t) => t.priority === 'urgent').length,
      });

      setTicketsByStatus({
        open: ticketsData.filter((t) => t.status === 'open').length,
        in_progress: ticketsData.filter((t) => t.status === 'in_progress').length,
        resolved: ticketsData.filter((t) => t.status === 'resolved').length,
        closed: ticketsData.filter((t) => t.status === 'closed').length,
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const totalTickets = Object.values(ticketsByStatus).reduce((a, b) => a + b, 0);
  const maxTickets = Math.max(...Object.values(ticketsByStatus), 1);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Dashboard Overview</h1>
        <p className="text-slate-600 mt-1">Welcome back! Here's what's happening today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Total Clients</p>
              <p className="text-3xl font-bold text-slate-900 mt-2">{stats.totalClients}</p>
              <p className="text-sm text-emerald-600 mt-2 flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                {stats.activeClients} active
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Total Assets</p>
              <p className="text-3xl font-bold text-slate-900 mt-2">{stats.totalAssets}</p>
              <p className="text-sm text-amber-600 mt-2 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {stats.assetsInMaintenance} in maintenance
              </p>
            </div>
            <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-emerald-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Maintenances</p>
              <p className="text-3xl font-bold text-slate-900 mt-2">{stats.pendingMaintenances}</p>
              <p className="text-sm text-slate-600 mt-2 flex items-center gap-1">
                <Clock className="w-4 h-4" />
                Pending tasks
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Wrench className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Open Tickets</p>
              <p className="text-3xl font-bold text-slate-900 mt-2">{stats.openTickets}</p>
              <p className="text-sm text-red-600 mt-2 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {stats.urgentTickets} urgent
              </p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <Ticket className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-6">Tickets by Status</h2>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-700">Open</span>
                <span className="text-sm font-bold text-slate-900">{ticketsByStatus.open}</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${(ticketsByStatus.open / maxTickets) * 100}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-700">In Progress</span>
                <span className="text-sm font-bold text-slate-900">{ticketsByStatus.in_progress}</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-amber-500 to-amber-600 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${(ticketsByStatus.in_progress / maxTickets) * 100}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-700">Resolved</span>
                <span className="text-sm font-bold text-slate-900">{ticketsByStatus.resolved}</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-emerald-500 to-emerald-600 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${(ticketsByStatus.resolved / maxTickets) * 100}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-700">Closed</span>
                <span className="text-sm font-bold text-slate-900">{ticketsByStatus.closed}</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-slate-400 to-slate-500 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${(ticketsByStatus.closed / maxTickets) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-200">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-700">Total Tickets</span>
              <span className="text-2xl font-bold text-slate-900">{totalTickets}</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-6">Assets Status</h2>
          <div className="space-y-6">
            <div className="relative">
              <div className="flex items-center justify-center">
                <div className="relative w-48 h-48">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="96"
                      cy="96"
                      r="80"
                      stroke="#e2e8f0"
                      strokeWidth="16"
                      fill="none"
                    />
                    <circle
                      cx="96"
                      cy="96"
                      r="80"
                      stroke="#10b981"
                      strokeWidth="16"
                      fill="none"
                      strokeDasharray={`${(stats.activeAssets / stats.totalAssets) * 502.4} 502.4`}
                      className="transition-all duration-500"
                    />
                    <circle
                      cx="96"
                      cy="96"
                      r="80"
                      stroke="#f59e0b"
                      strokeWidth="16"
                      fill="none"
                      strokeDasharray={`${(stats.assetsInMaintenance / stats.totalAssets) * 502.4} 502.4`}
                      strokeDashoffset={`-${(stats.activeAssets / stats.totalAssets) * 502.4}`}
                      className="transition-all duration-500"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <p className="text-3xl font-bold text-slate-900">{stats.totalAssets}</p>
                      <p className="text-sm text-slate-600">Total Assets</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                  <span className="text-sm font-medium text-slate-700">Active</span>
                </div>
                <span className="text-sm font-bold text-slate-900">{stats.activeAssets}</span>
              </div>

              <div className="flex items-center justify-between p-3 bg-amber-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                  <span className="text-sm font-medium text-slate-700">In Maintenance</span>
                </div>
                <span className="text-sm font-bold text-slate-900">{stats.assetsInMaintenance}</span>
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-slate-400 rounded-full"></div>
                  <span className="text-sm font-medium text-slate-700">Inactive</span>
                </div>
                <span className="text-sm font-bold text-slate-900">
                  {stats.totalAssets - stats.activeAssets - stats.assetsInMaintenance}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl shadow-lg p-6 text-white">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
            <CheckCircle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-semibold">System Status: All Operations Normal</h3>
            <p className="text-blue-100 text-sm mt-1">
              All systems are running smoothly. {stats.pendingMaintenances} maintenance tasks scheduled for this week.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell, LineChart, Line, ResponsiveContainer } from 'recharts';
import { Calendar, TrendingUp, Users, Package, Wrench, Ticket, Download, Filter } from 'lucide-react';

interface ReportData {
  clientsByType: Array<{ name: string; value: number; color: string }>;
  assetsByStatus: Array<{ name: string; value: number; color: string }>;
  ticketsByPriority: Array<{ name: string; value: number; color: string }>;
  maintenancesByMonth: Array<{ month: string; count: number }>;
  ticketsByMonth: Array<{ month: string; count: number }>;
  topClients: Array<{ name: string; tickets: number; assets: number }>;
}

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

export default function Reports() {
  const [data, setData] = useState<ReportData>({
    clientsByType: [],
    assetsByStatus: [],
    ticketsByPriority: [],
    maintenancesByMonth: [],
    ticketsByMonth: [],
    topClients: [],
  });
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState('all'); // all, 30days, 90days, 1year

  useEffect(() => {
    loadReports();
  }, [dateRange]);

  const loadReports = async () => {
    try {
      const [clients, assets, tickets, maintenances] = await Promise.all([
        supabase.from('clients').select('*'),
        supabase.from('assets').select('*'),
        supabase.from('tickets').select('*'),
        supabase.from('maintenances').select('*'),
      ]);

      const clientsData = clients.data || [];
      const assetsData = assets.data || [];
      const ticketsData = tickets.data || [];
      const maintenancesData = maintenances.data || [];

      // Filter by date range
      const filteredData = filterByDateRange(ticketsData, maintenancesData, dateRange);

      // Process data for charts
      const reportData: ReportData = {
        clientsByType: processClientsByType(clientsData),
        assetsByStatus: processAssetsByStatus(assetsData),
        ticketsByPriority: processTicketsByPriority(filteredData.tickets),
        maintenancesByMonth: processMonthlyData(filteredData.maintenances, 'scheduled_date'),
        ticketsByMonth: processMonthlyData(filteredData.tickets, 'created_at'),
        topClients: processTopClients(clientsData, filteredData.tickets, assetsData),
      };

      setData(reportData);
    } catch (error) {
      console.error('Error loading reports:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterByDateRange = (tickets: any[], maintenances: any[], range: string) => {
    const now = new Date();
    let cutoffDate: Date;

    switch (range) {
      case '30days':
        cutoffDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        break;
      case '90days':
        cutoffDate = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
        break;
      case '1year':
        cutoffDate = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
        break;
      default:
        return { tickets, maintenances };
    }

    return {
      tickets: tickets.filter(t => new Date(t.created_at) >= cutoffDate),
      maintenances: maintenances.filter(m => new Date(m.scheduled_date) >= cutoffDate),
    };
  };

  const processClientsByType = (clients: any[]) => {
    const types = clients.reduce((acc, client) => {
      const type = client.client_type || 'individual';
      acc[type] = (acc[type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(types).map(([name, value], index) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      value,
      color: COLORS[index % COLORS.length],
    }));
  };

  const processAssetsByStatus = (assets: any[]) => {
    const status = assets.reduce((acc, asset) => {
      acc[asset.status] = (acc[asset.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(status).map(([name, value], index) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1).replace('_', ' '),
      value,
      color: COLORS[index % COLORS.length],
    }));
  };

  const processTicketsByPriority = (tickets: any[]) => {
    const priority = tickets.reduce((acc, ticket) => {
      acc[ticket.priority] = (acc[ticket.priority] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(priority).map(([name, value], index) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      value,
      color: COLORS[index % COLORS.length],
    }));
  };

  const processMonthlyData = (items: any[], dateField: string) => {
    const monthly = items.reduce((acc, item) => {
      const date = new Date(item[dateField]);
      const monthKey = date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
      acc[monthKey] = (acc[monthKey] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(monthly)
      .sort((a, b) => new Date(a[0]).getTime() - new Date(b[0]).getTime())
      .slice(-6)
      .map(([month, count]) => ({ month, count }));
  };

  const processTopClients = (clients: any[], tickets: any[], assets: any[]) => {
    const clientStats = clients.map(client => {
      const clientTickets = tickets.filter(t => t.client_id === client.id).length;
      const clientAssets = assets.filter(a => a.client_id === client.id).length;
      return {
        name: client.name,
        tickets: clientTickets,
        assets: clientAssets,
      };
    });

    return clientStats
      .sort((a, b) => (b.tickets + b.assets) - (a.tickets + a.assets))
      .slice(0, 5);
  };

  const exportReport = () => {
    const reportContent = `
Dashboard Report - ${new Date().toLocaleDateString()}

Clients by Type:
${data.clientsByType.map(c => `${c.name}: ${c.value}`).join('\n')}

Assets by Status:
${data.assetsByStatus.map(a => `${a.name}: ${a.value}`).join('\n')}

Tickets by Priority:
${data.ticketsByPriority.map(t => `${t.name}: ${t.value}`).join('\n')}

Top Clients:
${data.topClients.map(c => `${c.name}: ${c.tickets} tickets, ${c.assets} assets`).join('\n')}
    `;

    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dashboard-report-${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Analytics & Reports</h1>
          <p className="text-slate-600 mt-1">System performance and insights</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-500" />
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-3 py-2 border border-slate-300 rounded-lg text-sm"
            >
              <option value="all">All Time</option>
              <option value="30days">Last 30 Days</option>
              <option value="90days">Last 90 Days</option>
              <option value="1year">Last Year</option>
            </select>
          </div>
          <button
            onClick={exportReport}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            <Download className="w-4 h-4" />
            Export Report
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Total Clients</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                {data.clientsByType.reduce((sum, c) => sum + c.value, 0)}
              </p>
            </div>
            <Users className="w-8 h-8 text-blue-600" />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Total Assets</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                {data.assetsByStatus.reduce((sum, a) => sum + a.value, 0)}
              </p>
            </div>
            <Package className="w-8 h-8 text-emerald-600" />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Total Tickets</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                {data.ticketsByPriority.reduce((sum, t) => sum + t.value, 0)}
              </p>
            </div>
            <Ticket className="w-8 h-8 text-red-600" />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Maintenances</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                {data.maintenancesByMonth.reduce((sum, m) => sum + m.count, 0)}
              </p>
            </div>
            <Wrench className="w-8 h-8 text-purple-600" />
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Clients by Type */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Clients by Type</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={data.clientsByType}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {data.clientsByType.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Assets by Status */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Assets by Status</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data.assetsByStatus}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#3B82F6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Tickets Trend */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Tickets Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data.ticketsByMonth}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="count" stroke="#EF4444" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Top Clients */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Top Clients</h3>
          <div className="space-y-3">
            {data.topClients.map((client, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div>
                  <p className="font-medium text-slate-900">{client.name}</p>
                  <p className="text-sm text-slate-600">
                    {client.tickets} tickets, {client.assets} assets
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-slate-900">
                    {client.tickets + client.assets}
                  </p>
                  <p className="text-xs text-slate-600">total</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

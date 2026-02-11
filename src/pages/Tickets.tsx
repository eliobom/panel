import { useEffect, useState } from 'react';
import { supabase, Ticket, Client, Asset } from '../lib/supabase';
import { mockTickets, mockClients, mockAssets } from '../lib/mockData';
import { Plus, Ticket as TicketIcon, Edit2, Trash2, X, AlertCircle, Package } from 'lucide-react';
import { usePermissions } from '../hooks/usePermissions';
import { useAuth } from '../contexts/AuthContext';

export default function Tickets() {
  const { canDelete } = usePermissions();
  const { demoMode } = useAuth();
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [assets, setAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Ticket | null>(null);
  const [formData, setFormData] = useState({
    ticket_number: '',
    client_id: '',
    asset_id: '',
    title: '',
    description: '',
    priority: 'medium' as 'low' | 'medium' | 'high' | 'urgent',
    status: 'open' as 'open' | 'in_progress' | 'resolved' | 'closed',
    assigned_to: '',
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      if (demoMode) {
        setTickets(mockTickets);
        setClients(mockClients);
        setAssets(mockAssets);
        setLoading(false);
        return;
      }
      const [ticketsData, clientsData, assetsData] = await Promise.all([
        supabase.from('tickets').select('*').order('created_at', { ascending: false }),
        supabase.from('clients').select('*'),
        supabase.from('assets').select('*'),
      ]);

      setTickets(ticketsData.data || []);
      setClients(clientsData.data || []);
      setAssets(assetsData.data || []);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const data = { ...formData, client_id: formData.client_id || null };

      if (editing) {
        await supabase.from('tickets').update(data).eq('id', editing.id);
      } else {
        await supabase.from('tickets').insert([data]);
      }

      setShowModal(false);
      setEditing(null);
      loadData();
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Eliminar esta solicitud?')) return;
    await supabase.from('tickets').delete().eq('id', id);
    loadData();
  };

  const priorityColors = {
    low: 'bg-slate-100 text-slate-700',
    medium: 'bg-blue-100 text-blue-700',
    high: 'bg-orange-100 text-orange-700',
    urgent: 'bg-red-100 text-red-700',
  };

  const statusColors = {
    open: 'bg-blue-100 text-blue-700',
    in_progress: 'bg-amber-100 text-amber-700',
    resolved: 'bg-emerald-100 text-emerald-700',
    closed: 'bg-slate-100 text-slate-700',
  };

  if (loading) return <div className="flex justify-center p-12"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div></div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Solicitudes</h1>
          <p className="text-slate-600 mt-1">Gestiona solicitudes de soporte e incidencias</p>
        </div>
        <button
          onClick={() => { setEditing(null); setShowModal(true); }}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
        >
          <Plus className="w-5 h-5" />
          Crear Ticket
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {tickets.map((ticket) => (
          <div key={ticket.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex justify-between mb-4">
              <div className="flex items-start gap-3 flex-1">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  ticket.priority === 'urgent' ? 'bg-red-100' : ticket.priority === 'high' ? 'bg-orange-100' : 'bg-blue-100'
                }`}>
                  <TicketIcon className={`w-5 h-5 ${
                    ticket.priority === 'urgent' ? 'text-red-600' : ticket.priority === 'high' ? 'text-orange-600' : 'text-blue-600'
                  }`} />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-sm font-semibold text-slate-700">{ticket.ticket_number}</span>
                    {ticket.priority === 'urgent' && <AlertCircle className="w-4 h-4 text-red-600" />}
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">{ticket.title}</h3>
                  {ticket.client_id && (
                    <p className="text-sm text-slate-600">{clients.find(c => c.id === ticket.client_id)?.name}</p>
                  )}
                  {ticket.asset_id && (
                    <p className="text-sm text-slate-600 flex items-center gap-1">
                      <Package className="w-3 h-3" />
                      {assets.find(a => a.id === ticket.asset_id)?.name}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => { setEditing(ticket); setFormData({
                  ticket_number: ticket.ticket_number,
                  client_id: ticket.client_id || '',
                  asset_id: ticket.asset_id || '',
                  title: ticket.title,
                  description: ticket.description,
                  priority: ticket.priority,
                  status: ticket.status,
                  assigned_to: ticket.assigned_to,
                }); setShowModal(true); }} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"><Edit2 className="w-4 h-4" /></button>
                {canDelete('tickets') && <button onClick={() => handleDelete(ticket.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg"><Trash2 className="w-4 h-4" /></button>}
              </div>
            </div>

            <p className="text-sm text-slate-600 mb-4">{ticket.description}</p>

            <div className="flex items-center justify-between pt-4 border-t border-slate-200">
              <div className="flex gap-2">
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${priorityColors[ticket.priority]}`}>
                  {ticket.priority}
                </span>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[ticket.status]}`}>
                  {ticket.status.replace('_', ' ')}
                </span>
              </div>
              <span className="text-xs text-slate-500">{ticket.assigned_to}</span>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between p-6 border-b">
              <h2 className="text-xl font-semibold">{editing ? 'Editar' : 'Crear'} Ticket</h2>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-slate-100 rounded-lg"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Número de Solicitud</label>
                <input type="text" value={formData.ticket_number} onChange={(e) => setFormData({ ...formData, ticket_number: e.target.value })} className="w-full px-3 py-2 border rounded-lg" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Cliente (Opcional)</label>
                <select value={formData.client_id} onChange={(e) => setFormData({ ...formData, client_id: e.target.value })} className="w-full px-3 py-2 border rounded-lg">
                  <option value="">Sin cliente</option>
                  {clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Activo (Opcional)</label>
                <select value={formData.asset_id} onChange={(e) => setFormData({ ...formData, asset_id: e.target.value })} className="w-full px-3 py-2 border rounded-lg">
                  <option value="">Sin activo</option>
                  {assets.map((a) => <option key={a.id} value={a.id}>{a.name} ({a.serial_number})</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Título</label>
                <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full px-3 py-2 border rounded-lg" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Descripción</label>
                <textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="w-full px-3 py-2 border rounded-lg" rows={3} required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Asignado a</label>
                <input type="text" value={formData.assigned_to} onChange={(e) => setFormData({ ...formData, assigned_to: e.target.value })} className="w-full px-3 py-2 border rounded-lg" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Prioridad</label>
                  <select value={formData.priority} onChange={(e) => setFormData({ ...formData, priority: e.target.value as any })} className="w-full px-3 py-2 border rounded-lg">
                    <option value="low">Baja</option>
                    <option value="medium">Media</option>
                    <option value="high">Alta</option>
                    <option value="urgent">Urgente</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Estado</label>
                  <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value as any })} className="w-full px-3 py-2 border rounded-lg">
                    <option value="open">Abierto</option>
                    <option value="in_progress">En Progreso</option>
                    <option value="resolved">Resuelto</option>
                    <option value="closed">Cerrado</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 px-4 py-2 border rounded-lg hover:bg-slate-50">Cancelar</button>
                <button type="submit" className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg">{editing ? 'Actualizar' : 'Crear'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

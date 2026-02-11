import { useEffect, useState } from 'react';
import { supabase, Installation, Client, Asset } from '../lib/supabase';
import { mockInstallations, mockClients, mockAssets } from '../lib/mockData';
import { Plus, HardHat, Edit2, Trash2, X, Users, Package } from 'lucide-react';
import { usePermissions } from '../hooks/usePermissions';
import { useAuth } from '../contexts/AuthContext';

export default function Installations() {
  const { canDelete } = usePermissions();
  const { demoMode } = useAuth();
  const [installations, setInstallations] = useState<Installation[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [assets, setAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Installation | null>(null);
  const [formData, setFormData] = useState({
    client_id: '',
    title: '',
    description: '',
    location: '',
    start_date: '',
    end_date: '',
    status: 'planning' as 'planning' | 'in_progress' | 'completed' | 'cancelled',
    team_leader: '',
    team_members: [] as string[],
    asset_ids: [] as string[],
  });
  const [newTeamMember, setNewTeamMember] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      if (demoMode) {
        setInstallations(mockInstallations);
        setClients(mockClients);
        setAssets(mockAssets);
        setLoading(false);
        return;
      }
      const [installationsData, clientsData, assetsData] = await Promise.all([
        supabase.from('installations').select('*').order('start_date', { ascending: false }),
        supabase.from('clients').select('*'),
        supabase.from('assets').select('*'),
      ]);

      setInstallations(installationsData.data || []);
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
      const data = { ...formData, end_date: formData.end_date || null };

      if (editing) {
        await supabase.from('installations').update(data).eq('id', editing.id);
      } else {
        await supabase.from('installations').insert([data]);
      }

      setShowModal(false);
      setEditing(null);
      loadData();
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Eliminar este montaje?')) return;
    await supabase.from('installations').delete().eq('id', id);
    loadData();
  };

  const statusColors = {
    planning: 'bg-blue-100 text-blue-700',
    in_progress: 'bg-amber-100 text-amber-700',
    completed: 'bg-emerald-100 text-emerald-700',
    cancelled: 'bg-slate-100 text-slate-700',
  };

  if (loading) return <div className="flex justify-center p-12"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div></div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Montajes</h1>
          <p className="text-slate-600 mt-1">Gestiona proyectos de montaje</p>
        </div>
        <button
          onClick={() => { setEditing(null); setShowModal(true); }}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
        >
          <Plus className="w-5 h-5" />
          Agregar Montaje
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {installations.map((inst) => (
          <div key={inst.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex justify-between mb-4">
              <div className="flex items-start gap-3 flex-1">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <HardHat className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">{inst.title}</h3>
                  <p className="text-sm text-slate-600">{clients.find(c => c.id === inst.client_id)?.name}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => { setEditing(inst); setFormData({
                  client_id: inst.client_id,
                  title: inst.title,
                  description: inst.description,
                  location: inst.location,
                  start_date: inst.start_date,
                  end_date: inst.end_date || '',
                  status: inst.status,
                  team_leader: inst.team_leader,
                  team_members: inst.team_members || [],
                  asset_ids: inst.asset_ids || [],
                }); setShowModal(true); }} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"><Edit2 className="w-4 h-4" /></button>
                {canDelete('installations') && <button onClick={() => handleDelete(inst.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg"><Trash2 className="w-4 h-4" /></button>}
              </div>
            </div>
            <p className="text-sm text-slate-600 mb-3">{inst.description}</p>
            <div className="space-y-1 text-sm text-slate-600 mb-3">
              <p>Ubicación: {inst.location}</p>
              <p>Inicio: {new Date(inst.start_date).toLocaleDateString()}</p>
              {inst.end_date && <p>Fin: {new Date(inst.end_date).toLocaleDateString()}</p>}
              <p>Líder: {inst.team_leader}</p>
              {inst.team_members && inst.team_members.length > 0 && (
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  <span>Equipo: {inst.team_members.join(', ')}</span>
                </div>
              )}
              {inst.asset_ids && inst.asset_ids.length > 0 && (
                <div className="flex items-center gap-2">
                  <Package className="w-4 h-4" />
                  <span>Activos: {inst.asset_ids.length} equipos</span>
                </div>
              )}
            </div>
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[inst.status]}`}>{inst.status === 'planning' ? 'Planificación' : inst.status === 'in_progress' ? 'En Progreso' : inst.status === 'completed' ? 'Completado' : 'Cancelado'}</span>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between p-6 border-b">
              <h2 className="text-xl font-semibold">{editing ? 'Editar' : 'Agregar'} Montaje</h2>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-slate-100 rounded-lg"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Cliente</label>
                <select value={formData.client_id} onChange={(e) => setFormData({ ...formData, client_id: e.target.value })} className="w-full px-3 py-2 border rounded-lg" required>
                  <option value="">Seleccionar cliente</option>
                  {clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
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
                <label className="block text-sm font-medium mb-1">Ubicación</label>
                <input type="text" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} className="w-full px-3 py-2 border rounded-lg" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Líder del Equipo</label>
                <input type="text" value={formData.team_leader} onChange={(e) => setFormData({ ...formData, team_leader: e.target.value })} className="w-full px-3 py-2 border rounded-lg" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Fecha de Inicio</label>
                <input type="date" value={formData.start_date} onChange={(e) => setFormData({ ...formData, start_date: e.target.value })} className="w-full px-3 py-2 border rounded-lg" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Fecha de Fin</label>
                <input type="date" value={formData.end_date} onChange={(e) => setFormData({ ...formData, end_date: e.target.value })} className="w-full px-3 py-2 border rounded-lg" />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Miembros del Equipo</label>
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newTeamMember}
                      onChange={(e) => setNewTeamMember(e.target.value)}
                      placeholder="Agregar miembro"
                      className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (newTeamMember.trim()) {
                          setFormData({
                            ...formData,
                            team_members: [...formData.team_members, newTeamMember.trim()]
                          });
                          setNewTeamMember('');
                        }
                      }}
                      className="px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
                    >
                      Agregar
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.team_members.map((member, index) => (
                      <span key={index} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full flex items-center gap-1">
                        {member}
                        <button
                          type="button"
                          onClick={() => setFormData({
                            ...formData,
                            team_members: formData.team_members.filter((_, i) => i !== index)
                          })}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Activos</label>
                <div className="space-y-2 max-h-32 overflow-y-auto border border-slate-200 rounded-lg p-2">
                  {assets.map((asset) => (
                    <label key={asset.id} className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={formData.asset_ids.includes(asset.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setFormData({
                              ...formData,
                              asset_ids: [...formData.asset_ids, asset.id]
                            });
                          } else {
                            setFormData({
                              ...formData,
                              asset_ids: formData.asset_ids.filter(id => id !== asset.id)
                            });
                          }
                        }}
                        className="rounded border-slate-300"
                      />
                      <span>{asset.name} ({asset.serial_number})</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Estado</label>
                <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value as any })} className="w-full px-3 py-2 border rounded-lg">
                  <option value="planning">Planificación</option>
                  <option value="in_progress">En Progreso</option>
                  <option value="completed">Completado</option>
                  <option value="cancelled">Cancelado</option>
                </select>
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

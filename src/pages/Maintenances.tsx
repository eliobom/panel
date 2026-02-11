import { useEffect, useState } from 'react';
import { supabase, Maintenance, Asset } from '../lib/supabase';
import { mockMaintenances, mockAssets } from '../lib/mockData';
import { Plus, Search, Edit2, Trash2, X, Wrench, Calendar, User, Award } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function Maintenances() {
  const { profile, demoMode } = useAuth();
  const [maintenances, setMaintenances] = useState<Maintenance[]>([]);
  const [assets, setAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingMaintenance, setEditingMaintenance] = useState<Maintenance | null>(null);
  const [formData, setFormData] = useState({
    asset_id: '',
    title: '',
    description: '',
    scheduled_date: '',
    completed_date: '',
    status: 'pending' as 'pending' | 'in_progress' | 'completed' | 'cancelled',
    technician: '',
    next_calibration: '',
    certifications: [] as string[],
  });
  const [newCertification, setNewCertification] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      if (demoMode) {
        setMaintenances(mockMaintenances);
        setAssets(mockAssets);
        setLoading(false);
        return;
      }
      const [maintenancesData, assetsData] = await Promise.all([
        supabase.from('maintenances').select('*').order('scheduled_date', { ascending: false }),
        supabase.from('assets').select('*'),
      ]);

      if (maintenancesData.error) throw maintenancesData.error;
      if (assetsData.error) throw assetsData.error;

      setMaintenances(maintenancesData.data || []);
      setAssets(assetsData.data || []);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const data = {
        ...formData,
        completed_date: formData.completed_date || null,
      };

      if (editingMaintenance) {
        const { error } = await supabase
          .from('maintenances')
          .update({ ...data, updated_at: new Date().toISOString() })
          .eq('id', editingMaintenance.id);

        if (error) throw error;
      } else {
        const { error } = await supabase.from('maintenances').insert([data]);

        if (error) throw error;
      }

      setShowModal(false);
      setEditingMaintenance(null);
      resetForm();
      loadData();
    } catch (error) {
      console.error('Error saving maintenance:', error);
    }
  };

  const handleEdit = (maintenance: Maintenance) => {
    setEditingMaintenance(maintenance);
    setFormData({
      asset_id: maintenance.asset_id,
      title: maintenance.title,
      description: maintenance.description,
      scheduled_date: maintenance.scheduled_date,
      completed_date: maintenance.completed_date || '',
      status: maintenance.status,
      technician: maintenance.technician,
      next_calibration: maintenance.next_calibration || '',
      certifications: maintenance.certifications || [],
    });
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de que deseas eliminar este mantenimiento?')) return;

    try {
      const { error } = await supabase.from('maintenances').delete().eq('id', id);
      if (error) throw error;
      loadData();
    } catch (error) {
      console.error('Error deleting maintenance:', error);
    }
  };

  const resetForm = () => {
    setFormData({
      asset_id: '',
      title: '',
      description: '',
      scheduled_date: '',
      completed_date: '',
      status: 'pending',
      technician: '',
      next_calibration: '',
      certifications: [],
    });
  };

  const getAssetName = (assetId: string) => {
    return assets.find((a) => a.id === assetId)?.name || 'Desconocido';
  };

  const filteredMaintenances = maintenances.filter(
    (maintenance) =>
      maintenance.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      maintenance.technician.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-700',
    in_progress: 'bg-blue-100 text-blue-700',
    completed: 'bg-emerald-100 text-emerald-700',
    cancelled: 'bg-slate-100 text-slate-700',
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
          <h1 className="text-3xl font-bold text-slate-900">Mantenimientos</h1>
          <p className="text-slate-600 mt-1">Seguimiento y gestión de tareas de mantenimiento</p>
        </div>
        <button
          onClick={() => {
            setEditingMaintenance(null);
            resetForm();
            setShowModal(true);
          }}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
        >
          <Plus className="w-5 h-5" />
          Agregar Mantenimiento
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar mantenimientos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredMaintenances.map((maintenance) => (
          <div key={maintenance.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-3 flex-1">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Wrench className="w-5 h-5 text-purple-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-slate-900">{maintenance.title}</h3>
                  <p className="text-sm text-slate-600 mt-1">{getAssetName(maintenance.asset_id)}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(maintenance)}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                {profile?.role === 'superadmin' && (
                  <button
                    onClick={() => handleDelete(maintenance.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            <p className="text-sm text-slate-600 mb-4">{maintenance.description}</p>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Calendar className="w-4 h-4" />
                <span>Programado: {new Date(maintenance.scheduled_date).toLocaleDateString()}</span>
              </div>
              {maintenance.completed_date && (
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Calendar className="w-4 h-4" />
                  <span>Completado: {new Date(maintenance.completed_date).toLocaleDateString()}</span>
                </div>
              )}
              {maintenance.next_calibration && (
                <div className="flex items-center gap-2 text-sm text-amber-600">
                  <Calendar className="w-4 h-4" />
                  <span>Próxima Calibración: {new Date(maintenance.next_calibration).toLocaleDateString()}</span>
                </div>
              )}
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <User className="w-4 h-4" />
                <span>{maintenance.technician}</span>
              </div>
              {maintenance.certifications && maintenance.certifications.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {maintenance.certifications.map((cert, index) => (
                    <span key={index} className="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs rounded-full">
                      {cert}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-4 pt-4 border-t border-slate-200">
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[maintenance.status]}`}>
                {maintenance.status.replace('_', ' ')}
              </span>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-slate-200">
              <h2 className="text-xl font-semibold text-slate-900">
                {editingMaintenance ? 'Editar Mantenimiento' : 'Agregar Nuevo Mantenimiento'}
              </h2>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-slate-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Activo</label>
                <select
                  value={formData.asset_id}
                  onChange={(e) => setFormData({ ...formData, asset_id: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Seleccionar un activo</option>
                  {assets.map((asset) => (
                    <option key={asset.id} value={asset.id}>
                      {asset.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Título</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Descripción</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Técnico</label>
                <input
                  type="text"
                  value={formData.technician}
                  onChange={(e) => setFormData({ ...formData, technician: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Fecha Programada</label>
                <input
                  type="date"
                  value={formData.scheduled_date}
                  onChange={(e) => setFormData({ ...formData, scheduled_date: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Fecha de Completado</label>
                <input
                  type="date"
                  value={formData.completed_date}
                  onChange={(e) => setFormData({ ...formData, completed_date: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Próxima Calibración</label>
                <input
                  type="date"
                  value={formData.next_calibration}
                  onChange={(e) => setFormData({ ...formData, next_calibration: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Certificaciones</label>
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newCertification}
                      onChange={(e) => setNewCertification(e.target.value)}
                      placeholder="Agregar certificación"
                      className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (newCertification.trim()) {
                          setFormData({
                            ...formData,
                            certifications: [...formData.certifications, newCertification.trim()]
                          });
                          setNewCertification('');
                        }
                      }}
                      className="px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg"
                    >
                      Agregar
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.certifications.map((cert, index) => (
                      <span key={index} className="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs rounded-full flex items-center gap-1">
                        {cert}
                        <button
                          type="button"
                          onClick={() => setFormData({
                            ...formData,
                            certifications: formData.certifications.filter((_, i) => i !== index)
                          })}
                          className="text-emerald-600 hover:text-emerald-800"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Estado</label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      status: e.target.value as 'pending' | 'in_progress' | 'completed' | 'cancelled',
                    })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="pending">Pendiente</option>
                  <option value="in_progress">En Progreso</option>
                  <option value="completed">Completado</option>
                  <option value="cancelled">Cancelado</option>
                </select>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50"
                >
                  Cancelar
                </button>
                <button type="submit" className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg">
                  {editingMaintenance ? 'Actualizar' : 'Crear'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

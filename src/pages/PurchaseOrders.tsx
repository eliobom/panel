import { useEffect, useState } from 'react';
import { supabase, PurchaseOrder } from '../lib/supabase';
import { mockPurchaseOrders } from '../lib/mockData';
import { Plus, ShoppingCart, Edit2, Trash2, X, DollarSign, Download } from 'lucide-react';
import { usePermissions } from '../hooks/usePermissions';
import { useAuth } from '../contexts/AuthContext';
import { generatePurchaseOrderPDF } from '../utils/pdfGenerator';

export default function PurchaseOrders() {
  const { canDelete } = usePermissions();
  const { demoMode } = useAuth();
  const [orders, setOrders] = useState<PurchaseOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<PurchaseOrder | null>(null);
  const [formData, setFormData] = useState({
    order_number: '',
    supplier: '',
    total_amount: 0,
    status: 'draft' as 'draft' | 'pending' | 'approved' | 'received' | 'cancelled',
    order_date: '',
    delivery_date: '',
  });

  const handleDownloadPDF = async (order: PurchaseOrder) => {
    try {
      await generatePurchaseOrderPDF(order);
    } catch (error) {
      console.error('Error generating PDF:', error);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      if (demoMode) {
        setOrders(mockPurchaseOrders);
        setLoading(false);
        return;
      }
      const { data } = await supabase.from('purchase_orders').select('*').order('order_date', { ascending: false });
      setOrders(data || []);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const data = { ...formData, items: [], delivery_date: formData.delivery_date || null };

      if (editing) {
        await supabase.from('purchase_orders').update(data).eq('id', editing.id);
      } else {
        await supabase.from('purchase_orders').insert([data]);
      }

      setShowModal(false);
      setEditing(null);
      loadOrders();
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Eliminar esta orden de compra?')) return;
    await supabase.from('purchase_orders').delete().eq('id', id);
    loadOrders();
  };

  const statusColors = {
    draft: 'bg-slate-100 text-slate-700',
    pending: 'bg-blue-100 text-blue-700',
    approved: 'bg-emerald-100 text-emerald-700',
    received: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700',
  };

  if (loading) return <div className="flex justify-center p-12"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div></div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Órdenes de Compra</h1>
          <p className="text-slate-600 mt-1">Gestiona compras y pedidos</p>
        </div>
        <button
          onClick={() => { setEditing(null); setShowModal(true); }}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
        >
          <Plus className="w-5 h-5" />
          Crear Orden
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Orden #</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Proveedor</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Monto</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Fecha de Orden</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Estado</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                        <ShoppingCart className="w-4 h-4 text-blue-600" />
                      </div>
                      <span className="font-mono text-sm">{order.order_number}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-900">{order.supplier}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1 text-sm font-semibold text-slate-900">
                      <DollarSign className="w-4 h-4" />
                      {order.total_amount.toLocaleString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{new Date(order.order_date).toLocaleDateString()}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[order.status]}`}>
                      {order.status === 'draft' ? 'Borrador' : order.status === 'pending' ? 'Pendiente' : order.status === 'approved' ? 'Aprobado' : order.status === 'received' ? 'Recibido' : 'Cancelado'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => handleDownloadPDF(order)} className="text-green-600 hover:text-green-900 mr-3" title="Descargar PDF">
                      <Download className="w-4 h-4" />
                    </button>
                    <button onClick={() => { setEditing(order); setFormData({
                      order_number: order.order_number,
                      supplier: order.supplier,
                      total_amount: order.total_amount,
                      status: order.status,
                      order_date: order.order_date,
                      delivery_date: order.delivery_date || '',
                    }); setShowModal(true); }} className="text-blue-600 hover:text-blue-900 mr-3"><Edit2 className="w-4 h-4" /></button>
                    {canDelete('purchase_orders') && <button onClick={() => handleDelete(order.id)} className="text-red-600 hover:text-red-900"><Trash2 className="w-4 h-4" /></button>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
            <div className="flex justify-between p-6 border-b">
              <h2 className="text-xl font-semibold">{editing ? 'Editar' : 'Crear'} Orden de Compra</h2>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-slate-100 rounded-lg"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Número de Orden</label>
                <input type="text" value={formData.order_number} onChange={(e) => setFormData({ ...formData, order_number: e.target.value })} className="w-full px-3 py-2 border rounded-lg" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Proveedor</label>
                <input type="text" value={formData.supplier} onChange={(e) => setFormData({ ...formData, supplier: e.target.value })} className="w-full px-3 py-2 border rounded-lg" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Monto Total</label>
                <input type="number" step="0.01" value={formData.total_amount} onChange={(e) => setFormData({ ...formData, total_amount: parseFloat(e.target.value) })} className="w-full px-3 py-2 border rounded-lg" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Fecha de Orden</label>
                <input type="date" value={formData.order_date} onChange={(e) => setFormData({ ...formData, order_date: e.target.value })} className="w-full px-3 py-2 border rounded-lg" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Fecha de Entrega</label>
                <input type="date" value={formData.delivery_date} onChange={(e) => setFormData({ ...formData, delivery_date: e.target.value })} className="w-full px-3 py-2 border rounded-lg" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Estado</label>
                <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value as any })} className="w-full px-3 py-2 border rounded-lg">
                  <option value="draft">Borrador</option>
                  <option value="pending">Pendiente</option>
                  <option value="approved">Aprobado</option>
                  <option value="received">Recibido</option>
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

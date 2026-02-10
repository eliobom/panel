import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Equipment } from '../../types';
import { colors, typography, spacing, borders } from '../../theme/colors';
import './GeneralHomeScreen.css';

const GeneralHomeScreen: React.FC = () => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000); // Update every minute

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    loadEquipment();
  }, []);

  const loadEquipment = async () => {
    // Mock data for demonstration
    const mockEquipment: Equipment[] = [
      {
        id: '1',
        name: 'Calibrador de Proceso',
        model: '7010S-1 224',
        type: 'Documentador de procesos',
        status: 'available',
        imageUrl: 'https://via.placeholder.com/80x80/007AFF/FFFFFF?text=EQ1',
      },
      {
        id: '2',
        name: 'Medidor de Aislamiento',
        model: '724',
        type: 'Monitoreo Condiciones',
        status: 'in_certification',
        imageUrl: 'https://via.placeholder.com/80x80/FF9500/FFFFFF?text=EQ2',
      },
      {
        id: '3',
        name: 'Medidor Eléctrico',
        model: '456-BASIC-F1',
        type: 'Monitoreo Eléctrica',
        status: 'active',
        imageUrl: 'https://via.placeholder.com/80x80/34C759/FFFFFF?text=EQ3',
      },
      {
        id: '4',
        name: 'Analizador de Vibraciones',
        model: 'VIB-2000',
        type: 'Análisis Predictivo',
        status: 'available',
        imageUrl: 'https://via.placeholder.com/80x80/007AFF/FFFFFF?text=EQ4',
      },
      {
        id: '5',
        name: 'Termógrafo Infrarrojo',
        model: 'TIR-500',
        type: 'Inspección Térmica',
        status: 'maintenance',
        imageUrl: 'https://via.placeholder.com/80x80/FF3B30/FFFFFF?text=EQ5',
      },
    ];

    setEquipment(mockEquipment);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadEquipment();
    setRefreshing(false);
  };

  const getStatusColor = (status: Equipment['status']) => {
    switch (status) {
      case 'available':
        return colors.status.success;
      case 'in_certification':
        return colors.status.warning;
      case 'active':
        return colors.status.info;
      case 'maintenance':
        return colors.status.error;
      default:
        return colors.status.neutral;
    }
  };

  const getStatusText = (status: Equipment['status']) => {
    switch (status) {
      case 'available':
        return 'Disponible';
      case 'in_certification':
        return 'En Certificación';
      case 'active':
        return 'Activo';
      case 'maintenance':
        return 'En Mantenimiento';
      default:
        return 'Desconocido';
    }
  };

  const filteredEquipment = equipment.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderEquipmentItem = ({ item }: { item: Equipment }) => (
    <div className="equipment-card">
      <img src={item.imageUrl} alt={item.name} className="equipment-image" />
      <div className="equipment-info">
        <div className="equipment-name">{item.name}</div>
        <div className="equipment-model">{item.model}</div>
        <div className="equipment-type">{item.type}</div>
        <div className="status-container">
          <div className={`status-dot status-${item.status}`}></div>
          <div className={`status-text status-${item.status}`}>
            {getStatusText(item.status)}
          </div>
        </div>
      </div>
    </div>
  );

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('es-ES', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    });
  };

  return (
    <div className="container">
      <div className="scroll-view">
        {/* Header */}
        <div className="header">
          <div className="header-top">
            <div>
              <div className="time-text">{formatTime(currentTime)}</div>
              <div className="greeting-text">
                Hola, {user?.name || 'Usuario'}
              </div>
            </div>
            <div className="profile-button">
              <div className="profile-icon-text">
                {user?.name?.charAt(0).toUpperCase() || 'U'}
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="search-container">
            <input
              type="text"
              className="search-input"
              placeholder="Buscar equipo..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Equipment List */}
        <div className="content">
          <div className="section-title">Equipos Disponibles</div>
          <div className="equipment-list">
            {filteredEquipment.map((item) => renderEquipmentItem({ item }))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GeneralHomeScreen;

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../contexts/AuthContext';
import { LineChart, BarChart, PieChart } from 'react-native-chart-kit';
import { Equipment, Ticket, Maintenance } from '../../types';

const { width: screenWidth } = Dimensions.get('window');

const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalEquipment: 0,
    activeEquipment: 0,
    maintenanceEquipment: 0,
    availableEquipment: 0,
    openTickets: 0,
    pendingMaintenance: 0,
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    // Mock data for demonstration
    setStats({
      totalEquipment: 45,
      activeEquipment: 28,
      maintenanceEquipment: 8,
      availableEquipment: 9,
      openTickets: 12,
      pendingMaintenance: 5,
    });
  };

  const equipmentStatusData = {
    labels: ['Activos', 'Mantenimiento', 'Disponibles'],
    datasets: [{
      data: [stats.activeEquipment, stats.maintenanceEquipment, stats.availableEquipment],
      colors: [
        (opacity = 1) => `rgba(0, 122, 255, ${opacity})`,
        (opacity = 1) => `rgba(255, 149, 0, ${opacity})`,
        (opacity = 1) => `rgba(52, 199, 89, ${opacity})`,
      ],
    }],
  };

  const monthlyTrendData = {
    labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
    datasets: [{
      data: [12, 15, 18, 22, 25, 28],
      color: (opacity = 1) => `rgba(0, 122, 255, ${opacity})`,
      strokeWidth: 2,
    }],
  };

  const ticketPriorityData = {
    labels: ['Altas', 'Medias', 'Bajas'],
    datasets: [{
      data: [3, 7, 2],
      colors: [
        (opacity = 1) => `rgba(255, 59, 48, ${opacity})`,
        (opacity = 1) => `rgba(255, 149, 0, ${opacity})`,
        (opacity = 1) => `rgba(52, 199, 89, ${opacity})`,
      ],
    }],
  };

  const StatCard = ({ title, value, color, subtitle }: any) => (
    <TouchableOpacity style={styles.statCard}>
      <View style={[styles.statIndicator, { backgroundColor: color }]} />
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statTitle}>{title}</Text>
      {subtitle && <Text style={styles.statSubtitle}>{subtitle}</Text>}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Dashboard</Text>
          <Text style={styles.headerSubtitle}>
            Vista general de operaciones
          </Text>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <StatCard
            title="Total Equipos"
            value={stats.totalEquipment}
            color="#007AFF"
            subtitle="En inventario"
          />
          <StatCard
            title="Tickets Abiertos"
            value={stats.openTickets}
            color="#FF3B30"
            subtitle="Por resolver"
          />
          <StatCard
            title="Mantenimientos"
            value={stats.pendingMaintenance}
            color="#FF9500"
            subtitle="Pendientes"
          />
          <StatCard
            title="Disponibles"
            value={stats.availableEquipment}
            color="#34C759"
            subtitle="Para asignar"
          />
        </View>

        {/* Charts Section */}
        <View style={styles.chartsSection}>
          {/* Equipment Status Pie Chart */}
          <View style={styles.chartContainer}>
            <Text style={styles.chartTitle}>Estado de Equipos</Text>
            <PieChart
              data={equipmentStatusData}
              width={screenWidth - 40}
              height={200}
              chartConfig={{
                color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
              }}
              accessor="data"
              backgroundColor="transparent"
              paddingLeft="15"
              center={[10, 10]}
              absolute
            />
          </View>

          {/* Monthly Trend Line Chart */}
          <View style={styles.chartContainer}>
            <Text style={styles.chartTitle}>Tendencia Mensual</Text>
            <LineChart
              data={monthlyTrendData}
              width={screenWidth - 40}
              height={220}
              chartConfig={{
                backgroundColor: '#ffffff',
                backgroundGradientFrom: '#ffffff',
                backgroundGradientTo: '#ffffff',
                decimalPlaces: 0,
                color: (opacity = 1) => `rgba(0, 122, 255, ${opacity})`,
                labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                style: {
                  borderRadius: 16,
                },
                propsForDots: {
                  r: '6',
                  strokeWidth: '2',
                  stroke: '#007AFF',
                },
              }}
              bezier
              style={styles.chart}
            />
          </View>

          {/* Ticket Priority Bar Chart */}
          <View style={styles.chartContainer}>
            <Text style={styles.chartTitle}>Tickets por Prioridad</Text>
            <BarChart
              data={ticketPriorityData}
              width={screenWidth - 40}
              height={200}
              chartConfig={{
                backgroundColor: '#ffffff',
                backgroundGradientFrom: '#ffffff',
                backgroundGradientTo: '#ffffff',
                decimalPlaces: 0,
                color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                style: {
                  borderRadius: 16,
                },
              }}
              style={styles.chart}
            />
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActionsSection}>
          <Text style={styles.sectionTitle}>Acciones Rápidas</Text>
          <View style={styles.quickActionsGrid}>
            <TouchableOpacity style={styles.quickActionButton}>
              <Text style={styles.quickActionIcon}>📋</Text>
              <Text style={styles.quickActionText}>Crear Ticket</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickActionButton}>
              <Text style={styles.quickActionIcon}>🔧</Text>
              <Text style={styles.quickActionText}>Programar Mantenimiento</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickActionButton}>
              <Text style={styles.quickActionIcon}>📦</Text>
              <Text style={styles.quickActionText}>Asignar Equipo</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickActionButton}>
              <Text style={styles.quickActionIcon}>📊</Text>
              <Text style={styles.quickActionText}>Ver Reportes</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    paddingTop: 20,
    paddingBottom: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#333',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statCard: {
    width: '48%',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  statIndicator: {
    width: 4,
    height: 40,
    borderRadius: 2,
    marginBottom: 12,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
    marginBottom: 4,
  },
  statTitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  statSubtitle: {
    fontSize: 12,
    color: '#8E8E93',
  },
  chartsSection: {
    marginBottom: 24,
  },
  chartContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  quickActionsSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickActionButton: {
    width: '48%',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  quickActionIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  quickActionText: {
    fontSize: 12,
    color: '#333',
    textAlign: 'center',
    fontWeight: '500',
  },
});

export default AdminDashboard;

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Linking,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const CompanyInfoScreen: React.FC = () => {
  const companyInfo = {
    name: 'Equipos Industriales S.A.',
    description: 'Líderes en la venta, alquiler y mantenimiento de equipos industriales de alta precisión. Con más de 20 años de experiencia en el mercado, ofrecemos soluciones integrales para la industria.',
    mission: 'Proporcionar equipos de la más alta calidad y servicios excepcionales para optimizar las operaciones industriales de nuestros clientes.',
    vision: 'Ser la empresa líder en soluciones de equipos industriales, reconocida por nuestra excelencia y compromiso con la innovación.',
    values: [
      'Calidad y Excelencia',
      'Integridad y Confianza',
      'Innovación Tecnológica',
      'Compromiso con el Cliente',
      'Sostenibilidad Ambiental',
    ],
    contact: {
      email: 'info@equiposindustriales.com',
      phone: '+1 234 567 8900',
      whatsapp: '+1 234 567 8900',
      address: '1234 Industrial Ave, Ciudad, País',
    },
  };

  const handleContactPress = (type: string, value: string) => {
    switch (type) {
      case 'email':
        Linking.openURL(`mailto:${value}`);
        break;
      case 'phone':
        Linking.openURL(`tel:${value}`);
        break;
      case 'whatsapp':
        Linking.openURL(`https://wa.me/${value.replace(/[^0-9]/g, '')}`);
        break;
      case 'address':
        Linking.openURL(`https://maps.google.com/?q=${encodeURIComponent(value)}`);
        break;
      default:
        break;
    }
  };

  const ContactButton = ({ type, value, icon, label }: any) => (
    <TouchableOpacity
      style={styles.contactButton}
      onPress={() => handleContactPress(type, value)}
    >
      <Text style={styles.contactIcon}>{icon}</Text>
      <Text style={styles.contactLabel}>{label}</Text>
      <Text style={styles.contactValue}>{value}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Company Header */}
        <View style={styles.header}>
          <Text style={styles.companyName}>{companyInfo.name}</Text>
          <Text style={styles.companyDescription}>{companyInfo.description}</Text>
        </View>

        {/* Mission & Vision */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Nuestra Misión</Text>
          <Text style={styles.sectionText}>{companyInfo.mission}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Nuestra Visión</Text>
          <Text style={styles.sectionText}>{companyInfo.vision}</Text>
        </View>

        {/* Values */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Nuestros Valores</Text>
          {companyInfo.values.map((value, index) => (
            <View key={index} style={styles.valueItem}>
              <Text style={styles.valueBullet}>•</Text>
              <Text style={styles.valueText}>{value}</Text>
            </View>
          ))}
        </View>

        {/* Contact Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contacto</Text>
          
          <ContactButton
            type="email"
            value={companyInfo.contact.email}
            icon="📧"
            label="Email"
          />
          
          <ContactButton
            type="phone"
            value={companyInfo.contact.phone}
            icon="📞"
            label="Teléfono"
          />
          
          <ContactButton
            type="whatsapp"
            value={companyInfo.contact.whatsapp}
            icon="💬"
            label="WhatsApp"
          />
          
          <ContactButton
            type="address"
            value={companyInfo.contact.address}
            icon="📍"
            label="Dirección"
          />
        </View>

        {/* Services Preview */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Nuestros Servicios</Text>
          <View style={styles.servicesGrid}>
            <View style={styles.serviceCard}>
              <Text style={styles.serviceIcon}>🛒</Text>
              <Text style={styles.serviceTitle}>Venta</Text>
              <Text style={styles.serviceDescription}>Equipos nuevos y usados</Text>
            </View>
            <View style={styles.serviceCard}>
              <Text style={styles.serviceIcon}>🔄</Text>
              <Text style={styles.serviceTitle}>Alquiler</Text>
              <Text style={styles.serviceDescription}>Flexibilidad y conveniencia</Text>
            </View>
            <View style={styles.serviceCard}>
              <Text style={styles.serviceIcon}>🔧</Text>
              <Text style={styles.serviceTitle}>Mantenimiento</Text>
              <Text style={styles.serviceDescription}>Servicio técnico especializado</Text>
            </View>
            <View style={styles.serviceCard}>
              <Text style={styles.serviceIcon}>📊</Text>
              <Text style={styles.serviceTitle}>Calibración</Text>
              <Text style={styles.serviceDescription}>Precisión garantizada</Text>
            </View>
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
  companyName: {
    fontSize: 28,
    fontWeight: '700',
    color: '#333',
    marginBottom: 12,
  },
  companyDescription: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
  section: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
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
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  sectionText: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
  valueItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  valueBullet: {
    fontSize: 16,
    color: '#007AFF',
    marginRight: 8,
    marginTop: 4,
  },
  valueText: {
    flex: 1,
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
  contactButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#f8f8f8',
    marginBottom: 8,
  },
  contactIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  contactLabel: {
    fontSize: 14,
    color: '#8E8E93',
    width: 80,
  },
  contactValue: {
    flex: 1,
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '500',
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  serviceCard: {
    width: '48%',
    backgroundColor: '#f8f8f8',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  serviceIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  serviceTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  serviceDescription: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
});

export default CompanyInfoScreen;

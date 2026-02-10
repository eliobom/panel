import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useAuth } from '../contexts/AuthContext';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

// Auth screens
import LoginScreen from '../screens/auth/LoginScreen';

// General user screens
import GeneralHomeScreen from '../screens/general/GeneralHomeScreen';
import CompanyInfoScreen from '../screens/general/CompanyInfoScreen';
import SuccessCasesScreen from '../screens/general/SuccessCasesScreen';
import ClientsScreen from '../screens/general/ClientsScreen';
import EquipmentListScreen from '../screens/general/EquipmentListScreen';

// Admin screens
import AdminDashboard from '../screens/admin/AdminDashboard';
import AdminAssetsScreen from '../screens/admin/AdminAssetsScreen';
import AdminMaintenanceScreen from '../screens/admin/AdminMaintenanceScreen';
import AdminInstallationsScreen from '../screens/admin/AdminInstallationsScreen';
import AdminOrdersScreen from '../screens/admin/AdminOrdersScreen';
import AdminTicketsScreen from '../screens/admin/AdminTicketsScreen';

// Technician screens
import TechnicianAssetsScreen from '../screens/technician/TechnicianAssetsScreen';
import TechnicianTicketsScreen from '../screens/technician/TechnicianTicketsScreen';
import TechnicianStatusScreen from '../screens/technician/TechnicianStatusScreen';

// Common screens
import ProfileScreen from '../screens/ProfileScreen';
import TicketDetailScreen from '../screens/TicketDetailScreen';
import CreateTicketScreen from '../screens/CreateTicketScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const GeneralTabs = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      tabBarIcon: ({ focused, color, size }) => {
        let iconName: keyof typeof Ionicons.glyphMap;

        if (route.name === 'Home') {
          iconName = focused ? 'home' : 'home-outline';
        } else if (route.name === 'Profile') {
          iconName = focused ? 'person' : 'person-outline';
        } else if (route.name === 'Contact') {
          iconName = focused ? 'chatbubble' : 'chatbubble-outline';
        } else {
          iconName = 'help-outline';
        }

        return <Ionicons name={iconName} size={size} color={color} />;
      },
      tabBarActiveTintColor: colors.primary,
      tabBarInactiveTintColor: colors.text.quaternary,
      headerShown: false,
      tabBarStyle: {
        backgroundColor: colors.surface,
        borderTopColor: colors.surfaceBorder,
        borderTopWidth: 1,
        paddingBottom: 8,
        paddingTop: 8,
        height: 80,
        ...colors.shadow.medium,
      },
    })}
  >
    <Tab.Screen name="Home" component={GeneralHomeScreen} />
    <Tab.Screen name="Profile" component={ProfileScreen} />
    <Tab.Screen name="Contact" component={CompanyInfoScreen} />
  </Tab.Navigator>
);

const AdminTabs = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      tabBarIcon: ({ focused, color, size }) => {
        let iconName: keyof typeof Ionicons.glyphMap;

        if (route.name === 'Dashboard') {
          iconName = focused ? 'stats-chart' : 'stats-chart-outline';
        } else if (route.name === 'Assets') {
          iconName = focused ? 'settings' : 'settings-outline';
        } else if (route.name === 'Maintenance') {
          iconName = focused ? 'time' : 'time-outline';
        } else if (route.name === 'Installations') {
          iconName = focused ? 'location' : 'location-outline';
        } else if (route.name === 'Orders') {
          iconName = focused ? 'document-text' : 'document-text-outline';
        } else if (route.name === 'Tickets') {
          iconName = focused ? 'help-circle' : 'help-circle-outline';
        } else if (route.name === 'Profile') {
          iconName = focused ? 'person' : 'person-outline';
        } else {
          iconName = 'help-outline';
        }

        return <Ionicons name={iconName} size={size} color={color} />;
      },
      tabBarActiveTintColor: '#007AFF',
      tabBarInactiveTintColor: 'gray',
      headerShown: false,
      tabBarStyle: { display: 'flex' }
    })}
  >
    <Tab.Screen name="Dashboard" component={AdminDashboard} />
    <Tab.Screen name="Assets" component={AdminAssetsScreen} />
    <Tab.Screen name="Maintenance" component={AdminMaintenanceScreen} />
    <Tab.Screen name="Installations" component={AdminInstallationsScreen} />
    <Tab.Screen name="Orders" component={AdminOrdersScreen} />
    <Tab.Screen name="Tickets" component={AdminTicketsScreen} />
    <Tab.Screen name="Profile" component={ProfileScreen} />
  </Tab.Navigator>
);

const TechnicianTabs = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      tabBarIcon: ({ focused, color, size }) => {
        let iconName: keyof typeof Ionicons.glyphMap;

        if (route.name === 'Assets') {
          iconName = focused ? 'build' : 'build-outline';
        } else if (route.name === 'Tickets') {
          iconName = focused ? 'ticket' : 'ticket-outline';
        } else if (route.name === 'Status') {
          iconName = focused ? 'list' : 'list-outline';
        } else if (route.name === 'Profile') {
          iconName = focused ? 'person' : 'person-outline';
        } else {
          iconName = 'help-outline';
        }

        return <Ionicons name={iconName} size={size} color={color} />;
      },
      tabBarActiveTintColor: colors.primary,
      tabBarInactiveTintColor: colors.text.quaternary,
      headerShown: false,
      tabBarStyle: {
        backgroundColor: colors.surface,
        borderTopColor: colors.surfaceBorder,
        borderTopWidth: 1,
        paddingBottom: 8,
        paddingTop: 8,
        height: 80,
        ...colors.shadow.medium,
      },
    })}
  >
    <Tab.Screen name="Assets" component={TechnicianAssetsScreen} />
    <Tab.Screen name="Tickets" component={TechnicianTicketsScreen} />
    <Tab.Screen name="Status" component={TechnicianStatusScreen} />
    <Tab.Screen name="Profile" component={ProfileScreen} />
  </Tab.Navigator>
);

const AppNavigator = () => {
  const { user, userType, loading } = useAuth();

  if (loading) {
    return null; // Or a loading screen
  }

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {!user ? (
          <Stack.Screen 
            name="Login" 
            component={LoginScreen} 
            options={{ headerShown: false }}
          />
        ) : (
          <>
            {userType === 'general' && (
              <Stack.Screen 
                name="GeneralTabs" 
                component={GeneralTabs} 
                options={{ headerShown: false }}
              />
            )}
            {userType === 'admin' && (
              <Stack.Screen 
                name="AdminTabs" 
                component={AdminTabs} 
                options={{ headerShown: false }}
              />
            )}
            {userType === 'technician' && (
              <Stack.Screen 
                name="TechnicianTabs" 
                component={TechnicianTabs} 
                options={{ headerShown: false }}
              />
            )}
            <Stack.Screen 
              name="TicketDetail" 
              component={TicketDetailScreen}
              options={{ title: 'Detalle del Ticket' }}
            />
            <Stack.Screen 
              name="CreateTicket" 
              component={CreateTicketScreen}
              options={{ title: 'Crear Ticket' }}
            />
            <Stack.Screen 
              name="SuccessCases" 
              component={SuccessCasesScreen}
              options={{ title: 'Casos de Éxito' }}
            />
            <Stack.Screen 
              name="Clients" 
              component={ClientsScreen}
              options={{ title: 'Nuestros Clientes' }}
            />
            <Stack.Screen 
              name="EquipmentList" 
              component={EquipmentListScreen}
              options={{ title: 'Equipos Disponibles' }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Award, Calendar, Car, Clock, DollarSign, Home, LayoutDashboard, Package, Settings, Shield, Wrench } from 'lucide-react-native';
import React, { useContext } from 'react';
import { Text, View } from 'react-native';
import { COLORS } from '../constants/theme';
import { AuthContext } from '../context/AuthContext';

// Auth Screens
import { LoginScreen } from '../screens/auth/LoginScreen';
import { RegisterScreen } from '../screens/auth/RegisterScreen';

// Customer Screens
import { AddVehicleScreen } from '../screens/customer/AddVehicleScreen';
import { BookServiceScreen } from '../screens/customer/BookServiceScreen';
import { BookingDetailScreen } from '../screens/customer/BookingDetailScreen';
import { BookingsListScreen } from '../screens/customer/BookingsListScreen';
import { CustomerDashboard } from '../screens/customer/CustomerDashboard';
import { InvoicesScreen } from '../screens/customer/InvoicesScreen';
import { VehiclesScreen } from '../screens/customer/VehiclesScreen';

// Admin Screens
import { AdminBookingsScreen } from '../screens/admin/AdminBookingsScreen';
import { AdminCustomersScreen } from '../screens/admin/AdminCustomersScreen';
import { AdminDashboardScreen } from '../screens/admin/AdminDashboardScreen';
import { AdminFinanceScreen } from '../screens/admin/AdminFinanceScreen';
import { AdminRepairsScreen } from '../screens/admin/AdminRepairsScreen';
import { AdminServicesScreen } from '../screens/admin/AdminServicesScreen';
import { AdminSettingsScreen } from '../screens/admin/AdminSettingsScreen';
import { AdminSparePartsScreen } from '../screens/admin/AdminSparePartsScreen';
import { AdminSuppliersScreen } from '../screens/admin/AdminSuppliersScreen';
import { AdminVehiclesScreen } from '../screens/admin/AdminVehiclesScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// CUSTOMER BOTTOM TAB NAVIGATOR
const CustomerTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.accent,
        tabBarInactiveTintColor: COLORS.textMuted,
        tabBarStyle: {
          backgroundColor: COLORS.card,
          borderTopColor: COLORS.border,
          height: 60,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '700',
        },
      }}
    >
      <Tab.Screen
        name="CustomerDashboardTab"
        component={CustomerDashboard}
        options={{
          tabBarLabel: 'Beranda',
          tabBarIcon: ({ color, size }) => <Home size={size - 2} color={color} />,
        }}
      />
      <Tab.Screen
        name="BookServiceTab"
        component={BookServiceScreen}
        options={{
          tabBarLabel: 'Booking',
          tabBarIcon: ({ color, size }) => <Calendar size={size - 2} color={color} />,
        }}
      />
      <Tab.Screen
        name="VehiclesTab"
        component={VehiclesScreen}
        options={{
          tabBarLabel: 'Garasi',
          tabBarIcon: ({ color, size }) => <Car size={size - 2} color={color} />,
        }}
      />
      <Tab.Screen
        name="BookingsTab"
        component={BookingsListScreen}
        options={{
          tabBarLabel: 'Status Servis',
          tabBarIcon: ({ color, size }) => <Clock size={size - 2} color={color} />,
        }}
      />
      <Tab.Screen
        name="InvoicesTab"
        component={InvoicesScreen}
        options={{
          tabBarLabel: 'Tagihan',
          tabBarIcon: ({ color, size }) => <Award size={size - 2} color={color} />,
        }}
      />
    </Tab.Navigator>
  );
};

// ADMIN MORE MENU STACK NAVIGATOR
const AdminMoreStack = createNativeStackNavigator();
const AdminMoreNavigator = () => {
  return (
    <AdminMoreStack.Navigator screenOptions={{ headerShown: false }}>
      <AdminMoreStack.Screen name="AdminCustomers" component={AdminCustomersScreen} />
      <AdminMoreStack.Screen name="AdminServices" component={AdminServicesScreen} />
      <AdminMoreStack.Screen name="AdminSuppliers" component={AdminSuppliersScreen} />
      <AdminMoreStack.Screen name="AdminFinance" component={AdminFinanceScreen} />
      <AdminMoreStack.Screen name="AdminSettings" component={AdminSettingsScreen} />
      <AdminMoreStack.Screen name="AdminVehicles" component={AdminVehiclesScreen} />
    </AdminMoreStack.Navigator>
  );
};

// ADMIN BOTTOM TAB NAVIGATOR
const AdminTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.accent,
        tabBarInactiveTintColor: COLORS.textMuted,
        tabBarStyle: {
          backgroundColor: COLORS.card,
          borderTopColor: COLORS.border,
          height: 60,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '700',
        },
      }}
    >
      <Tab.Screen
        name="AdminConsoleTab"
        component={AdminDashboardScreen}
        options={{
          tabBarLabel: 'Console',
          tabBarIcon: ({ color, size }) => <LayoutDashboard size={size - 2} color={color} />,
        }}
      />
      <Tab.Screen
        name="AdminBookingsTab"
        component={AdminBookingsScreen}
        options={{
          tabBarLabel: 'Bookings',
          tabBarIcon: ({ color, size }) => <Calendar size={size - 2} color={color} />,
        }}
      />
      <Tab.Screen
        name="AdminRepairsTab"
        component={AdminRepairsScreen}
        options={{
          tabBarLabel: 'Pit Stop',
          tabBarIcon: ({ color, size }) => <Wrench size={size - 2} color={color} />,
        }}
      />
      <Tab.Screen
        name="AdminSparePartsTab"
        component={AdminSparePartsScreen}
        options={{
          tabBarLabel: 'Inventory',
          tabBarIcon: ({ color, size }) => <Package size={size - 2} color={color} />,
        }}
      />
      <Tab.Screen
        name="AdminMoreTab"
        component={AdminMoreNavigator}
        options={{
          tabBarLabel: 'Manajemen',
          tabBarIcon: ({ color, size }) => <Settings size={size - 2} color={color} />,
        }}
      />
    </Tab.Navigator>
  );
};

export const AppNavigator = () => {
  const { user, isAdmin, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <View style={{ flex: 1, backgroundColor: COLORS.background, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ color: COLORS.accent, fontWeight: '800' }}>MEMUAT GARASI+ MOBILE...</Text>
      </View>
    );
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!user ? (
        <>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
        </>
      ) : isAdmin ? (
        <Stack.Screen name="AdminMain" component={AdminTabNavigator} />
      ) : (
        <>
          <Stack.Screen name="CustomerMain" component={CustomerTabNavigator} />
          <Stack.Screen name="BookingDetail" component={BookingDetailScreen} />
          <Stack.Screen name="AddVehicle" component={AddVehicleScreen} />
        </>
      )}
    </Stack.Navigator>
  );
};

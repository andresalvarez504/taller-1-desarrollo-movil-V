import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text } from 'react-native';
import PetListScreen from '../screens/PetListScreen';
import PetDetailScreen from '../screens/PetDetailScreen';
import RegisterPetScreen from '../screens/RegisterPetScreen';
import TipsScreen from '../screens/TipsScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const PetsStackNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#4a90d9' },
        headerTintColor: '#ffffff',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen
        name="PetList"
        component={PetListScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="PetDetail"
        component={PetDetailScreen}
        options={{ title: 'Detalle de mascota' }}
      />
    </Stack.Navigator>
  );
};

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: '#4a90d9',
          tabBarInactiveTintColor: '#a0aec0',
          tabBarStyle: { backgroundColor: '#ffffff' },
          headerShown: false,
        }}
      >
        <Tab.Screen
          name="Mascotas"
          component={PetsStackNavigator}
          options={{
            tabBarLabel: 'Mascotas',
            tabBarIcon: ({ focused }) => (
              <Text style={{ fontSize: 20 }}>{focused ? '🐾' : '🐾'}</Text>
            ),
          }}
        />
        <Tab.Screen
          name="Registrar"
          component={RegisterPetScreen}
          options={{
            tabBarLabel: 'Registrar',
            tabBarIcon: ({ focused }) => (
              <Text style={{ fontSize: 20 }}>{focused ? '➕' : '➕'}</Text>
            ),
          }}
        />
        <Tab.Screen
          name="Consejos"
          component={TipsScreen}
          options={{
            tabBarLabel: 'Consejos',
            tabBarIcon: ({ focused }) => (
              <Text style={{ fontSize: 20 }}>{focused ? '💡' : '💡'}</Text>
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;

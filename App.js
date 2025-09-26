import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

// screens
import HomeScreen from './src/screens/HomeScreen';
import DividirScreen from './src/screens/DividirScreen'
import MultiplicarScreen from './src/screens/MultiplicarScreen';
import RaizScreen from './src/screens/RaizScreen';

// navigation
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

export default function App() {
  const Stack = createStackNavigator();
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Inicio">
        <Stack.Screen 
          name="Inicio" 
          component={HomeScreen} 
          options={{ title: "Inicio" }}
        />
        <Stack.Screen 
          name="Multiplicar" 
          component={MultiplicarScreen} 
          options={{ title: "Multiplicar" }}
        />
        <Stack.Screen 
          name="Dividir" 
          component={DividirScreen} 
          options={{ title: "Dividir Números" }}
        />
        <Stack.Screen
          name="Raiz"
          component={RaizScreen}
          options={{ title: "Raiz" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
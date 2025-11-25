import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// 1. Importe o CartProvider e suas telas
import { CartProvider } from './src/pages/CartContext';
import Home from './src/pages/Home';
import RestaurantDetail from './src/pages/RestaurantDetail';
import Cart from './src/pages/Cart';
import OldOrders from './src/pages/OldOrders';

const Stack = createStackNavigator();

export default function App() {
  return (
    // 2. Envolva toda a navegação com o CartProvider
    <CartProvider>
      <NavigationContainer>
        <Stack.Navigator 
          initialRouteName="Home"
          screenOptions={{
            headerShown: false // Esconde o header por padrão em todas as telas
          }}
        >
          <Stack.Screen name="Home" component={Home} />
          <Stack.Screen name="RestaurantDetail" component={RestaurantDetail} />
          <Stack.Screen name="Cart" component={Cart} />
          <Stack.Screen name="OldOrders" component={OldOrders} />
        </Stack.Navigator>
      </NavigationContainer>
    </CartProvider>
  );
}
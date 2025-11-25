import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { useCart } from './CartContext';
const Cart = ({ navigation }) => {
  const { items, addToCart, decreaseQuantity, clearCart } = useCart(); // Pegue os itens e as funções do contexto
  const [loading, setLoading] = useState(false);

  const total = items.reduce((acc, item) => acc + parseFloat(item.preco) * item.quantity, 0);

  const handleCheckout = async () => {
    if (items.length === 0) {
      Alert.alert('Carrinho Vazio', 'Adicione itens ao carrinho antes de finalizar o pedido.');
      return;
    }

    setLoading(true);
    try {
      // Simulação de dados do usuário e endereço. Em um app real, isso viria do estado de autenticação/perfil.
      const pedidoData = {
        items: items,
        restaurante_id: items[0].restaurante_id, // Pega o ID do restaurante do primeiro item
        usuario_id: 1, // ID do usuário logado (fixo como 1 para teste)
        endereco_entrega: 'Rua das Flores, 100 - Apto 101, São Paulo - SP' // Endereço de entrega (fixo para teste)
      };

      const response = await fetch('http://localhost:3000/api/pedidos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(pedidoData),
      });

      if (!response.ok) {
        throw new Error('Falha ao criar o pedido.');
      }

      // Limpa o carrinho após o sucesso
      clearCart();

      Alert.alert('Pedido Realizado!', 'Seu pedido foi enviado com sucesso.', [{ text: 'OK', onPress: () => navigation.navigate('Home') }]);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível finalizar o pedido. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.title}>Meu Carrinho</Text>
      </View>

      {items.length === 0 ? (
        <View style={styles.emptyCartContainer}>
          <Ionicons name="cart-outline" size={60} color="#ccc" />
          <Text style={styles.emptyCartText}>Seu carrinho está vazio.</Text>
        </View>
      ) : (
        items.map((item) => (
          <View key={item.id} style={styles.card}>
            <View style={styles.itemInfo}>
              <Text style={styles.itemName}>{item.nome}</Text>
              <Text style={styles.itemPrice}>
                R$ {(parseFloat(item.preco) * item.quantity).toFixed(2).replace('.', ',')}
              </Text>
            </View>

            <View style={styles.quantityRow}>
              <TouchableOpacity style={styles.quantityButton} onPress={() => decreaseQuantity(item.id)}>
                <Ionicons name="remove" size={18} color="#ea1d2c" />
              </TouchableOpacity>

              <Text style={styles.quantity}>{item.quantity}</Text>

              <TouchableOpacity style={styles.quantityButton} onPress={() => addToCart(item)}>
                <Ionicons name="add" size={18} color="#ea1d2c" />
              </TouchableOpacity>
            </View>
          </View>
        ))
      )}

      <View style={styles.summary}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalValue}>R$ {total.toFixed(2).replace('.', ',')}</Text>
      </View>

      <TouchableOpacity style={styles.checkoutButton} onPress={handleCheckout} disabled={loading}>
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Ionicons name="cart-outline" size={20} color="#fff" />
        )}
        <Text style={styles.checkoutText}>{loading ? 'Finalizando...' : 'Finalizar Pedido'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 10,
  },
  emptyCartContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 50,
  },
  emptyCartText: {
    marginTop: 15,
    fontSize: 18,
    color: '#999',
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  itemPrice: {
    marginTop: 5,
    color: '#555',
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quantityButton: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ea1d2c',
    borderRadius: 5,
    padding: 5,
    marginHorizontal: 5,
  },
  quantity: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  summary: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    marginTop: 10,
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
  },
  totalLabel: {
    fontSize: 18,
    color: '#333',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ea1d2c',
  },
  checkoutButton: {
    backgroundColor: '#ea1d2c',
    padding: 15,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});

export default Cart;

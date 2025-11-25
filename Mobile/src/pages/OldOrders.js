// Mobile/src/pages/OldOrders.js
import React, { useLayoutEffect, useState, useEffect } from "react";
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from "react-native";

const OldOrders = ({ navigation }) => {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/pedidos');
        const data = await response.json();
        setPedidos(data);
      } catch (error) {
        console.error('Erro ao buscar pedidos:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);
  
  // 🧭 Habilita o botão de voltar no header
  useLayoutEffect(() => {
    navigation.setOptions({
      title: "Meus Pedidos",
      headerShown: true,
      headerStyle: {
        backgroundColor: "#fff",
      },
      headerTintColor: "#ea1d2c",
      headerTitleStyle: {
        fontWeight: "bold",
      },
      headerBackTitleVisible: false,
    });
  }, [navigation]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#ea1d2c" />
        <Text style={styles.loadingText}>Carregando pedidos...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🧾 Meus Pedidos Antigos</Text>
      <FlatList
        data={pedidos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View>
              <Text style={styles.orderTitle}>{item.restauranteNome}</Text>
              <Text style={styles.orderDate}>Data: {new Date(item.data_pedido).toLocaleDateString('pt-BR')}</Text>
            </View>
            <Text
              style={[
                styles.status,
                item.status === "ENTREGUE" ? styles.statusDelivered : styles.statusDone,
              ]}
            >
              {item.status}
            </Text>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
    color: "#333",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  orderTitle: {
    fontSize: 16,
    fontWeight: "bold",
  },
  orderDate: {
    fontSize: 13,
    color: "#666",
    marginTop: 2,
  },
  status: {
    fontWeight: "bold",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  statusDelivered: {
    backgroundColor: "#d1f7c4",
    color: "#2e7d32",
  },
  statusDone: {
    backgroundColor: "#fff4c2",
    color: "#8a6d1c",
  },
});

export default OldOrders;

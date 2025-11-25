// Mobile/src/pages/RestaurantDetail.js
import React, { useState, useEffect, useLayoutEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  SectionList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from './CartContext'; // Importe o hook do carrinho

const RestaurantDetail = ({ route, navigation }) => {
  const { id } = route.params;
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [menuSections, setMenuSections] = useState([]);
  const { addToCart } = useCart(); // Pegue a função de adicionar ao carrinho

  useEffect(() => {
    const fetchRestaurantDetails = async () => {
      try {
        const response = await fetch(`http://localhost:3000/api/restaurantes/${id}`);
        const data = await response.json();

        // Transforma o objeto 'menu' em um array que o SectionList entende
        if (data && data.menu) {
          const sections = Object.keys(data.menu).map(categoryTitle => ({
            title: categoryTitle,
            data: data.menu[categoryTitle]
          }));
          setMenuSections(sections);
        }
        setRestaurant(data);
      } catch (error) {
        console.error('Erro ao buscar detalhes do restaurante:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurantDetails();
  }, [id]);

  // Ajusta o cabeçalho dinamicamente
  useLayoutEffect(() => {
    if (restaurant) {
      navigation.setOptions({
        title: restaurant.nome,
        headerShown: true,
        headerStyle: {
          backgroundColor: '#EA1D2C',
          elevation: 0,
          shadowOpacity: 0,
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        headerBackTitleVisible: false,
      });
    }
  }, [navigation, restaurant]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#EA1D2C" />
        <Text style={styles.loadingText}>Carregando...</Text>
      </View>
    );
  }

  if (!restaurant) {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>Restaurante não encontrado.</Text>
      </View>
    );
  }

  const renderMenuItem = ({ item }) => (
    <View style={styles.menuItem}>
      <View style={styles.menuItemInfo}>
        <Text style={styles.menuItemName}>{item.nome}</Text>
        <Text style={styles.menuItemDescription}>{item.descricao}</Text>
        <Text style={styles.menuItemPrice}>
          R$ {parseFloat(item.preco).toFixed(2).replace('.', ',')}
        </Text>
      </View>
      <TouchableOpacity style={styles.addButton} onPress={() => addToCart(item)}>
        <Ionicons name="add-circle" size={28} color="#EA1D2C" />
      </TouchableOpacity>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: restaurant.url_logo }} style={styles.image} />

      <View style={styles.details}>
        <Text style={styles.name}>{restaurant.nome}</Text>
        <View style={styles.infoRow}>
          {/* O campo 'rating' não vem da API, então foi removido para evitar erros */}
          {/* <Ionicons name="star" size={16} color="#FFD700" /> */}
          {/* <Text style={styles.ratingText}>{restaurant.rating.toFixed(1)}</Text> */}
          {/* <Text style={styles.dot}> • </Text> */}
          <Text style={styles.infoText}>{restaurant.tempo_medio_entrega_min}-{restaurant.tempo_medio_entrega_max} min</Text>
        </View>
        <Text style={styles.descriptionText}>{restaurant.descricao}</Text>

        <TouchableOpacity style={styles.deliveryButton}>
          <Ionicons name="bicycle" size={18} color="#fff" />
          <Text style={styles.deliveryButtonText}>Entrega Rápida</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.menuSection}>
        <Text style={styles.menuTitle}>Cardápio</Text>
        <SectionList
          sections={menuSections}
          keyExtractor={(item, index) => item.id + index}
          renderItem={renderMenuItem}
          renderSectionHeader={({ section: { title } }) => (
            <Text style={styles.sectionHeader}>{title}</Text>
          )}
          scrollEnabled={false}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fafafa',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  loadingText: {
    marginTop: 10,
    color: '#666',
    fontSize: 16,
  },
  image: {
    width: '100%',
    height: 200,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  details: {
    backgroundColor: '#fff',
    padding: 20,
    borderBottomWidth: 8,
    borderBottomColor: '#f4f4f4',
  },
  name: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 5,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  ratingText: {
    marginLeft: 5,
    color: '#333',
    fontWeight: 'bold',
  },
  dot: {
    color: '#999',
    marginHorizontal: 5,
  },
  infoText: {
    color: '#777',
    fontSize: 14,
  },
  descriptionText: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
    lineHeight: 20,
  },
  deliveryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EA1D2C',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 12,
  },
  deliveryButtonText: {
    color: '#fff',
    fontSize: 14,
    marginLeft: 6,
    fontWeight: '600',
  },
  menuSection: {
    marginTop: 10,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  menuTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    padding: 16,
    color: '#222',
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    backgroundColor: '#f4f4f4',
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: '#f4f4f4',
  },
  menuItemInfo: {
    flex: 1,
    marginRight: 10,
  },
  menuItemName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  menuItemDescription: {
    fontSize: 13,
    color: '#777',
    marginTop: 2,
  },
  menuItemPrice: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#EA1D2C',
    marginTop: 6,
  },
  addButton: {
    padding: 5,
  },
  error: {
    color: '#EA1D2C',
    textAlign: 'center',
    fontSize: 16,
    marginTop: 20,
  },
});

export default RestaurantDetail;

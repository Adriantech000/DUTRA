// /src/data/mockData.js

export const mockRestaurants = [
  {
    id: '1',
    name: 'Cantina da Nona',
    description: 'A melhor comida italiana da cidade.',
    address: 'Rua das Flores, 123',
    imageUrl: 'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    rating: 4.8,
    deliveryTime: '30-45 min',
    menu: [
      { id: 'm1', name: 'Spaghetti à Carbonara', price: 35.50, description: 'Massa italiana com ovos, queijo, pancetta e pimenta preta.' },
      { id: 'm2', name: 'Pizza Margherita', price: 42.00, description: 'Molho de tomate, muçarela fresca e manjericão.' },
      { id: 'm3', name: 'Lasanha à Bolonhesa', price: 38.00, description: 'Camadas de massa com molho à bolonhesa e queijo.' },
    ],
  },
  {
    id: '2',
    name: 'Sushi do Bairro',
    description: 'O sabor autêntico do Japão perto de você.',
    address: 'Avenida Principal, 456',
    imageUrl: 'https://images.pexels.com/photos/357756/pexels-photo-357756.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    rating: 4.9,
    deliveryTime: '40-55 min',
    menu: [
      { id: 'm4', name: 'Combinado Salmão (20 peças)', price: 55.00, description: 'Sashimi, niguiri e uramaki de salmão fresco.' },
      { id: 'm5', name: 'Yakisoba de Frango', price: 32.00, description: 'Macarrão oriental com frango e legumes.' },
    ],
  },
  {
    id: '3',
    name: 'Burger Mania',
    description: 'Hambúrgueres artesanais e batatas rústicas.',
    address: 'Praça Central, 789',
    imageUrl: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    rating: 4.6,
    deliveryTime: '25-40 min',
    menu: [
      { id: 'm7', name: 'Classic Burger', price: 30.00, description: 'Pão brioche, hambúrguer 180g, queijo cheddar, alface, tomate e molho especial.' },
      { id: 'm8', name: 'Bacon Explosion', price: 38.00, description: 'Pão brioche, hambúrguer 180g, muito bacon, queijo prato e maionese defumada.' },
    ],
  },
];

export const mockUsers = [
  {
    id: 1,
    email: 'user@example.com',
    password: '123',
  },
];

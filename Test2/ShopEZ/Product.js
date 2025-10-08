import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, Button, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { auth, database } from './firebaseConfig';
import { ref, set } from 'firebase/database';

const Product = ({ navigation }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('https://fakestoreapi.com/products');
      const data = await response.json();
      setProducts(data);
      setLoading(false);
    } catch {
      console.log('Failed to fetch products.');
      setLoading(false);
    }
  };

  const handleAddToCart = async (product) => {
    const userId = auth.currentUser.uid;
    await set(ref(database, `carts/${userId}/${product.id}`), {
      ...product,
      quantity: 1,
    });
    alert(`${product.title} added to cart!`);
  };

  const renderProduct = ({ item }) => (
    <TouchableOpacity onPress={() => handleAddToCart(item)}>
      <View style={styles.productItem}>
        <Image source={{ uri: item.image }} style={styles.image} />
        <Text>{item.title}</Text>
        <Text>${item.price}</Text>
      </View>
    </TouchableOpacity>
  );

  if (loading) return <ActivityIndicator size="large" />;
  
  return (
    <View>
      <FlatList
        data={products}
        renderItem={renderProduct}
        keyExtractor={item => item.id.toString()}
      />
      <Button title="View Cart" onPress={() => navigation.navigate('Cart')} />
    </View>
  );
};

const styles = StyleSheet.create({
  productItem: { padding: 10, borderBottomWidth: 1, borderColor: '#ccc' },
  image: { width: 100, height: 100 },
});

export default Product;
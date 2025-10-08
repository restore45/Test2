import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Button, StyleSheet, Image } from 'react-native';
import { auth, database } from './firebaseConfig';
import { ref, onValue, remove } from 'firebase/database';

const CartScreen = () => {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const userId = auth.currentUser.uid;
    const cartRef = ref(database, `carts/${userId}`);

    const unsubscribe = onValue(cartRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setCartItems(Object.values(data));
      } else {
        setCartItems([]);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleRemoveItem = async (itemId) => {
    const userId = auth.currentUser.uid;
    await remove(ref(database, `carts/${userId}/${itemId}`));
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={cartItems}
        renderItem={({ item }) => (
          <View style={styles.cartItem}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text>{item.title}</Text>
            <Text>${item.price}</Text>
            <Button title="Remove" onPress={() => handleRemoveItem(item.id)} />
          </View>
        )}
        keyExtractor={item => item.id.toString()}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  cartItem: { padding: 10, borderBottomWidth: 1, borderColor: '#ccc', flexDirection: 'row', alignItems: 'center' },
  image: { width: 50, height: 50, marginRight: 10 },
  container: { padding: 20 },
});

export default CartScreen;
import { useMemo, useState } from 'react';
import {
  Alert,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { useCart } from '../../../context/CartContext';
import { foods, formatRupiah } from '../../../data/foods';

const categories = ['Semua', 'Makanan Utama', 'Snack', 'Minuman'];

export default function KatalogScreen() {
  const { addToCart } = useCart();

  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [search, setSearch] = useState('');

  const filteredFoods = useMemo(() => {
    return foods.filter((food) => {
      const matchCategory =
        selectedCategory === 'Semua' ||
        food.category === selectedCategory;

      const matchSearch = food.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchCategory && matchSearch;
    });
  }, [selectedCategory, search]);

  const handleAddToCart = (food: (typeof foods)[number]) => {
    addToCart(food);
    Alert.alert(
      'Berhasil!',
      `${food.name} berhasil ditambahkan ke keranjang.`
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Katalog Makanan</Text>
        <Text style={styles.headerSubtitle}>
          Temukan makanan favoritmu di sini!
        </Text>
      </View>

      <TextInput
        style={styles.searchInput}
        placeholder="Cari makanan..."
        placeholderTextColor="#999"
        value={search}
        onChangeText={setSearch}
      />

      <Text style={styles.sectionTitle}>Kategori</Text>

      <View style={styles.categoryContainer}>
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryButton,
              selectedCategory === category &&
                styles.categoryActive,
            ]}
            onPress={() => setSelectedCategory(category)}
          >
            <Text
              style={[
                styles.categoryText,
                selectedCategory === category &&
                  styles.categoryTextActive,
              ]}
            >
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.listHeader}>
        <Text style={styles.sectionTitle}>Semua Menu</Text>
        <Text style={styles.foodCount}>
          {filteredFoods.length} makanan
        </Text>
      </View>

      <FlatList
        data={filteredFoods}
        keyExtractor={(item) => item.id}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.row}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            Makanan tidak ditemukan.
          </Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image
              source={{ uri: item.image }}
              style={styles.foodImage}
              resizeMode="cover"
            />

            <View style={styles.cardContent}>
              <Text style={styles.foodCategory}>
                {item.category}
              </Text>

              <Text style={styles.foodName} numberOfLines={1}>
                {item.name}
              </Text>

              <Text style={styles.foodDescription} numberOfLines={2}>
                {item.description}
              </Text>

              <Text style={styles.foodPrice}>
                {formatRupiah(item.price)}
              </Text>

              <TouchableOpacity
                style={styles.addButton}
                onPress={() => handleAddToCart(item)}
              >
                <Text style={styles.addButtonText}>
                  + Tambah
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F8FA',
    paddingHorizontal: 16,
    paddingTop: 45,
  },

  header: {
    marginBottom: 18,
  },

  headerTitle: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#263238',
  },

  headerSubtitle: {
    fontSize: 13,
    color: '#888',
    marginTop: 5,
  },

  searchInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 48,
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#263238',
    marginBottom: 12,
  },

  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 22,
  },

  categoryButton: {
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },

  categoryActive: {
    backgroundColor: '#F47B20',
    borderColor: '#F47B20',
  },

  categoryText: {
    fontSize: 11,
    color: '#666666',
    fontWeight: '600',
  },

  categoryTextActive: {
    color: '#FFFFFF',
  },

  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  foodCount: {
    fontSize: 12,
    color: '#888888',
  },

  listContent: {
    paddingBottom: 25,
  },

  row: {
    justifyContent: 'space-between',
  },

  card: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    marginBottom: 15,
    overflow: 'hidden',
    elevation: 3,
  },

  foodImage: {
    width: '100%',
    height: 125,
    backgroundColor: '#EEEEEE',
  },

  cardContent: {
    padding: 10,
  },

  foodCategory: {
    fontSize: 10,
    color: '#F47B20',
    fontWeight: '600',
    marginBottom: 5,
  },

  foodName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#263238',
    marginBottom: 5,
  },

  foodDescription: {
    fontSize: 10,
    color: '#888888',
    lineHeight: 15,
    minHeight: 30,
  },

  foodPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#F47B20',
    marginTop: 10,
    marginBottom: 10,
  },

  addButton: {
    backgroundColor: '#F47B20',
    paddingVertical: 9,
    borderRadius: 8,
    alignItems: 'center',
  },

  addButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },

  emptyText: {
    textAlign: 'center',
    color: '#888888',
    marginTop: 30,
    fontSize: 14,
  },
});
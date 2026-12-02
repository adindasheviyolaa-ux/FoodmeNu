import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useCart } from '../../context/CartContext';
import { foods, formatRupiah } from '../../data/foods';

export default function DetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { addToCart } = useCart();

  const food = foods.find((item) => item.id.toString() === id);

  if (!food) {
    return (
      <View style={styles.center}>
        <Text style={styles.notFound}>Makanan tidak ditemukan.</Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.back()}
        >
          <Text style={styles.buttonText}>Kembali</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleAddCart = () => {
    addToCart(food);

    Alert.alert(
      'Berhasil!',
      `${food.name} berhasil ditambahkan ke keranjang.`,
      [
        {
          text: 'Lihat Keranjang',
          onPress: () => router.push('/(tabs)/keranjang' as any),
        },
        {
          text: 'Lanjut Belanja',
          onPress: () => router.back(),
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: food.image }}
        style={styles.image}
      />

      <View style={styles.content}>
        <Text style={styles.category}>{food.category}</Text>

        <Text style={styles.name}>{food.name}</Text>

        <Text style={styles.price}>
          {formatRupiah(food.price)}
        </Text>

        <View style={styles.divider} />

        <Text style={styles.heading}>Deskripsi Makanan</Text>

        <Text style={styles.description}>
          {food.description}
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={handleAddCart}
        >
          <Text style={styles.buttonText}>
            + Tambahkan ke Keranjang
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backText}>Kembali</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF9F3',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF9F3',
    padding: 20,
  },
  notFound: {
    fontSize: 17,
    color: '#333',
    marginBottom: 20,
  },
  image: {
    width: '100%',
    height: 280,
    resizeMode: 'cover',
  },
  content: {
    padding: 20,
  },
  category: {
    color: '#F47B20',
    fontWeight: 'bold',
    fontSize: 14,
  },
  name: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 10,
  },
  price: {
    color: '#F47B20',
    fontWeight: 'bold',
    fontSize: 21,
    marginTop: 10,
  },
  divider: {
    height: 1,
    backgroundColor: '#E8DDD3',
    marginVertical: 22,
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  description: {
    color: '#777',
    fontSize: 15,
    lineHeight: 24,
    marginTop: 12,
  },
  button: {
    backgroundColor: '#F47B20',
    padding: 17,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 30,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
  backButton: {
    padding: 15,
    alignItems: 'center',
    marginTop: 8,
  },
  backText: {
    color: '#F47B20',
    fontWeight: 'bold',
  },
});
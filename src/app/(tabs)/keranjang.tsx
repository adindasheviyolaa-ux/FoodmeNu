import { useRouter } from 'expo-router';
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useCart } from '../../../context/CartContext';
import { formatRupiah } from '../../../data/foods';

export default function KeranjangScreen() {
  const router = useRouter();
  const {
    cart,
    increase,
    decrease,
    removeFromCart,
    total,
  } = useCart();

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Keranjang Saya</Text>
      <Text style={styles.subtitle}>Daftar pesanan makananmu</Text>

      {cart.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyEmoji}>🛒</Text>
          <Text style={styles.emptyTitle}>Keranjang masih kosong</Text>
          <Text style={styles.emptyText}>
            Yuk, pilih makanan favoritmu!
          </Text>
          <TouchableOpacity
            style={styles.button}
            onPress={() => router.push('/katalog' as any)}
          >
            <Text style={styles.buttonText}>Lihat Katalog</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          {cart.map((item) => (
            <View style={styles.card} key={item.id}>
              <Image
                source={{ uri: item.image }}
                style={styles.image}
              />

              <View style={styles.info}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.price}>
                  {formatRupiah(item.price)}
                </Text>

                <View style={styles.quantity}>
                  <TouchableOpacity
                    style={styles.qtyButton}
                    onPress={() => decrease(item.id)}
                  >
                    <Text style={styles.qtyText}>−</Text>
                  </TouchableOpacity>

                  <Text style={styles.qtyNumber}>
                    {item.quantity}
                  </Text>

                  <TouchableOpacity
                    style={styles.qtyButton}
                    onPress={() => increase(item.id)}
                  >
                    <Text style={styles.qtyText}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.right}>
                <TouchableOpacity
                  onPress={() =>
                    Alert.alert(
                      'Hapus makanan',
                      'Yakin ingin menghapus makanan ini?',
                      [
                        { text: 'Batal' },
                        {
                          text: 'Hapus',
                          onPress: () => removeFromCart(item.id),
                        },
                      ]
                    )
                  }
                >
                  <Text style={styles.delete}>Hapus</Text>
                </TouchableOpacity>

                <Text style={styles.subtotal}>
                  {formatRupiah(item.price * item.quantity)}
                </Text>
              </View>
            </View>
          ))}

          <View style={styles.summary}>
            <Text style={styles.totalLabel}>Total Pesanan</Text>
            <Text style={styles.totalPrice}>
              {formatRupiah(total)}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.button}
            onPress={() => router.push('/checkout' as any)}
          >
            <Text style={styles.buttonText}>Lanjut Checkout</Text>
          </TouchableOpacity>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF9F3',
    padding: 17,
    paddingTop: 45,
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#333333',
  },
  subtitle: {
    color: '#888888',
    marginTop: 5,
    marginBottom: 20,
  },
  empty: {
    alignItems: 'center',
    marginTop: 90,
  },
  emptyEmoji: {
    fontSize: 65,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 15,
  },
  emptyText: {
    color: '#888888',
    marginTop: 8,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 14,
    padding: 11,
    flexDirection: 'row',
    marginBottom: 13,
    alignItems: 'center',
  },
  image: {
    width: 75,
    height: 80,
    borderRadius: 10,
  },
  info: {
    flex: 1,
    marginLeft: 10,
  },
  name: {
    fontWeight: 'bold',
    color: '#333333',
    fontSize: 13,
  },
  price: {
    color: '#F47B20',
    marginTop: 5,
    fontWeight: 'bold',
    fontSize: 12,
  },
  quantity: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 9,
  },
  qtyButton: {
    backgroundColor: '#FFF0E3',
    width: 27,
    height: 27,
    borderRadius: 7,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyText: {
    color: '#F47B20',
    fontSize: 18,
    fontWeight: 'bold',
  },
  qtyNumber: {
    marginHorizontal: 12,
    fontWeight: 'bold',
  },
  right: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    alignSelf: 'stretch',
  },
  delete: {
    color: '#E74C3C',
    fontSize: 11,
  },
  subtotal: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#333333',
    marginTop: 25,
  },
  summary: {
    backgroundColor: 'white',
    borderRadius: 13,
    padding: 17,
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  totalLabel: {
    fontWeight: 'bold',
    color: '#333333',
  },
  totalPrice: {
    color: '#F47B20',
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#F47B20',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
});
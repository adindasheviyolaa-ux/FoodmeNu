import { useRouter } from 'expo-router';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useCart } from '../../context/CartContext';
import { formatRupiah } from '../../data/foods';

export default function CheckoutScreen() {
  const router = useRouter();
  const { cart, total } = useCart();

  const handleCheckout = () => {
    if (cart.length === 0) {
      return;
    }

    router.push({
      pathname: '/konfirmasi',
      params: {
        total: total.toString(),
      },
    } as any);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Checkout</Text>

      <Text style={styles.subtitle}>
        Periksa kembali pesanan kamu
      </Text>

      {cart.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>
            Keranjang kamu masih kosong.
          </Text>

          <TouchableOpacity
            style={styles.button}
            onPress={() => router.replace('/(tabs)/katalog' as any)}
          >
            <Text style={styles.buttonText}>
              Pilih Makanan
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <Text style={styles.sectionTitle}>
            Ringkasan Pesanan
          </Text>

          {cart.map((item) => (
            <View style={styles.item} key={item.id}>
              <View style={styles.itemInfo}>
                <Text style={styles.name}>{item.name}</Text>

                <Text style={styles.quantity}>
                  Jumlah: {item.quantity}
                </Text>
              </View>

              <Text style={styles.price}>
                {formatRupiah(item.price * item.quantity)}
              </Text>
            </View>
          ))}

          <View style={styles.summary}>
            <Text style={styles.totalLabel}>
              Total Pembayaran
            </Text>

            <Text style={styles.total}>
              {formatRupiah(total)}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.button}
            onPress={handleCheckout}
          >
            <Text style={styles.buttonText}>
              Buat Pesanan Sekarang
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backText}>
              Kembali ke Keranjang
            </Text>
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
    padding: 18,
    paddingTop: 45,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    color: '#888',
    marginTop: 6,
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  item: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemInfo: {
    flex: 1,
  },
  name: {
    fontWeight: 'bold',
    color: '#333',
    fontSize: 15,
  },
  quantity: {
    color: '#888',
    marginTop: 6,
  },
  price: {
    color: '#F47B20',
    fontWeight: 'bold',
    marginLeft: 8,
  },
  summary: {
    backgroundColor: 'white',
    padding: 18,
    borderRadius: 12,
    marginTop: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontWeight: 'bold',
    color: '#333',
  },
  total: {
    fontWeight: 'bold',
    fontSize: 18,
    color: '#F47B20',
  },
  button: {
    backgroundColor: '#F47B20',
    padding: 17,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 25,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
  backButton: {
    alignItems: 'center',
    padding: 16,
    marginBottom: 30,
  },
  backText: {
    color: '#F47B20',
    fontWeight: 'bold',
  },
  empty: {
    alignItems: 'center',
    marginTop: 70,
  },
  emptyText: {
    color: '#777',
    fontSize: 16,
  },
});
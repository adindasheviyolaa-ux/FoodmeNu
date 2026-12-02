import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect } from 'react';
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useCart } from '../../context/CartContext';
import { formatRupiah } from '../../data/foods';

export default function KonfirmasiScreen() {
  const router = useRouter();
  const { total } = useLocalSearchParams<{ total: string }>();
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();
  }, []);

  const totalPesanan = Number(total) || 0;

  return (
    <View style={styles.container}>
      <View style={styles.iconCircle}>
        <Text style={styles.icon}>✓</Text>
      </View>

      <Text style={styles.title}>
        Pesanan Berhasil!
      </Text>

      <Text style={styles.description}>
        Terima kasih sudah memesan di FoodmeNu.
        Pesanan kamu berhasil dibuat.
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>
          Total Pembayaran
        </Text>

        <Text style={styles.price}>
          {formatRupiah(totalPesanan)}
        </Text>

        <View style={styles.divider} />

        <Text style={styles.status}>
          Status Pesanan
        </Text>

        <Text style={styles.success}>
          Berhasil dibuat
        </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.replace('/(tabs)' as any)}
      >
        <Text style={styles.buttonText}>
          Kembali ke Beranda
        </Text>
      </TouchableOpacity>

      <Text style={styles.footer}>
        FoodmeNu © 2026
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF9F3',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 22,
  },
  iconCircle: {
    width: 95,
    height: 95,
    borderRadius: 50,
    backgroundColor: '#E4F6E9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    fontSize: 55,
    color: '#2EAD59',
    fontWeight: 'bold',
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 25,
  },
  description: {
    textAlign: 'center',
    color: '#888',
    fontSize: 15,
    lineHeight: 23,
    marginTop: 12,
  },
  card: {
    backgroundColor: 'white',
    width: '100%',
    borderRadius: 16,
    padding: 22,
    marginTop: 30,
    alignItems: 'center',
  },
  label: {
    color: '#888',
    fontSize: 14,
  },
  price: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F47B20',
    marginTop: 10,
  },
  divider: {
    height: 1,
    backgroundColor: '#EEEEEE',
    width: '100%',
    marginVertical: 20,
  },
  status: {
    color: '#888',
  },
  success: {
    color: '#2EAD59',
    fontWeight: 'bold',
    marginTop: 8,
  },
  button: {
    backgroundColor: '#F47B20',
    padding: 17,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    marginTop: 30,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
  footer: {
    color: '#AAAAAA',
    marginTop: 35,
  },
});
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function ProfilScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Profil Saya</Text>

      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>👤</Text>
        </View>

        <Text style={styles.name}>Pengguna FoodmeNu</Text>
        <Text style={styles.email}>pengguna@email.com</Text>
        <Text style={styles.description}>
          Selamat datang di FoodmeNu. Nikmati kemudahan
          memilih dan memesan makanan favoritmu.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Pengaturan</Text>

      <TouchableOpacity
        style={styles.menu}
        onPress={() =>
          Alert.alert('Informasi', 'Aplikasi FoodmeNu versi 1.0')
        }
      >
        <Text style={styles.menuText}> Tentang Aplikasi</Text>
        <Text style={styles.arrow}>›</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.menu}
        onPress={() =>
          Alert.alert(
            'Bantuan',
            'Untuk bantuan penggunaan aplikasi, silakan hubungi admin.'
          )
        }
      >
        <Text style={styles.menuText}> Bantuan</Text>
        <Text style={styles.arrow}>›</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.menu}
        onPress={() =>
          Alert.alert('FoodmeNu', 'Terima kasih sudah menggunakan aplikasi kami!')
        }
      >
        <Text style={styles.menuText}> Beri Penilaian</Text>
        <Text style={styles.arrow}>›</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>FoodmeNu © 2026</Text>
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
    fontSize: 25,
    fontWeight: 'bold',
    color: '#333333',
  },
  profileCard: {
    backgroundColor: 'white',
    borderRadius: 18,
    padding: 25,
    alignItems: 'center',
    marginTop: 25,
  },
  avatar: {
    width: 85,
    height: 85,
    backgroundColor: '#FFF0E3',
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 40,
  },
  name: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#333333',
    marginTop: 15,
  },
  email: {
    color: '#888888',
    marginTop: 6,
  },
  description: {
    textAlign: 'center',
    color: '#777777',
    lineHeight: 22,
    marginTop: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 28,
    marginBottom: 13,
  },
  menu: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 17,
    marginBottom: 11,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  menuText: {
    color: '#333333',
    fontWeight: '500',
  },
  arrow: {
    fontSize: 22,
    color: '#F47B20',
  },
  footer: {
    textAlign: 'center',
    color: '#AAAAAA',
    marginTop: 25,
    marginBottom: 30,
  },
});
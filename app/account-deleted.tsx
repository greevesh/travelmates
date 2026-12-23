import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { router } from 'expo-router'

export default function Page() {
  return (
    <View style={styles.deletedScreen}>

      <View style={styles.successCircle}>
        <Text style={styles.checkmark}>
          ✓
        </Text>
      </View>

      <Text style={styles.deletedTitle}>
        Account deleted
      </Text>

      <Text style={styles.deletedMessage}>
        Your TravelMates account has been
        permanently deleted.
      </Text>

      <TouchableOpacity
        onPress={() => router.replace('/')}
        activeOpacity={0.7}
      >
        <Text style={styles.signInLink}>
          Go to sign in →
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  deletedScreen: {
    flex: 1,
    backgroundColor: '#2852AA',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 35,
  },
  successCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  checkmark: {
    fontSize: 44,
    fontWeight: '600',
    color: '#2852AA',
  },
  deletedTitle: {
    fontSize: 30,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 12,
  },
  deletedMessage: {
    fontSize: 16,
    lineHeight: 23,
    color: '#FFFFFF',
    opacity: 0.9,
    textAlign: 'center',
    marginBottom: 28,
  },
  signInLink: {
    fontSize: 17,
    fontWeight: '600',
    color: '#FFFFFF',
    textDecorationLine: 'underline',
  },
});
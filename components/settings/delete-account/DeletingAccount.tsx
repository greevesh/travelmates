import {
  View,
  Text,
  ActivityIndicator,
  StyleSheet
} from 'react-native';

export default function DeletingAccountModal() {
  return (
      <View style={styles.content}>
        <View style={styles.loadingCircle}>
          <ActivityIndicator size="large" color="#3F8EF7" />
        </View>

        <Text style={styles.title}>Deleting your account...</Text>

        <Text style={styles.message}>
          Please wait while we permanently delete
          your account and associated data.
        </Text>

        <View style={styles.waitButton}>
          <Text style={styles.waitButtonText}>Please wait...</Text>
        </View>
      </View>
  );
};

const styles = StyleSheet.create({
  content: {
    alignItems: 'center',
  },
  loadingCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#EAF3FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 27,
    fontWeight: '700',
    color: '#111111',
    textAlign: 'center',
    marginBottom: 12,
  },
  message: {
    fontSize: 16,
    lineHeight: 23,
    color: '#555555',
    textAlign: 'center',
    marginBottom: 24,
  },
  waitButton: {
    width: '100%',
    height: 52,
    borderRadius: 14,
    backgroundColor: '#E6F0FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  waitButtonText: {
    color: '#7AAEF5',
    fontSize: 17,
    fontWeight: '600',
  },
});
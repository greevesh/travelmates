import {
  Pressable,
  Text,
  StyleSheet,
  Linking,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const PRIVACY_POLICY_URL = process.env.EXPO_PUBLIC_PRIVACY_URL;

export default function PrivacyPolicyLink() {
  const openPrivacyPolicy = async () => {
    if (!PRIVACY_POLICY_URL) return

    await Linking.openURL(PRIVACY_POLICY_URL)
}

  return (
    <Pressable
      style={styles.container}
      onPress={openPrivacyPolicy}
      accessibilityRole="link"
      accessibilityLabel="Privacy Policy"
    >
      <MaterialCommunityIcons
        name="file-document-outline"
        size={20}
        color="#FFFFFF"
      />

      <Text style={styles.text}>Privacy Policy</Text>

      <MaterialCommunityIcons
        name="chevron-right"
        size={32}
        color="#FFFFFF"
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 18,
  },
  text: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '500',
    marginLeft: 5,
  },
});
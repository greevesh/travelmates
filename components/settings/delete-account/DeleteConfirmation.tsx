import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Icon } from 'react-native-paper';

interface IDeleteConfirmationProps {
  onCancel: () => void
  onDelete: () => void
}

export default function DeleteConfirmation({ onCancel, onDelete }: IDeleteConfirmationProps) {
  return (
        <View style={{ alignItems: 'center' }}>
          <View style={styles.iconCircle}>
            <Icon source="trash-can" size={38} color="#ffffff" />
          </View>

          <Text style={styles.title}>
            Delete account?
          </Text>

          <Text style={styles.message}>
            This will permanently delete your account,
            profile, friends, and trips. This action
            cannot be undone.
          </Text>

          <TouchableOpacity
            style={styles.deleteButton}
            onPress={onDelete}
            activeOpacity={0.8}
          >
            <Text style={styles.deleteButtonText}>
              Delete account
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancelButton}
            onPress={onCancel}
            activeOpacity={0.8}
          >
            <Text style={styles.cancelButtonText}>
              Cancel
            </Text>
          </TouchableOpacity>
        </View>
  );
};

const styles = StyleSheet.create({
  iconCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#FDECEC',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },

  deleteIcon: {
    fontSize: 30,
    color: '#D32F2F',
  },

  loadingCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#EAF3FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18,
  },

  errorCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#FDECEC',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },

  errorIcon: {
    fontSize: 32,
    fontWeight: '700',
    color: '#D32F2F',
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

  deleteButton: {
    width: '100%',
    height: 52,
    borderRadius: 14,
    backgroundColor: '#D32F2F',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },

  deleteButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '600',
  },

  cancelButton: {
    width: '100%',
    height: 52,
    borderRadius: 14,
    backgroundColor: '#F1F3F5',
    justifyContent: 'center',
    alignItems: 'center',
  },

  cancelButtonText: {
    color: '#2852AA',
    fontSize: 17,
    fontWeight: '600',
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
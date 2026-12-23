import { StyleSheet, Animated, View } from 'react-native'
import { useEffect, useRef, useState } from 'react'
import SignOutButton from '@/components/auth/SignOutButton'
import UserInfo from '@/components/settings/UserInfo'
import DeleteAccountButton from '@/components/settings/delete-account/DeleteAccountButton'
import WithModal from '@/components/hoc/WithModal'
import DeleteConfirmation from '@/components/settings/delete-account/DeleteConfirmation'
import DeletingAccount from '@/components/settings/delete-account/DeletingAccount'
import axios from 'axios'
import { currentUserEndpoint } from '@/consts/api'
import { handleSignOut, withAuthRetry } from '@/utils/auth'
import { handleError } from '@/utils/errorHandler'
import PrivacyPolicyLink from '@/components/settings/PrivacyPolicyLink'

export default function Tab() {  
  const slideAnim = useRef(new Animated.Value(1000)).current
  const [visible, setVisible] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const handleDeleteAccount = async () => {
    if (deleting) return
    setDeleting(true)
    try {
      await withAuthRetry((headers) => axios.delete(currentUserEndpoint, { headers }))
      await handleSignOut('/account-deleted')
      setVisible(false)
    } catch (err) {
        handleError(err, 'Failed to delete account. Please try again.')
    } finally {
        setDeleting(false)
    }
  }

  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, [slideAnim]);

  return (
      <Animated.View style={[styles.container, { transform: [{ translateX: slideAnim }] }]}>
        <UserInfo />
        <PrivacyPolicyLink />
        <View style={styles.spacer} />
        <DeleteAccountButton onPress={() => setVisible(true)} />
        <WithModal visible={visible} onClose={() => !deleting && setVisible(false)}>
          {deleting
            ? <DeletingAccount />
            : <DeleteConfirmation onCancel={() => setVisible(false)} onDelete={handleDeleteAccount} />}
        </WithModal>
        <SignOutButton />
      </Animated.View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0047AB',
    height: '100%',
    width: '100%',
    zIndex: 99
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#fff',
    marginTop: 60,
    marginLeft: 20,
  },
  spacer: {
    flex: 1,
  },
})

import { StyleSheet, Animated, View } from 'react-native'
import { useEffect, useRef, useState } from 'react'
import SignOutButton from '@/components/auth/SignOutButton'
import UserInfo from '@/components/settings/UserInfo'
import DeleteAccountButton from '@/components/settings/delete-account/DeleteAccountButton'
import WithModal from '@/components/hoc/WithModal'
import DeleteConfirmation from '@/components/settings/delete-account/DeleteConfirmation'

export default function Tab() {  
  const slideAnim = useRef(new Animated.Value(1000)).current
  const [visible, setVisible] = useState(false)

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
        <View style={styles.spacer} />
        <DeleteAccountButton onPress={() => setVisible(true)} />
        <WithModal visible={visible} onClose={() => setVisible(false)}>
          <DeleteConfirmation onCancel={() => console.log('cancel')} onDelete={() => console.log('delete')} />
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

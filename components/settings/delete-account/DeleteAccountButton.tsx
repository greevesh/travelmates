import { View, StyleSheet, Text, Pressable } from 'react-native'
import { Icon } from 'react-native-paper'

interface IDeleteAccountButtonProps {
  onPress: () => void
}

export default function DeleteAccountButton({ onPress }: IDeleteAccountButtonProps) {
    return (
        <Pressable onPress={onPress} style={styles.container} >
          <View style={styles.btn}>
            <Icon size={20} source="account-remove" color='#fff' />
            <Text style={styles.text}>Delete account</Text>
          </View>   
        </Pressable>
    )
}

const styles = StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 10,
      borderRadius: 5,
      marginLeft: 15,
    },
    btn: {
      display: 'flex', 
      flexDirection: 'row', 
      alignItems: 'center'
    },
    text: {
      marginLeft: 5,
      fontSize: 20,
      color: '#fff',
      fontWeight: 500
    },
  })

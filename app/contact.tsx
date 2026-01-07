import { StyleSheet, Text, View } from 'react-native'

export default function contact() {
  return (
    <View>
      <Text style={styles.contact}>contact</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  contact: {
    fontWeight: 'bold',
    fontSize: 30,
    color: '#0d00ffff',
    textAlign: 'center',
    marginTop: 30,
  },
})
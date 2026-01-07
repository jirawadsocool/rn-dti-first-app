import { Link } from 'expo-router'
import { StyleSheet, Text, View } from 'react-native'

export default function index() {
  return (
    <View>
      <Text style={styles.xx}>Welcome SAU</Text>
      <Text style={styles.yy}>Hello</Text>
      <Link href="/about" style={styles.zz1}>ไปหน้า About</Link>
      <Link href="/contact" style={styles.zz2}>ไปหน้า Contact</Link>
    </View>
  )
}

const styles = StyleSheet.create({
  xx: {
    fontWeight: 'bold',
    fontSize: 40,
    color: 'red',
    textAlign: 'center',
  },
 yy: {
    marginTop: 30,
    fontWeight: 'bold',
    fontSize: 15,
    color: 'blue',
    textAlign: 'center',
    },
    zz1: {
    margin: 10,
    backgroundColor: 'green',
    textAlign: 'center',
    padding: 10,
    borderRadius: 5,
    },
    zz2: {
    margin: 10,
    backgroundColor: 'purple',
    textAlign: 'center',
    padding: 10,
    borderRadius: 5,
    },
})

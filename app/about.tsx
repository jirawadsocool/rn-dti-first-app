import { StyleSheet, Text, View } from 'react-native'

export default function about() {
    return (
        <View>
            <Text style={styles.about}>about</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    about: {
        fontWeight: 'bold',
        fontSize: 30,
        color: '#7bff00ff',
        textAlign: 'center',
        marginTop: 30,
    },
})
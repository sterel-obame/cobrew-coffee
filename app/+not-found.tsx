import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

const NotFound = () => {
    return (
        <View style={styles.container}>
            <Text>Not Found</Text>
        </View>
    )
}

export default NotFound
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
})
import { Stack } from 'expo-router'
import React from 'react'

const ShopLayout = () => {
    return (
        <Stack
            initialRouteName='index'
        >
            <Stack.Screen name="index" options={{ title: 'Shop', headerShown: false }} />
        </Stack>
    )
}

export default ShopLayout
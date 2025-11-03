import { Stack } from 'expo-router'
import React from 'react'

const BrewLayout = () => {
    return (
        <Stack>
            <Stack.Screen name="index" options={{ title: 'Brew', headerShown: false }} />
            <Stack.Screen name="brewScreen" options={{ title: 'BrewScreen', headerShown: false }} />
        </Stack>
    )
}

export default BrewLayout
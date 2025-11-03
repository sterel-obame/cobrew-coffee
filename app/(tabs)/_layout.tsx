import Colors from '@/constants/colors';
import { Fonts } from '@/constants/fonts';
import { useCart } from '@/context/CartContext';
import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const Layout = () => {
    const insets = useSafeAreaInsets();
    const {state} = useCart()
    return (
        <Tabs
            screenOptions={{
                headerShown: false,

                // 🔹 Afficher les textes sous les icônes
                tabBarShowLabel: true,

                // 🔹 Style global de la barre
                tabBarStyle: {
                    // position: 'absolute', // ← rend la barre flottante
                    // left: 16,
                    // right: 16,
                    // bottom: 20,
                    margin: 0, // on gère tout manuellement
                    opacity: 1,
                    // marginHorizontal: 20,
                    // marginVertical: 8,
                    // borderRadius: 10,
                    height: 70, // un peu plus haut pour accueillir le texte
                    borderTopWidth: 1,
                    borderTopColor: '#E0E0E0',
                    backgroundColor: '#fcf2efff',
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: -2 },
                    shadowOpacity: 0.1,
                    shadowRadius: 8,
                    elevation: 8,
                    paddingBottom: Math.max(insets.bottom, 8), // assure un minimum
                },

                // 🔹 Style des labels (texte)
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontFamily: Fonts.medium, // 👈 ta police personnalisée !
                    marginBottom: 4, // espace entre texte et bord bas
                },

                // 🔹 Style des icônes
                tabBarIconStyle: {
                    marginTop: 6, // espace entre icône et texte
                },

                // 🔹 Couleurs
                tabBarActiveTintColor: '#f78558ff', // icône + texte actif
                tabBarInactiveTintColor: '#5F5752',  // icône + texte inactif
                tabBarActiveBackgroundColor: '#ffece6ff', // fond onglet actif
                tabBarInactiveBackgroundColor: '#fcf2efff', // fond onglet inactif

                tabBarHideOnKeyboard: true, // cache la barre quand le clavier est ouvert
            }}
        >
        <Tabs.Screen
            name="home"
            options={{
                title: 'Home',
                headerShown: false,
                tabBarIcon: ({ color, size }) => (
                    <Ionicons name="home" color={color} size={size} />
                ),
            }}
        />
        <Tabs.Screen
            name="brew"
            options={{
                title: 'Brew',
                tabBarIcon: ({ color, size }) => (
                    <Ionicons name="pizza" color={color} size={size} />
                ),
            }}
        />
        <Tabs.Screen
            name="shop"
            options={{
                title: 'Shop',
                tabBarIcon: ({ color, size }) => (
                    <Ionicons name="cart-outline" color={color} size={size} />
                ),
                tabBarBadge:state && state.count !== 0 ? state.count : undefined,
                tabBarBadgeStyle:{color:Colors.text400, backgroundColor:Colors.white, fontFamily:Fonts.bold, fontSize:16}
            }}
        />
        <Tabs.Screen
            name="profile"
            options={{
                title: 'Profile',
                tabBarIcon: ({ color, size }) => (
                    <Ionicons name="person-sharp" color={color} size={size} />
                ),
            }}
        />
        </Tabs>
    )
}

export default Layout

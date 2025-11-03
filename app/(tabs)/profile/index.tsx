import { CustomText } from '@/components/CustomText';
import Colors from '@/constants/colors';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


const ProfileScreen = () => {
    const {state} = useAuth()
    const { signOut } = useAuth();
    const { dispatch: cartDispatch } = useCart();
    const router = useRouter();

    const handleSignOut = async () => {
        Alert.alert(
            'Sign Out',
            'Are you sure you want to sign out?',
        [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Sign Out',
                style: 'destructive',
                onPress: async () => {
                    try {
                        // 1. Déconnexion de l'auth
                        await signOut();

                        // 2. Vider le panier
                        cartDispatch({ type: 'CLEAR_CART' });

                        // 3. Rediriger vers l'inscription
                        router.replace('/auth/sign-up');
                    } catch (error) {
                        console.error('Sign out error:', error);
                    }
                },
            },
        ]
        );
    };
    return (
        <SafeAreaView style={[styles.container,]}>
            {/* Section profil avec photo et informations */}
            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                
                    {/* Photo de profil */}
                    <View style={styles.profileSection}>
                        <View style={styles.profileImageContainer}>
                            <View style={styles.profileImage}>
                                <Image 
                                    source={require('@/assets/images/logo1.webp')} 
                                    resizeMode='cover' 
                                    style={styles.profileImage}
                                />
                            </View>
                        </View>
                        <CustomText style={styles.profileName}>{state && state.user?.name} </CustomText>
                        <CustomText style={styles.locationText}>{state && state.user?.email}</CustomText>
                    </View>

                {/* Liste des options */}
                <View style={styles.optionsList}>
                    <TouchableOpacity style={styles.optionItem}>
                        <View style={styles.optionIconContainer}>
                            <View style={styles.optionIcon}>
                                <Ionicons name='pencil-outline'size={18} color={Colors.black} />
                            </View>
                        </View>
                        <CustomText style={styles.optionText}>Edit Profile</CustomText>
                        <View style={styles.chevron}>
                            <Ionicons name='chevron-forward-outline'size={24} color={Colors.black} />
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.optionItem}>
                        <View style={styles.optionIconContainer}>
                            <View style={styles.optionIcon}>
                                <Ionicons name='card-sharp'size={18} color={Colors.black} />
                            </View>
                        </View>
                        <CustomText style={styles.optionText}>My Cart</CustomText>
                        <View style={styles.chevron}>
                            <Ionicons name='chevron-forward-outline'size={24} color={Colors.black} />
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.optionItem}>
                        <View style={styles.optionIconContainer}>
                            <View style={styles.optionIcon}>
                                <Ionicons name='heart'size={18} color={Colors.black} />
                            </View>
                        </View>
                        <CustomText style={styles.optionText}>Wishlist</CustomText>
                        <View style={styles.chevron}>
                            <Ionicons name='chevron-forward-outline'size={24} color={Colors.black} />
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.optionItem}>
                        <View style={styles.optionIconContainer}>
                            <View style={styles.optionIcon}>
                                <Ionicons name='information-circle'size={18} color={Colors.black} />
                            </View>
                        </View>
                        <CustomText style={styles.optionText}>About Us</CustomText>
                        <View style={styles.chevron}>
                            <Ionicons name='chevron-forward-outline'size={24} color={Colors.black} />
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.optionItem}>
                        <View style={styles.optionIconContainer}>
                            <View style={styles.optionIcon}>
                                <Ionicons name='settings-sharp'size={18} color={Colors.black} />
                            </View>
                        </View>
                        <CustomText style={styles.optionText}>Settings</CustomText>
                        <View style={styles.chevron}>
                            <Ionicons name='chevron-forward-outline'size={24} color={Colors.black} />
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity 
                        onPress={handleSignOut}
                        style={{paddingVertical:16, backgroundColor:Colors.secondaryColor600, borderRadius:4, marginVertical:24}}
                    >
                        <CustomText style={[styles.optionText, {color:Colors.white, textAlign:'center'}]}>SignOut</CustomText>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white,
    },
    time: {
        width: 54,
        height: 21,
    },
    timeBackground: {
        width: 28,
        height: 11,
        backgroundColor: '#000000',
        marginTop: 5,
        marginLeft: 12,
    },
    statusIcons: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    cellularSignal: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        height: 11,
        marginRight: 8,
    },
    signalBar: {
        width: 3,
        marginLeft: 2,
        backgroundColor: '#DADADA',
    },
    signal1: { height: 4 },
    signal2: { height: 6 },
    signal3: { height: 8 },
    signal4: { height: 11 },
    wifi: {
        width: 15,
        height: 11,
        marginRight: 8,
        position: 'relative',
    },
    wifiDot: {
        position: 'absolute',
        width: 4,
        height: 4,
        backgroundColor: '#DADADA',
        bottom: 0,
        left: 5.5,
    },
    wifiArc1: {
        position: 'absolute',
        width: 15,
        height: 8,
        borderWidth: 1,
        borderColor: '#DADADA',
        borderBottomWidth: 0,
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
        top: 0,
    },
    wifiArc2: {
        position: 'absolute',
        width: 10,
        height: 5,
        borderWidth: 1,
        borderColor: '#DADADA',
        borderBottomWidth: 0,
        borderTopLeftRadius: 5,
        borderTopRightRadius: 5,
        top: 3,
        left: 2.5,
    },
    battery: {
        width: 24,
        height: 11,
        position: 'relative',
    },
    batteryBody: {
        position: 'absolute',
        width: 22,
        height: 11,
        borderWidth: 1,
        borderColor: '#000000',
        borderRadius: 2,
        opacity: 0.35,
        right: 0,
    },
    batteryTip: {
        position: 'absolute',
        width: 1,
        height: 4,
        backgroundColor: '#000000',
        opacity: 0.4,
        right: 23,
        top: 3.5,
    },
    navBar: {
        height: 44,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(249, 249, 249, 0.94)',
    },
    navTitle: {
        width: 55,
        height: 22,
    },
    navTitleText: {
        fontFamily: 'Montserrat',
        fontSize: 17,
        fontWeight: '600',
        lineHeight: 22,
        textAlign: 'center',
        letterSpacing: -0.408,
        color: '#000000',
    },
    scrollView: {
        flex: 1,
    },
    profileSection: {
        alignItems: 'center',
        paddingTop: 32,
        paddingBottom: 20,
    },
    profileImageContainer: {
        marginBottom: 20,
    },
    profileImage: {
        width: 124,
        height: 125,
        borderRadius: 62,
        backgroundColor: '#E7E7E7', // Placeholder color
    },
    profileName: {
        fontFamily: 'Montserrat',
        fontSize: 20,
        fontWeight: '500',
        lineHeight: 24,
        textAlign: 'center',
        letterSpacing: -0.24,
        color: '#000000',
        marginBottom: 8,
    },
    locationText: {
        fontFamily: 'Montserrat',
        fontSize: 15,
        fontWeight: '500',
        lineHeight: 22,
        textAlign: 'center',
        letterSpacing: -0.408,
        color: '#666666',
    },
    optionsList: {
        marginHorizontal:20,
    },
    optionItem: {
        flexDirection: 'row',
        alignItems: 'center',
        height: 54,
        borderTopWidth: 0.8,
        borderBottomWidth: 0.8,
        borderColor: Colors.text50,
        backgroundColor: Colors.white,
    },
    optionIconContainer: {
        width: 37,
        alignItems: 'center',
    },
    optionIcon: {
        width: 24,
        height: 24,
        borderRadius: 14,
        backgroundColor: '#E7E7E7',
        justifyContent: 'center',
        alignItems: 'center',
    },
    paymentIcon: {
        width: 10,
        height: 7,
        backgroundColor: '#666666',
        marginTop: 1,
    },
    heartIcon: {
        width: 10,
        height: 9,
        backgroundColor: '#666666',
        marginTop: 1,
    },
    chatIcon: {
        width: 10,
        height: 10,
        backgroundColor: '#666666',
    },
    settingsIcon: {
        width: 9,
        height: 9,
        backgroundColor: '#666666',
    },
    optionText: {
        flex: 1,
        fontFamily: 'Montserrat',
        fontSize: 15,
        fontWeight: '500',
        lineHeight: 22,
        letterSpacing: -0.408,
        color: '#000000',
    },
    chevron: {
        width: 40,
        alignItems: 'center',
    },
});

export default ProfileScreen;
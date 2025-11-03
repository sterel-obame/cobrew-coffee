// app/auth/sign-in.tsx
import { CustomText } from '@/components/CustomText';
import Colors from '@/constants/colors';
import { useAuth } from '@/context/AuthContext';
import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    TextInput,
    View,
} from 'react-native';

const SignInScreen = () => {
    const router = useRouter();
    const { signIn } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

    // Validation simple
    const validate = () => {
        const newErrors: typeof errors = {};
        if (!email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = 'Email is invalid';
        }
        if (!password) {
            newErrors.password = 'Password is required';
        } else if (password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSignIn = async () => {
        if (!validate()) return;

        setIsLoading(true);
        try {
            await signIn(email, password);
            await new Promise(resolve => setTimeout(resolve, 1500)); // Simulation

            // Navigation vers l'accueil
            router.replace('/(tabs)/home');
        } catch (error) {
            // 🔒 Sécurité : ne jamais exposer de détails techniques
            Alert.alert('Sign in failed', 'Email or password is incorrect. Please try again.');
            console.error('Sign in error:', error); // Pas de données sensibles dans le log
        } finally {
            setIsLoading(false);
        }
    };

    const handleForgotPassword = () => {
        Alert.alert('Forgot Password', 'Feature coming soon.');
    };

    const handleSignUp = () => {
        router.push('/auth/sign-up');
    };

    return (
        <>
            <Stack.Screen options={{ headerShown: false }} />

            <ScrollView
                contentContainerStyle={styles.container}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                {/* Logo ou titre */}
                <View style={styles.logoContainer}>
                    <CustomText size={28} weight="bold" color={Colors.text300}>
                        Welcome back
                    </CustomText>
                    <CustomText size={16} weight="regular" color={Colors.text200} style={styles.subtitle}>
                        Sign in to your account
                    </CustomText>
                </View>

                {/* Formulaire */}
                <View style={styles.form}>
                    {/* Email */}
                    <View style={styles.inputWrapper}>
                        <TextInput
                            style={[styles.input, errors.email && styles.inputError]}
                            placeholder="Email"
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoComplete="email"
                            textContentType="emailAddress"
                            placeholderTextColor={Colors.text200}
                        />
                        {errors.email && (
                            <CustomText size={12} weight="regular" color={Colors.error}>
                                {errors.email}
                            </CustomText>
                        )}
                    </View>

                    {/* Password */}
                    <View style={styles.inputWrapper}>
                        <View style={styles.passwordContainer}>
                            <TextInput
                                style={[styles.input, errors.password && styles.inputError]}
                                placeholder="Password"
                                value={password}
                                onChangeText={setPassword}
                                secureTextEntry={!showPassword}
                                autoCapitalize="none"
                                autoComplete="password"
                                textContentType="password"
                                placeholderTextColor={Colors.text200}
                            />
                            <Pressable
                                onPress={() => setShowPassword(!showPassword)}
                                style={styles.eyeButton}
                            >
                                <Ionicons
                                    name={showPassword ? 'eye-off' : 'eye'}
                                    size={20}
                                    color={Colors.text200}
                                />
                            </Pressable>
                        </View>
                        {errors.password && (
                            <CustomText size={12} weight="regular" color={Colors.error}>
                                {errors.password}
                            </CustomText>
                        )}
                    </View>

                    {/* Forgot password */}
                    <Pressable onPress={handleForgotPassword} style={styles.forgotPassword}>
                        <CustomText size={14} weight="medium" color={Colors.secondaryColor400}>
                            Forgot password?
                        </CustomText>
                    </Pressable>

                    {/* Sign In Button */}
                    <Pressable
                        style={[styles.signInButton, isLoading && styles.signInButtonDisabled]}
                        onPress={handleSignIn}
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <ActivityIndicator size="small" color={Colors.white} />
                        ) : (
                            <CustomText size={16} weight="medium" color={Colors.white}>
                                Sign In
                            </CustomText>
                        )}
                    </Pressable>
                </View>

                {/* Divider */}
                <View style={styles.dividerContainer}>
                    <View style={styles.dividerLine} />
                    <CustomText size={14} weight="regular" color={Colors.text200} style={styles.dividerText}>
                        or continue with
                    </CustomText>
                    <View style={styles.dividerLine} />
                </View>

                {/* Social buttons (optionnel) */}
                <View style={styles.socialButtons}>
                    <Pressable style={[styles.socialButton, styles.googleButton]}>
                        <Ionicons name="logo-google" size={20} color={Colors.white} />
                        <CustomText size={14} weight="medium" color={Colors.white} style={styles.socialButtonText}>
                            Google
                        </CustomText>
                    </Pressable>
                    <Pressable style={[styles.socialButton, styles.appleButton]}>
                        <Ionicons name="logo-apple" size={20} color={Colors.white} />
                        <CustomText size={14} weight="medium" color={Colors.white} style={styles.socialButtonText}>
                            Apple
                        </CustomText>
                    </Pressable>
                </View>

                {/* Sign Up link */}
                <View style={styles.signUpContainer}>
                    <CustomText size={14} weight="regular" color={Colors.text200}>
                        Don’t have an account?{' '}
                    </CustomText>
                    <Pressable onPress={handleSignUp}>
                        <CustomText size={14} weight="medium" color={Colors.secondaryColor400}>
                            Sign up
                        </CustomText>
                    </Pressable>
                </View>
            </ScrollView>
        </>
    );
};

export default SignInScreen;

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        backgroundColor: Colors.white,
        paddingHorizontal: 24,
        paddingTop: 60,
        paddingBottom: 40,
    },
    logoContainer: {
        alignItems: 'center',
        marginBottom: 48,
    },
    subtitle: {
        marginTop: 8,
        textAlign: 'center',
    },
    form: {
        gap: 16,
        marginBottom: 32,
    },
    inputWrapper: {
        gap: 4,
    },
    input: {
        backgroundColor: Colors.text50,
        borderRadius: 4,
        paddingHorizontal: 16,
        paddingVertical: 14,
        fontSize: 16,
        color: Colors.text300,
        flex:1,
        // justifyContent:'space-between'
    },
    inputError: {
        borderColor: Colors.error,
        borderWidth: 1,
    },
    passwordContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.text50,
        borderRadius: 4,
        paddingHorizontal: 16,
    },
    eyeButton: {
        padding: 8,
    },
    forgotPassword: {
        alignSelf: 'flex-end',
    },
    signInButton: {
        backgroundColor: Colors.text300,
        borderRadius: 4,
        paddingVertical: 16,
        alignItems: 'center',
        marginTop: 8,
    },
    signInButtonDisabled: {
        opacity: 0.7,
    },
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 24,
        gap: 12,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: Colors.text50,
    },
    dividerText: {
        color: Colors.text200,
    },
    socialButtons: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 16,
        marginBottom: 32,
    },
    socialButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 4,
        gap: 8,
        minWidth: 120,
    },
    googleButton: {
        backgroundColor: '#DB4437',
    },
    appleButton: {
        backgroundColor: Colors.black,
    },
    socialButtonText: {
        color: Colors.white,
    },
    signUpContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 4,
    },
});
// app/auth/sign-up.tsx
import { CustomText } from '@/components/CustomText';
import Colors from '@/constants/colors';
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

const SignUpScreen = () => {
    const router = useRouter();
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState<{
        fullName?: string;
        email?: string;
        password?: string;
        confirmPassword?: string;
    }>({});

    // Validation du mot de passe
    const validatePassword = (pwd: string) => {
        const errors: string[] = [];
        if (pwd.length < 8) errors.push('At least 8 characters');
        if (!/[A-Z]/.test(pwd)) errors.push('One uppercase letter');
        if (!/[0-9]/.test(pwd)) errors.push('One number');
        return errors;
    };

    const validate = () => {
        const newErrors: typeof errors = {};

        if (!fullName.trim()) newErrors.fullName = 'Full name is required';
        if (!email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = 'Email is invalid';
        }
        if (!password) {
            newErrors.password = 'Password is required';
        } else {
            const pwdErrors = validatePassword(password);
            if (pwdErrors.length > 0) {
                newErrors.password = pwdErrors.join(', ');
            }
        }
        if (password !== confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSignUp = async () => {
        if (!validate()) return;

        setIsLoading(true);
        try {
            await new Promise(resolve => setTimeout(resolve, 1500)); // Simulation

            // Navigation vers l'accueil ou écran de bienvenue
            router.replace('/(tabs)/home');
        } catch (error) {
            // 🔒 Sécurité : message générique
            Alert.alert('Sign up failed', 'This email is already in use. Please try another.');
            console.error('Sign up error:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSignIn = () => {
        router.push('/auth/sign-in');
    };

    return (
        <>
            <Stack.Screen options={{ headerShown: false }} />

            <ScrollView
                contentContainerStyle={styles.container}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                {/* Titre */}
                <View style={styles.logoContainer}>
                    <CustomText size={28} weight="bold" color={Colors.text300}>
                        Create an account
                    </CustomText>
                    <CustomText size={16} weight="regular" color={Colors.text200} style={styles.subtitle}>
                        Join us today
                    </CustomText>
                </View>

                {/* Formulaire */}
                <View style={styles.form}>
                    {/* Full Name */}
                    <View style={styles.inputWrapper}>
                        <TextInput
                            style={[styles.input, errors.fullName && styles.inputError]}
                            placeholder="Full Name"
                            value={fullName}
                            onChangeText={setFullName}
                            autoCapitalize="words"
                            autoComplete="name"
                            textContentType="name"
                            placeholderTextColor={Colors.text200}
                        />
                        {errors.fullName && (
                            <CustomText size={12} weight="regular" color={Colors.error}>
                                {errors.fullName}
                            </CustomText>
                        )}
                    </View>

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

                    {/* Confirm Password */}
                    <View style={styles.inputWrapper}>
                        <View style={styles.passwordContainer}>
                            <TextInput
                                style={[styles.input, errors.confirmPassword && styles.inputError]}
                                placeholder="Confirm Password"
                                value={confirmPassword}
                                onChangeText={setConfirmPassword}
                                secureTextEntry={!showConfirmPassword}
                                autoCapitalize="none"
                                autoComplete="password"
                                textContentType="password"
                                placeholderTextColor={Colors.text200}
                            />
                            <Pressable
                                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                                style={styles.eyeButton}
                            >
                                <Ionicons
                                    name={showConfirmPassword ? 'eye-off' : 'eye'}
                                    size={20}
                                    color={Colors.text200}
                                />
                            </Pressable>
                        </View>
                        {errors.confirmPassword && (
                            <CustomText size={12} weight="regular" color={Colors.error}>
                                {errors.confirmPassword}
                            </CustomText>
                        )}
                    </View>

                    {/* Sign Up Button */}
                    <Pressable
                        style={[styles.signUpButton, isLoading && styles.signUpButtonDisabled]}
                        onPress={handleSignUp}
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <ActivityIndicator size="small" color={Colors.white} />
                        ) : (
                            <CustomText size={16} weight="medium" color={Colors.white}>
                                Sign Up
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

                {/* Social buttons */}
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

                {/* Sign In link */}
                <View style={styles.signInContainer}>
                    <CustomText size={14} weight="regular" color={Colors.text200}>
                        Already have an account?{' '}
                    </CustomText>
                    <Pressable onPress={handleSignIn}>
                        <CustomText size={14} weight="medium" color={Colors.secondaryColor400}>
                        Sign in
                        </CustomText>
                    </Pressable>
                </View>
            </ScrollView>
        </>
    );
};

export default SignUpScreen;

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
        flex:1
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
    signUpButton: {
        backgroundColor: Colors.text300,
        borderRadius: 4,
        paddingVertical: 16,
        alignItems: 'center',
        marginTop: 8,
    },
    signUpButtonDisabled: {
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
    signInContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 4,
    },
});
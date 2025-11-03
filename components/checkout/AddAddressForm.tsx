// /components/checkout/AddAddressForm.tsx
import { CustomText } from '@/components/CustomText';
import Colors from '@/constants/colors';
import React, { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

interface AddAddressFormProps {
    onClose: () => void;
    onSave: (address: { street: string; city: string; state: string; zipCode?: string }) => void;
}

export const AddAddressForm: React.FC<AddAddressFormProps> = ({ onClose, onSave }) => {
    const [street, setStreet] = useState('');
    const [city, setCity] = useState('');
    const [state, setState] = useState('');
    const [zipCode, setZipCode] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});

    const validate = () => {
        const newErrors: Record<string, string> = {};
        if (!street.trim()) newErrors.street = 'Street is required';
        if (!city.trim()) newErrors.city = 'City is required';
        if (!state.trim()) newErrors.state = 'State is required';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSave = () => {
        if (validate()) {
            onSave({ street, city, state, zipCode });
            onClose();
        }
    };

    return (
        <View style={styles.container}>
            <CustomText size={18} weight="bold" color={Colors.text300} style={styles.title}>
                Add New Address
            </CustomText>

            <View style={styles.inputWrapper}>
                <TextInput
                    style={[styles.input, errors.street && styles.inputError]}
                    placeholder="Street address"
                    value={street}
                    onChangeText={setStreet}
                    placeholderTextColor={Colors.text200}
                />
                {errors.street && <CustomText size={12} weight="regular" color={Colors.error}> {errors.street} </CustomText>}
            </View>

            <View style={styles.inputWrapper}>
                <TextInput
                    style={[styles.input, errors.city && styles.inputError]}
                    placeholder="City"
                    value={city}
                    onChangeText={setCity}
                    placeholderTextColor={Colors.text200}
                />
                {errors.city && <CustomText size={12} weight="regular" color={Colors.error}> {errors.city} </CustomText>}
            </View>

            <View style={styles.row}>
                <View style={[styles.inputWrapper, { flex: 1, marginRight: 8 }]}>
                    <TextInput
                        style={[styles.input, errors.state && styles.inputError]}
                        placeholder="State"
                        value={state}
                        onChangeText={setState}
                        placeholderTextColor={Colors.text200}
                    />
                    {errors.state && <CustomText size={12} weight="regular" color={Colors.error}> {errors.state} </CustomText>}
                </View>
                <View style={[styles.inputWrapper, { flex: 0.6 }]}>
                    <TextInput
                        style={styles.input}
                        placeholder="ZIP"
                        value={zipCode}
                        onChangeText={setZipCode}
                        placeholderTextColor={Colors.text200}
                        keyboardType="numeric"
                    />
                </View>
            </View>

            <View style={styles.buttonRow}>
                <Pressable style={[styles.button, styles.cancelButton]} onPress={onClose}>
                    <CustomText size={16} weight="medium" color={Colors.text300}>
                        Cancel
                    </CustomText>
                </Pressable>
                <Pressable
                    style={[styles.button, styles.saveButton]}
                    onPress={handleSave}
                >
                    <CustomText size={16} weight="medium" color={Colors.white}>
                        Save Address
                    </CustomText>
                </Pressable>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: Colors.white,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
    },
    title: {
        marginBottom: 20,
        textAlign: 'center',
    },
    inputWrapper: {
        marginBottom: 8,
    },
    input: {
        backgroundColor: Colors.text50,
        borderRadius: 4,
        paddingHorizontal: 16,
        paddingVertical: 12,
        color: Colors.text300,
    },
    inputError: {
        borderColor: Colors.error,
        borderWidth: 1,
    },
    row: {
        flexDirection: 'row',
        gap: 8,
    },
    buttonRow: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 20,
    },
    button: {
        flex: 1,
        paddingVertical: 14,
        borderRadius: 4,
        alignItems: 'center',
    },
    cancelButton: {
        backgroundColor: Colors.text50,
    },
    saveButton: {
        backgroundColor: Colors.text300,
    },
});
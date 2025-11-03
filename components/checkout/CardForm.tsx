// /components/checkout/CardForm.tsx
import Colors from '@/constants/colors';
import { usePayment } from '@/context/PaymentContext';
import React, { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import CreditCardPreview from '../CreditCardPreview';
import { CustomText } from '../CustomText';
import ToggleSwitch from '../ToggleSwitch';

interface CardFormProps {
    onValidChange: (isValid: boolean) => void;
    onSubmit: (cardData: {
        number: string;
        holder: string;
        expiry: string;
        cvv: string;
        save: boolean;
    }) => void;
    onClose:()=>void;
}

export const CardForm: React.FC<CardFormProps> = ({ onValidChange, onSubmit, onClose }) => {
    const [number, setNumber] = useState('');
    const [holder, setHolder] = useState('');
    const [expiry, setExpiry] = useState('');
    const [cvv, setCvv] = useState('');
    const [saveCard, setSaveCard] = useState(false);
    const { dispatch: paymentDispatch } = usePayment();

    // Validation en temps réel
    const isCardValid = number.replace(/\s/g, '').length >= 13 && holder.trim() !== '' && expiry.length === 5 && cvv.length >= 3;
    React.useEffect(() => {
        onValidChange(isCardValid);
    }, [isCardValid, onValidChange]);

    const formatExpiry = (text: string) => {
        const cleaned = text.replace(/\D/g, '');
        if (cleaned.length >= 3) {
        return `${cleaned.slice(0, 2)}/${cleaned.slice(2, 4)}`;
        }
        return cleaned;
    };

    const formatCardNumber = (text: string) => {
        const cleaned = text.replace(/\D/g, '');
        const match = cleaned.match(/(\d{0,4})(\d{0,4})(\d{0,4})(\d{0,4})/);
        if (!match) return '';
        return [match[1], match[2], match[3], match[4]].filter(Boolean).join(' ');
    };

    const handleSubmit = () => {
        if (isCardValid) {
            const cardData = {
                number: number.replace(/\s/g, ''),
                holder,
                expiry,
                cvv,
                save: saveCard,
            };

            if (saveCard) {
                const last4 = cardData.number.slice(-4);
                const brand = cardData.number.startsWith('4') ? 'visa' : 'unknown';
                const [expMonth, expYear] = cardData.expiry.split('/').map(Number);

                paymentDispatch({
                    type: 'ADD_CARD',
                    payload: { last4, brand, expMonth, expYear, holder: cardData.holder },
                });
            }

            onSubmit(cardData); // ← appelé après sauvegarde
        }
    };

    return (
        <View style={styles.container}>
        {/* Aperçu de la carte */}
        <CreditCardPreview
            cardNumber={number}
            cardHolder={holder}
            expiryDate={expiry}
        />

        {/* Formulaire */}
        <TextInput
            style={styles.input}
            placeholder="Card number"
            value={number}
            onChangeText={(t) => setNumber(formatCardNumber(t))}
            keyboardType="numeric"
            placeholderTextColor={Colors.text200}
        />
        <TextInput
            style={styles.input}
            placeholder="Cardholder name"
            value={holder}
            onChangeText={setHolder}
            placeholderTextColor={Colors.text200}
        />
        <View style={styles.row}>
            <TextInput
                style={[styles.input, { flex: 1, marginRight: 8 }]}
                placeholder="MM/YY"
                value={expiry}
                onChangeText={(t) => setExpiry(formatExpiry(t))}
                keyboardType="numeric"
                placeholderTextColor={Colors.text200}
            />
            <TextInput
                style={[styles.input, { flex: 0.6 }]}
                placeholder="CVV"
                value={cvv}
                onChangeText={setCvv}
                keyboardType="numeric"
                placeholderTextColor={Colors.text200}
            />
        </View>

        {/* Toggle */}
        <View style={styles.toggleContainer}>
            <ToggleSwitch
                value={saveCard}
                onValueChange={setSaveCard}
                label="Save card for future payments"
            />
        </View>

            {/* Bouton Submit (optionnel, géré par l'écran parent) */}
            <View style={styles.buttonRow}>
                <Pressable style={[styles.button, styles.cancelButton]} onPress={onClose}>
                    <CustomText size={16} weight="medium" color={Colors.text300}>
                        Cancel
                    </CustomText>
                </Pressable>
                <Pressable
                    style={[styles.button, styles.saveButton]}
                    onPress={handleSubmit}
                    disabled={!isCardValid}
                >
                    <CustomText size={16} weight="medium" color={Colors.white}>
                    {saveCard ? 'Save & Use Card' : 'Use Card'}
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
    input: {
        backgroundColor: Colors.text50,
        borderRadius: 4,
        paddingHorizontal: 16,
        paddingVertical: 16,
        marginBottom: 12,
        color: Colors.text300,
    },
    row: {
        flexDirection: 'row',
        gap: 8,
    },
    toggleContainer: {
        marginTop: 16,
        marginBottom: 20,
    },
    buttonRow: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 20,
    },
    button: {
        flex: 1,
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: 'center',
    },
        cancelButton: {
        backgroundColor: Colors.text50,
    },
        saveButton: {
        backgroundColor: Colors.text300,
    },
});
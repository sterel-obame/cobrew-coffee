import React from 'react';
import {
    ActivityIndicator,
    StyleSheet,
    Text,
    TouchableOpacity,
    ViewStyle,
} from 'react-native';

interface ButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary';
    loading?: boolean;
    disabled?: boolean;
    style?: ViewStyle;
}

const Button: React.FC<ButtonProps> = ({
    title,
    onPress,
    variant = 'primary',
    loading = false,
    disabled = false,
    style,
}) => {
    return (
        <TouchableOpacity
            style={[
                styles.button,
                styles[`button_${variant}`],
                disabled && styles.button_disabled,
                style,
            ]}
            onPress={onPress}
            disabled={disabled || loading}
        >
        {loading ? (
            <ActivityIndicator 
                size="small" 
                color={variant === 'primary' ? '#FFFFFF' : '#32221A'} 
            />
        ) : (
            <Text 
                style={[
                    styles.text,
                    styles[`text_${variant}`],
                    disabled && styles.text_disabled,
                ]}
            >
                {title}
            </Text>
        )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        borderRadius: 4,
        paddingVertical: 16,
        paddingHorizontal: 24,
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 46,
    },
    button_primary: {
        backgroundColor: '#32221A',
    },
    button_secondary: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: '#32221A',
    },
    button_disabled: {
        backgroundColor: '#CCCCCC',
        borderColor: '#CCCCCC',
    },
    text: {
        fontFamily: 'Open Sans',
        fontSize: 16,
        fontWeight: '600',
        lineHeight: 22,
        textAlign: 'center',
    },
    text_primary: {
        color: '#FFFFFF',
    },
    text_secondary: {
        color: '#32221A',
    },
    text_disabled: {
        color: '#999999',
    },
});

export default Button;
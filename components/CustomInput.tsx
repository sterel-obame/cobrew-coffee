import React from 'react';
import {
    StyleSheet,
    Text,
    TextInput,
    TextInputProps,
    View,
    ViewStyle,
} from 'react-native';

interface CustomInputProps extends TextInputProps {
    label?: string;
    error?: string;
    containerStyle?: ViewStyle;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
}

const CustomInput: React.FC<CustomInputProps> = ({
    label,
    error,
    containerStyle,
    leftIcon,
    rightIcon,
    style,
    onFocus,
    onBlur,
    ...props
}) => {
    const [isFocused, setIsFocused] = React.useState(false);

    const handleFocus = (e: any) => {
        setIsFocused(true);
        onFocus?.(e);
    };

    const handleBlur = (e: any) => {
        setIsFocused(false);
        onBlur?.(e);
    };

    return (
        <View style={[styles.container, containerStyle]}>
        {label && <Text style={styles.label}>{label}</Text>}
        
        <View style={[
            styles.inputContainer,
            isFocused && styles.inputContainerFocused,
            error && styles.inputContainerError,
        ]}>
            {leftIcon && <View style={styles.leftIcon}>{leftIcon}</View>}
            
            <TextInput
                style={[
                    styles.input,
                    leftIcon && styles.inputWithLeftIcon,
                    rightIcon && styles.inputWithRightIcon,
                    style,
                ]}
                placeholderTextColor="#999"
                onFocus={handleFocus}
                onBlur={handleBlur}
                {...props}
            />
            
            {rightIcon && <View style={styles.rightIcon}>{rightIcon}</View>}
        </View>
        
            {error && <Text style={styles.errorText}>{error}</Text>}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
    },
    label: {
        fontFamily: 'Open Sans',
        fontSize: 14,
        fontWeight: '600',
        lineHeight: 19,
        color: '#32221A',
        marginBottom: 8,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E1DCDA',
        borderRadius: 4,
        overflow: 'hidden',
    },
    inputContainerFocused: {
        borderColor: '#D08264',
        borderWidth: 2,
    },
    inputContainerError: {
        borderColor: '#FF3B30',
    },
    input: {
        flex: 1,
        paddingHorizontal: 16,
        paddingVertical: 12,
        fontSize: 16,
        fontFamily: 'Open Sans',
        color: '#32221A',
        minHeight: 48,
    },
    inputWithLeftIcon: {
        paddingLeft: 8,
    },
    inputWithRightIcon: {
        paddingRight: 8,
    },
    leftIcon: {
        paddingLeft: 12,
    },
    rightIcon: {
        paddingRight: 12,
    },
    errorText: {
        fontFamily: 'Open Sans',
        fontSize: 12,
        fontWeight: '400',
        color: '#FF3B30',
        marginTop: 4,
    },
});

export default CustomInput;
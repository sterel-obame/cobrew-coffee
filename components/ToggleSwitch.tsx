import React from 'react';
import {
    Animated,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

interface ToggleSwitchProps {
    value: boolean;
    onValueChange: (value: boolean) => void;
    label?: string;
}

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
    value,
    onValueChange,
    label,
}) => {
    const translateX = React.useRef(new Animated.Value(value ? 16 : 0)).current;

    React.useEffect(() => {
        Animated.spring(translateX, {
            toValue: value ? 16 : 0,
            useNativeDriver: true,
            damping: 15,
        }).start();
    }, [value]);

    return (
        <TouchableOpacity
            style={styles.container}
            onPress={() => onValueChange(!value)}
            activeOpacity={0.7}
        >
            <View style={styles.switchContainer}>
                <View style={[styles.track, value && styles.trackActive]}>
                    <Animated.View
                        style={[
                            styles.thumb,
                            {
                                transform: [{ translateX }],
                            },
                        ]}
                    />
                </View>
            </View>
            {label && <Text style={styles.label}>{label}</Text>}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    switchContainer: {
        marginRight: 12,
    },
    track: {
        width: 51,
        height: 31,
        borderRadius: 15.5,
        backgroundColor: '#E5E5EA',
        padding: 2,
        justifyContent: 'center',
    },
    trackActive: {
        backgroundColor: '#34C759',
    },
    thumb: {
        width: 27,
        height: 27,
        borderRadius: 13.5,
        backgroundColor: '#FFFFFF',
        shadowColor: '#000',
        shadowOffset: {
        width: 0,
        height: 2,
        },
        shadowOpacity: 0.2,
        shadowRadius: 2,
        elevation: 2,
    },
    label: {
        fontFamily: 'Open Sans',
        fontSize: 16,
        fontWeight: '400',
        color: '#32221A',
        flex: 1,
    },
});

export default ToggleSwitch;
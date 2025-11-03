import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface InfoRowProps {
    label: string;
    value: string;
    isLast?: boolean;
}

const InfoRow: React.FC<InfoRowProps> = ({ label, value, isLast = false }) => {
    return (
        <View style={[styles.container, !isLast && styles.borderBottom]}>
            <Text style={styles.label}>{label}</Text>
            <Text style={styles.value}>{value}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 8,
    },
    borderBottom: {
        borderBottomWidth: 1,
        borderBottomColor: '#F6F5F4',
    },
    label: {
        fontFamily: 'Open Sans',
        fontSize: 16,
        fontWeight: '400',
        lineHeight: 22,
        color: '#5F5752',
        flex: 1,
    },
    value: {
        fontFamily: 'Open Sans',
        fontSize: 16,
        fontWeight: '400',
        lineHeight: 22,
        color: '#5F5752',
        textAlign: 'right',
        flex: 1,
    },
});

export default InfoRow;
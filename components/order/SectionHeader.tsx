import React from 'react';
import { StyleSheet, Text } from 'react-native';

interface SectionHeaderProps {
    title: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ title }) => {
    return (
        <Text style={styles.header}>{title}</Text>
    );
};

const styles = StyleSheet.create({
    header: {
        fontFamily: 'Open Sans',
        fontSize: 14,
        fontWeight: '600',
        lineHeight: 19,
        color: '#32221A',
        marginBottom: 16,
    },
});

export default SectionHeader;
import { CustomText } from '@/components/CustomText'; // ajustez le chemin si nécessaire
import Colors from '@/constants/colors';
import React from 'react';
import { StyleProp, StyleSheet, TextStyle, View, ViewStyle } from 'react-native';

interface ProgressBarWithLabelsProps {
    progress: number; // entre 0 et 1 (ex: 0.95 pour 95%)
    leftLabel: string;
    rightLabel: string;
    containerStyle?: StyleProp<ViewStyle>;
    leftLabelStyle?: StyleProp<TextStyle>;
    rightLabelStyle?: StyleProp<TextStyle>;
    barHeight?: number;
}

export const ProgressBarWithLabels: React.FC<ProgressBarWithLabelsProps> = ({
    progress,
    leftLabel,
    rightLabel,
    containerStyle,
    leftLabelStyle,
    rightLabelStyle,
    barHeight = 8,
}) => {
    const clampedProgress = Math.min(1, Math.max(0, progress));

    return (
        <View style={[styles.container, containerStyle]}>
            {/* Jauge */}
            <View style={[styles.progressBar, { height: barHeight }]}>
                <View
                    style={[
                        styles.progressFill,
                        { width: `${clampedProgress * 100}%`, height: barHeight },
                    ]}
                />
            </View>

            {/* Conteneur des textes en dessous */}
            <View style={styles.labelsContainer}>
                <CustomText size={14} color={Colors.text300} weight='bold' style={[styles.leftLabel, leftLabelStyle]}>{leftLabel}</CustomText>
                <CustomText size={14} color={Colors.text200} weight='medium' style={[styles.rightLabel, rightLabelStyle]}>{rightLabel}</CustomText>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
    },
    progressBar: {
        backgroundColor: '#EFD5CB', // fond total
        borderRadius: 4,
        overflow: 'hidden',
        marginBottom: 16, // espace entre jauge et textes
    },
    progressFill: {
        backgroundColor: '#66331F', // niveau de chargement
        height: '100%',
    },
    labelsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
    },
    leftLabel: {
        textAlign: 'left',
    },
    rightLabel: {
        textAlign: 'right',
    },
});
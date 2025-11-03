import { Fonts } from "@/constants/fonts";
import React from "react";
import { StyleProp, StyleSheet, Text, TextProps, TextStyle } from "react-native";


interface CustomTextProps extends TextProps {
    children: React.ReactNode;
    size?: number;
    color?: string;
    weight?: keyof typeof Fonts; // 'regular' | 'bold' | 'medium'
    align?: "left" | "center" | "right" | "justify";
    maxChars?: number; // ← Nouvelle prop : troncature par nombre de caractères
    numberOfLines?: number; // nombre maximum de lignes à afficher (avec troncature automatique)
    style?: StyleProp<TextStyle>;
}

export const CustomText: React.FC<CustomTextProps> = ({
    children,
    size = 16,
    color = "#000",
    weight = "regular",
    align = "left",
    maxChars,
    numberOfLines = 1,
    style,
    ...rest
}) => {

    // Convertir children en chaîne de caractères (sécurité)
    const textContent = React.Children.toArray(children)
        .map(child => (typeof child === 'string' || typeof child === 'number' ? String(child) : ''))
        .join('');

    // Appliquer la troncature si maxChars est défini
    const displayText = maxChars && textContent.length > maxChars
        ? textContent.substring(0, maxChars) + '...'
        : textContent;

    return (
        <Text
            numberOfLines={numberOfLines}
            ellipsizeMode="tail"
            style={[
                styles.base,
                {
                    fontSize: size,
                    color,
                    textAlign: align,
                    fontFamily: Fonts[weight],
                },
                style,
            ]}
            {...rest}
        >
            {displayText}
        </Text>
    );
};

const styles = StyleSheet.create({
        base: {
            includeFontPadding: false,
            textAlignVertical: "center",
        },
    });

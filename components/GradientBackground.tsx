import { LinearGradient, LinearGradientProps } from "expo-linear-gradient";
import React from "react";
import { StyleSheet } from "react-native";

interface GradientBackgroundProps {
    children?: React.ReactNode;
    colors?: LinearGradientProps["colors"]; // Liste de couleurs personnalisables
    start?: LinearGradientProps["start"];
    end?: LinearGradientProps["end"];
    locations?: LinearGradientProps["locations"];
    style?: LinearGradientProps["style"];
}

export const GradientBackground: React.FC<GradientBackgroundProps> = ({
    children,
    colors = [
        "#FF0000",
        "#FF7F00",
        "#FFFF00",
        "#00FF00",
        "#0000FF",
        "#8B00FF",
    ] as const,
    start = { x: 0, y: 0 },
    end = { x: 1, y: 1 },
    locations,
    style,
}) => {
    return (
        <LinearGradient
            colors={colors}
            start={start}
            end={end}
            locations={locations}
            style={[styles.container, style]}
        >
            {children}
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: {
        // flex: 1,
    },
});

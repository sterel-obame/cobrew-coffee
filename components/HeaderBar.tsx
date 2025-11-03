import { CustomText } from "@/components/CustomText";
import Colors from "@/constants/colors";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

interface HeaderBarProps {
    title: string;
    colorTitle?: string;
    onBackPress?: () => void;
    rightIconName?: keyof typeof Ionicons.glyphMap; // Nom d’icône Ionicons (ex: "notifications-outline")
    onRightPress?: () => void;
    showRightIcon?: boolean;
    borderWidth?: number;
    borderColor?: string;
    iconColor?: string;
    colorLeftIcon?: string;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
    title,
    onBackPress,
    rightIconName = "notifications-outline",
    onRightPress,
    showRightIcon = true,
    borderWidth=1,
    borderColor,
    iconColor=Colors.black,
    colorTitle=Colors.black,
    colorLeftIcon=Colors.black

}) => {
    return (
        <View style={styles.container}>
            {/* Partie gauche */}
            <View style={styles.leftSection}>
                <TouchableOpacity onPress={onBackPress} style={styles.backButton}>
                    <Ionicons name="chevron-back" size={22} color={colorLeftIcon} />
                </TouchableOpacity>
                <CustomText size={20} weight="bold" color={colorTitle}>
                    {title}
                </CustomText>
            </View>

            {/* Partie droite (optionnelle) */}
            {showRightIcon && (
                <TouchableOpacity onPress={onRightPress} style={styles.rightIconWrapper}>
                    <View style={[styles.iconCircle, {borderColor:borderColor, borderWidth:borderWidth}]}>
                        <Ionicons name={rightIconName} size={22} color={iconColor} />
                    </View>
                </TouchableOpacity>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: "100%",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        height: 48,
        marginTop:0,
        paddingTop:0,
    },
    leftSection: {
        flexDirection: "row",
        alignItems: "center",
        marginLeft:14
    },
    backButton: {
        justifyContent: "center",
        alignItems: "center",
    },
    rightIconWrapper: {
        justifyContent: "center",
        alignItems: "center",
    },
    iconCircle: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(252, 248, 245, 0.2)",
        marginRight:20,
    },
});

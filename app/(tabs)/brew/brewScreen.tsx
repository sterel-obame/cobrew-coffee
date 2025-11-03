import { CustomText } from "@/components/CustomText";
import { HeaderBar } from "@/components/HeaderBar";
import Colors from "@/constants/colors";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
    Image,
    StyleSheet,
    TouchableOpacity,
    View
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";


const BrewScreen = () => {
    const {top} = useSafeAreaInsets();
    const [selectedOption, setSelectedOption] = useState("Brew");
    const { back } = useRouter();
    const { id, name, size, image } = useLocalSearchParams();
    
    return (
        <View style={[  styles.safeArea, { paddingTop: top }]}>
            {/* Dégradé de fond */}
            <LinearGradient
                colors={[
                    "#070B11",
                    "#1E1C1D",
                    "#382F2B",
                    "#2F2826",
                    "#3C322D",
                    "#1B1A1C",
                ]}
                style={styles.gradient}
            />

            {/* Contenu principal */}
            <View style={styles.container}>
                {/* Header */}
                <View style={{marginLeft:8}}>
                    <HeaderBar
                        title="Brew"
                        colorTitle={Colors.white}
                        colorLeftIcon={Colors.white}
                        onBackPress={() => back()}
                        rightIconName="notifications-outline"
                        onRightPress={() => console.log("Notification pressed")}
                        showRightIcon={false}
                    />
                </View>

                {/* Bloc café */}
                <View style={styles.coffeeBlock}>
                    <View style={styles.coffeeRow}>
                        <View style={styles.imageWrapper}>
                            <Image
                                source={require("@/assets/images/pngwing1.png")}
                                style={styles.image}
                                resizeMode="contain"
                            />
                        </View>
                        <View style={styles.infoBlock}>
                            <CustomText size={16} weight="medium" color="#E1DCDA">
                                {name}
                            </CustomText>
                            <CustomText size={14} weight="regular" color="#E1DCDA">
                                {size}
                            </CustomText>
                        </View>
                    </View>

                    {/* Segmented Control */}
                    <View style={styles.segmentedControl}>
                        <TouchableOpacity
                            style={[
                                styles.segmentOption,
                                selectedOption === "Brew" && styles.segmentActive,
                            ]}
                            onPress={() => setSelectedOption("Brew")}
                        >
                            <CustomText
                                size={16}
                                weight={selectedOption === "Brew" ? "medium" : "regular"}
                                color="#FEFEFD"
                            >
                                Brew
                            </CustomText>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[
                                styles.segmentOption,
                                selectedOption === "Schedule" && styles.segmentActive,
                            ]}
                            onPress={() => setSelectedOption("Schedule")}
                        >
                            <CustomText
                                size={16}
                                weight={selectedOption === "Schedule" ? "medium" : "regular"}
                                color="#FEFEFD"
                            >
                                Schedule
                            </CustomText>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Image centrale */}
                <View style={styles.centerImageContainer}>
                    <View style={styles.outerCircle} />
                    <View style={styles.innerCircle} />
                    <Image
                        source={require("@/assets/images/coffee.png")}
                        style={styles.centerImage}
                        resizeMode="contain"
                    />
                </View>

                {/* Bouton principal */}
                <View style={styles.footer}>
                    <TouchableOpacity style={styles.mainButton}>
                        <Ionicons name="add" size={18} color={Colors.text300} />
                        <CustomText
                            size={16}
                            weight="medium"
                            color={Colors.text300}
                            style={{ marginLeft: 8 }}
                        >
                            Start
                        </CustomText>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};
export default BrewScreen;
const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#070B11",
    },
    gradient: {
        ...StyleSheet.absoluteFillObject,
    },
    container: {
        flex: 1,
        // paddingTop: 16,
        justifyContent: "space-between",
    },
    coffeeBlock: {
        paddingHorizontal: 24,
        gap: 16,
    },
    coffeeRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 16,
    },
    imageWrapper: {
        width: 64,
        height: 64,
        backgroundColor: "#F6F5F4",
        borderRadius: 64,
        justifyContent: "center",
        alignItems: "center",
    },
    image: {
        width: 48,
        height: 48,
    },
    infoBlock: {
        justifyContent: "center",
        gap: 4,
    },
    segmentedControl: {
        flexDirection: "row",
        backgroundColor: "rgba(118,118,128,0.24)",
        borderRadius: 4,
        padding: 4,
    },
    segmentOption: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        height: 32,
        borderRadius: 4,
    },
    segmentActive: {
        backgroundColor: "#636366",
    },
    centerImageContainer: {
        // width: width, il empêche le centrage
        height: 340,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 24,
    },
    outerCircle: {
        position: "absolute",
        width: 305,
        height: 305,
        borderRadius: 152,
        backgroundColor: "#E1DCDA",
        opacity: 0.3,
    },
    innerCircle: {
        position: "absolute",
        width: 200,
        height: 200,
        borderRadius: 100,
        backgroundColor: "#5F5752",
        opacity: 0.4,
    },
    centerImage: {
        width: 198,
        height: 178,
    },
    footer: {
        paddingHorizontal: 24,
        paddingBottom: 32,
    },
    mainButton: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#E1DCDA",
        borderRadius: 4,
        paddingVertical: 12,
    },
});

// SplashDesign.tsx
import React from "react";
import { Image, StyleSheet, View, } from "react-native";
import { CustomText } from "./CustomText";
import { GradientBackground } from "./GradientBackground";

export default function SplashDesign() {
    return (
        <View style={styles.container}>
            <GradientBackground
                // colors={gradientColors}
                colors={['#070B11', '#1E1C1D', '#382F2B', '#2F2826', '#3C322D', '#1B1A1C']}
                start={{ x: 0.1, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.gradient}
            >
                <View style={{flex:1, justifyContent:'center', alignItems:'center'}}>
                    <CustomText weight="bold" size={24} color="#F6F5F4">
                        Cobrew
                    </CustomText>
                    <Image
                        source={require('@/assets/images/logo2.png')}
                        width={72}
                        height={72}
                        style={{resizeMode:'contain', width:70, height:70, marginTop:24}}
                    />
                </View>
            </GradientBackground>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex:1,
        alignItems: "center",
        justifyContent: "center",
    },
    gradient: {
        flex: 1,
        width: "100%",
        height: "100%",
        // borderRadius: rw(35),
        overflow: "hidden",
    },

});

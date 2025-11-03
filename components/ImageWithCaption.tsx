import { CustomText } from '@/components/CustomText'; // ajustez le chemin selon votre structure
import Colors from '@/constants/colors';
import { Fonts } from '@/constants/fonts';
import React from 'react';
import { Image, ImageSourcePropType, ImageURISource, StyleSheet, View } from 'react-native';

interface ImageWithCaptionProps {
    imageSource: ImageSourcePropType | ImageURISource; // supporte local et distant
    caption: string;
    imageSize?: number;        // diamètre de l'image interne (ex: 43)
    containerSize?: number;    // diamètre du cercle de fond (ex: 64)
    captionSize?: number;
    captionColor?: string;
    maxChars?: number; // nombre maximum de caractères pour la légende
    captionWeight?: keyof typeof Fonts; // 'regular' | 'bold' | 'medium'
}

export const ImageWithCaption: React.FC<ImageWithCaptionProps> = ({
    imageSource,
    caption,
    imageSize = 43,
    containerSize = 64,
    captionSize = 12,
    captionColor = Colors.white,
    captionWeight = 'regular',
    maxChars,
}) => {
    return (
        <View style={styles.container}>
            <View
                style={[
                    styles.imageContainer,
                    { width: containerSize, height: containerSize, borderRadius: containerSize / 2 },
                ]}
            >
                <Image
                    source={imageSource}
                    style={[
                        styles.image,
                        { width: imageSize, height: imageSize, borderRadius: imageSize / 2 },
                    ]}
                    resizeMode="cover"
                />
            </View>
            <CustomText
                weight={captionWeight}
                size={captionSize}
                color={captionColor}
                style={styles.caption}
                maxChars={maxChars}
            >
                {caption}
            </CustomText>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    imageContainer: {
        backgroundColor: Colors.white,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    image: {
        padding: 8, // Note: padding n’a pas d’effet sur <Image> → on le supprime ou on gère via margin/container
    },
    caption: {
        marginBottom: 4,
        textAlign: 'center',
    },
});
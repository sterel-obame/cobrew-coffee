import { CustomText } from '@/components/CustomText'
import { GradientBackground } from '@/components/GradientBackground'
import { ImageWithCaption } from '@/components/ImageWithCaption'
import { PersistentCartWidget } from '@/components/PersistentCartWidget'
import { ProductItem } from '@/components/ProductItem'
import { ProgressBarWithLabels } from '@/components/ProgressBarWithLabels'
import Colors from '@/constants/colors'
import React from 'react'
import { FlatList, ListRenderItem, StyleSheet, View } from 'react-native'

// Type pour les données
type CategoryItem = {
    id: string;
    title: string;
    image: any; // ou ImageSourcePropType | { uri: string }
};

// Données d'exemple
const CATEGORIES: CategoryItem[] = [
    {id: '1',title: 'Espresso',image: require('@/assets/images/pngwing1.png')},
    {id: '2',title: 'Latte',image: require('@/assets/images/pngwing2.png')},
    {id: '3',title: 'Americano',image: require('@/assets/images/pngwing3.png')},
    {id: '4',title: 'Iced',image: require('@/assets/images/pngwing4.png')},
    {id: '5',title: 'Tradicional',image: require('@/assets/images/pngwing1.png')},
    {id: '6',title: 'Double Shot',image: require('@/assets/images/pngwing3.png')},
  // Ajoutez autant d’éléments que vous voulez
];

type Product = {
    id: string;
    name: string;
    size: string;
    price: string;
    // image: any;
    imageSource: any; // URL string ou require()
    onAddPress?: () => void;
};

const PRODUCTS: Product[] = [
    { id: '1', name: 'Brazil Blend Arabica', size: '240g', price: '11', imageSource: require('@/assets/images/p1.png') },
    { id: '2', name: 'Artisan Coffee Retail Pack', size: '450g', price: '12', imageSource: require('@/assets/images/p2.png') },
    { id: '3', name: 'Matte Thermal Carafe', size: '800ml', price: '31', imageSource: require('@/assets/images/p3.png') },
    { id: '4', name: 'Artisan Coffee Retail Pack', size: '240g', price: '11', imageSource: require('@/assets/images/p4.png') },
    { id: '5', name: 'Espresso Mug ', size: '50ml', price: '9', imageSource: require('@/assets/images/p5.png') },
    { id: '6', name: 'Brazil Blend Arabica ', size: '240g', price: '11', imageSource: require('@/assets/images/p6.png') },
];

const HomeIndex = () => {
    const renderItem: ListRenderItem<CategoryItem> = ({ item }) => (
        <ImageWithCaption
            imageSource={item.image}
            caption={item.title}
            containerSize={64}
            imageSize={43}
            captionSize={12}
            captionColor={Colors.white}
            maxChars={11}
        />
    );

    const handleAddPress = (productId: string) => {
        // Implémentez votre logique (ex: ajouter au panier)
    };

    return (
        <View style={[  styles.container, ]}>
            {/* Recently Crafted */}
            <View style={{width:'100%',}}>
                <GradientBackground
                    colors={['#373d47ff', '#312c2fff', '#614e46ff', '#2F2826', '#3C322D', '#1B1A1C']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={{paddingLeft:24,}}
                >
                    <CustomText weight='bold' size={24} color={Colors.white} style={{marginVertical:24}}>Recently Crafted</CustomText>
                    <View style={{paddingBottom:24,}}>
                        <FlatList
                            data={CATEGORIES}
                            renderItem={renderItem}
                            keyExtractor={(item) => item.id}
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            // Optimisations :
                            initialNumToRender={6}
                            maxToRenderPerBatch={4}
                            windowSize={10}
                            removeClippedSubviews={true}
                            // Espacement entre les éléments
                            contentContainerStyle={styles.flatListContent}
                        />
                    </View>
                </GradientBackground>
            </View>

            <View style={{paddingHorizontal:24, flex:1,}}>
                <CustomText weight='bold' size={16} color={Colors.text300} style={{marginVertical:24}}>My machine</CustomText>
                <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginBottom:32, gap:16}}>
                    <View style={{flex:1, }}>
                        <ProgressBarWithLabels
                            progress={0.95} // 95%
                            leftLabel="Water"
                            rightLabel="Good"
                            barHeight={10}
                        />
                    </View>
                    <View style={{flex:1,}}>
                        <ProgressBarWithLabels
                            progress={0.10} // 10%
                            leftLabel="Beans"
                            rightLabel="Low"
                            barHeight={10}
                        />
                    </View>
                </View>

                <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginBottom:24}}>
                    <CustomText weight='bold' size={16} color={Colors.text300} style={{marginBottom:12}}>Top sellers</CustomText>
                    <View style={{flexDirection:'row', justifyContent:'space-evenly', alignItems:'center', gap:8,}}>
                        <CustomText weight='bold' size={14} color={Colors.text300} style={{marginBottom:12}}>All </CustomText>
                        <CustomText weight='regular' size={14} color={Colors.text200} style={{marginBottom:12}}>Beans</CustomText>
                        <CustomText weight='regular' size={14} color={Colors.text200} style={{marginBottom:12}}>Acessories</CustomText>
                    </View>
                </View>

                <View style={{flex:1,}}>
                    <FlatList
                        data={PRODUCTS}
                        keyExtractor={(item) => item.id}
                        renderItem={({ item }) => (
                            <ProductItem
                                id={item.id}
                                imageSource={item.imageSource}
                                name={item.name}
                                size={item.size}
                                price={item.price}
                                onAddPress={() => handleAddPress(item.id)}
                            />
                        )}
                        contentContainerStyle={styles.flatList2Content}
                        // Optimisations
                        initialNumToRender={8}
                        maxToRenderPerBatch={4}
                        windowSize={10}
                        showsVerticalScrollIndicator={false}
                        horizontal={false}
                        ListFooterComponent={<CustomText size={24} color={Colors.text400} weight='bold' style={{textAlign:'center', paddingBottom:16}}>You&apos;ve reached the end!</CustomText>}
                    />
                </View>
            </View>

            {/* le widget du panier "Go to cart" */}
            <PersistentCartWidget />
        </View>
    )
}

export default HomeIndex

const styles = StyleSheet.create({
    container:{
        flex:1,
        // justifyContent:'center',
        // alignItems:'center',
        backgroundColor:Colors.white,
    },
    flatListContent: {
        gap: 12, // espace entre les éléments (React Native ≥0.71)
    },
    flatList2Content: {
        // paddingHorizontal: 16,
        gap: 16, // ← espace de 16 entre chaque produit
    },
})

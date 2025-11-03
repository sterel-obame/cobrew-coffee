import { CategoryCard } from '@/components/CategoryCard';
import { CustomText } from '@/components/CustomText';
import { PersistentCartWidget } from '@/components/PersistentCartWidget';
import { ProductItem } from '@/components/ProductItem';
import Colors from '@/constants/colors';
import { CATEGORIES, PRODUCTS } from '@/constants/shopData';
import React, { useState } from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';


// 🔸 On garde les "quick filters" en dur, mais liés aux tags
const QUICK_FILTERS = [
    { id: 'all', label: 'All' },
    { id: 'beans', label: 'Beans' },
    { id: 'accessories', label: 'Accessories' },
];
const ShopIndex = () => {
    const {top} = useSafeAreaInsets();

    // 🔸 État pour la catégorie sélectionnée (via les cartes)
    const [activeCategory, setActiveCategory] = useState<string>('all');
    // 🔸 État pour le filtre rapide (beans, accessories, etc.)
    const [activeTag, setActiveTag] = useState<string>('all');

    // 🔸 Filtrer les produits selon la catégorie ET le tag
    const filteredProducts = PRODUCTS.filter((product) => {
        const matchesCategory =
        activeCategory === 'all' ||
        (activeCategory === 'bestsellers' && product.tags.includes('bestsellers')) ||
        (activeCategory === 'autumn' && product.tags.includes('autumn')) ||
        (activeCategory === 'winter' && product.tags.includes('winter'));

        const matchesTag = activeTag === 'all' || product.tags.includes(activeTag);

        return matchesCategory && matchesTag;
    });

    // 🔸 Gestion du clic sur une carte catégorie
    const handleCategoryPress = (categoryId: string) => {
        setActiveCategory(categoryId);
        setActiveTag('all'); // Réinitialise le filtre rapide
    };

    // 🔸 Gestion du clic sur un filtre rapide
    const handleTagPress = (tagId: string) => {
        setActiveTag(tagId);
        setActiveCategory('all'); // Réinitialise la catégorie carte
    };

    return (
        <View style={[styles.container, {paddingTop: top}]}>
            <CustomText size={24} weight='bold' color={Colors.text300} style={{marginBottom: 16, paddingHorizontal:24,}}>Shop</CustomText>

            {/* Contenu horizontal pour les CATEtEGORIES */}
            <View style={{ marginBottom:16, marginLeft:24 }} >
                <CustomText weight='bold' size={16} style={{marginBottom:16}} color={Colors.black}>Whats new</CustomText>
                <View>
                    <FlatList
                        data={CATEGORIES.filter(cat => cat.id !== 'all')}
                        renderItem={({ item }) => (
                            <CategoryCard
                                title={item.title}
                                imageSource={item.image}
                                onPress={() => handleCategoryPress(item.id)}
                            />
                        )}
                        keyExtractor={(item) => item.id}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={{ gap: 2,}}
                    />
                </View>
            </View>

            {/* Section filtres rapides + produits */}
            <View style={{ flex:1, paddingHorizontal:24,}}>
                <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginBottom:16,}}>
                    <CustomText weight='bold' size={16} color={Colors.text300}>Products</CustomText>
                    <View style={{flexDirection:'row', justifyContent:'space-evenly', alignItems:'center', gap:8,}}>
                        {QUICK_FILTERS.map((filter) => (
                            <Pressable
                                key={filter.id}
                                onPress={() => handleTagPress(filter.id)}
                                accessibilityRole="button"
                                accessibilityLabel={`Filter by ${filter.label}`}
                            >
                                <CustomText
                                    weight={activeTag === filter.id ? 'bold' : 'regular'}
                                    size={14}
                                    color={activeTag === filter.id ? Colors.text300 : Colors.text200}
                                >
                                    {filter.label}
                                </CustomText>
                            </Pressable>
                        ))}
                    </View>
                </View>

                {/* Liste des produits filtrés */}
                <View>
                    {/* Contenu de la section Best Sellers */}
                    <FlatList
                        data={filteredProducts}
                        keyExtractor={(item) => item.id}
                        renderItem={({ item }) => (
                            <ProductItem
                                imageSource={item.imageSource}
                                name={item.name}
                                size={item.size}
                                price={item.price}
                                id={item.id}
                                // onAddPress={() => handleAddPress(item.id)}
                            />
                        )}
                        contentContainerStyle={{ }}
                        // Optimisations
                        initialNumToRender={8}
                        maxToRenderPerBatch={4}
                        windowSize={10}
                        showsVerticalScrollIndicator={false}
                        horizontal={false}
                        ListFooterComponent={<CustomText size={24} color={Colors.text400} weight='bold' style={{textAlign:'center', paddingBottom:52}}>You&apos;ve reached the end!</CustomText>}
                    />
                </View>
            </View>

            {/* le widget du panier "Go to cart" */}
            <PersistentCartWidget />
        </View>
    )
}

export default ShopIndex

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:Colors.white,
        // marginTop:50,
    }
})
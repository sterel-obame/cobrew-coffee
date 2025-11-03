import { CoffeeCard } from '@/components/CoffeeCard';
import { CustomText } from '@/components/CustomText';
import { ProgressBarWithLabels } from '@/components/ProgressBarWithLabels';
import Colors from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, ImageBackground, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Coffee = {
    id: string;
    name: string;
    size: string;
    image: any;
};

const COFFEES: Coffee[] = [
    { id: '1', name: 'Espresso', size: '50ml', image: require('@/assets/images/pngwing1.png') },
    { id: '2', name: 'Iced', size: '50ml', image: require('@/assets/images/pngwing4.png') },
    { id: '3', name: 'Mocha Latte', size: '200ml', image: require('@/assets/images/pngwing2.png') },
    { id: '4', name: 'Tradicional', size: '50ml', image: require('@/assets/images/pngwing3.png') },
    { id: '5', name: 'Double Shot', size: '50ml', image: require('@/assets/images/pngwing3.png') },
    { id: '6', name: 'Americano', size: '50ml', image: require('@/assets/images/pngwing1.png') },
    { id: '7', name: 'Espresso', size: '50ml', image: require('@/assets/images/pngwing1.png') },
    { id: '8', name: 'Mocha Latte', size: '200ml', image: require('@/assets/images/pngwing2.png') },
    { id: '9', name: 'Americano', size: '50ml', image: require('@/assets/images/pngwing1.png') },
    { id: '10', name: 'Iced', size: '50ml', image: require('@/assets/images/pngwing4.png') },
    { id: '11', name: 'Tradicional', size: '50ml', image: require('@/assets/images/pngwing3.png') },
    { id: '12', name: 'Double Shot', size: '50ml', image: require('@/assets/images/pngwing3.png') },
  // Ajoutez autant que vous voulez — FlatList gère le reste
];
const BrewIndex = () => {
    const {top} = useSafeAreaInsets();
    const {push} = useRouter()

    const handleCoffeePress = (coffee: Coffee) => {
        push({
            pathname: '/brew/brewScreen',
            params: {
                id: coffee.id,
                name: coffee.name,
                size: coffee.size,
                image: coffee.image
            },
        });
    };

    const renderItem = ({ item }: { item: Coffee }) => (
        <CoffeeCard
            imageSource={item.image}
            name={item.name}
            size={item.size}
            onPress={() => handleCoffeePress(item)}
        />
    );
    return (
        <View style={[styles.container, {paddingTop: top}]}>
            <CustomText size={24} weight='bold' color={Colors.text300} style={{marginBottom: 32}}>Brew</CustomText>
            <View style={{ }}>
                {/* Contenu de l'onglet Brew */}
                <CustomText weight='bold' size={16} style={{marginBottom:16}} color={Colors.black}>My Machine</CustomText>
                <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginBottom:16, gap:16}}>
                    <View style={{flex:1, }}>
                        <ProgressBarWithLabels
                            progress={0.95} // 95%
                            leftLabel="Water"
                            rightLabel="Full"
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
            </View>

            {/* partie de l'image en arrière-plan */}
            <ImageBackground
                source={require('@/assets/images/back-image.png')}
                style={{width:'100%', height:150, flexDirection:'row', justifyContent:'space-between', alignItems:'flex-end', marginBottom:24, borderRadius:12, overflow:'hidden'}}
                resizeMode='contain'
            >
                <View style={{marginBottom:12, marginLeft:12,}}>
                    <CustomText size={14} weight='bold' color={Colors.white}>Your perfect</CustomText>
                    <CustomText size={14} weight='bold' color={Colors.white}>coffee, ready to</CustomText>
                    <CustomText size={14} weight='bold' color={Colors.white}>start your day.</CustomText>
                </View>
                <TouchableOpacity
                    style={{flexDirection:'row', alignItems:'center', marginBottom:12, marginRight:12, gap:4}}
                >
                    <CustomText size={14} weight='bold' color={Colors.white}> Set Up My Schedule</CustomText>
                    <Ionicons name="arrow-forward-outline" size={14} color={Colors.white} />
                </TouchableOpacity>

            </ImageBackground>

            {/* catégorie des produits */}
            <View style={{marginBottom:24, flexDirection:'row', justifyContent:'space-between', alignItems:'center'}}>
                <CustomText size={16} weight='bold' color={Colors.text300}>Coffees</CustomText>
                <View style={{flexDirection:'row', gap:16,}}>
                    <CustomText size={16} weight='bold' color={Colors.text200}>Recent</CustomText>
                    <CustomText size={16} weight='bold' color={Colors.text300}>All</CustomText>
                </View>
            </View>

            {/* Liste des produits */}
            <View style={{flex:1,}}>
                <FlatList
                    data={COFFEES}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.id}
                    numColumns={3}
                    // contentContainerStyle={{ paddingBottom: 100 }}
                    columnWrapperStyle={{ justifyContent: 'space-between', marginBottom: 16 }}
                    showsVerticalScrollIndicator={false}
                    // Optimisations
                    initialNumToRender={9}
                    maxToRenderPerBatch={6}
                    windowSize={21}
                    horizontal={false}
                    ListFooterComponent={<CustomText size={24} color={Colors.text400} weight='bold' style={{textAlign:'center', paddingBottom:16}}>You&apos;ve reached the end!</CustomText>}
                />
                {}
            </View>
        </View>
    )
}

export default BrewIndex

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:Colors.white,
        paddingHorizontal:24,
    },
})
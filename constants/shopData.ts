
import { CategoryTypes, ProductTypes } from "@/types/shopTypes";

export const PRODUCTS: ProductTypes[] = [
        {
        id: '1',
        name: 'Espresso Mug',
        size: '50ml',
        price: '9',
        imageSource: require('@/assets/images/p5.png'),
        tags: ['accessories', 'bestsellers'],
    },
    {
        id: '2',
        name: 'Artisan Coffee Retail Pack',
        size: '240g',
        price: '11',
        imageSource: require('@/assets/images/p4.png'),
        tags: ['beans', 'autumn'],
    },
    {
        id: '3',
        name: 'Brazil Blend Arabica',
        size: '240g',
        price: '11',
        imageSource: require('@/assets/images/p1.png'),
        tags: ['beans', 'bestsellers'],
    },
    {
        id: '4',
        name: 'Matte Thermal Carafe',
        size: '800ml',
        price: '31',
        imageSource: require('@/assets/images/p3.png'),
        tags: ['accessories', 'winter'],
    },
    {
        id: '5',
        name: 'Artisan Coffee Retail Pack (450g)',
        size: '450g',
        price: '12',
        imageSource: require('@/assets/images/p2.png'),
        tags: ['beans', 'autumn'],
    },
    {
        id: '6',
        name: 'Brazil Blend Arabica (240g)',
        size: '240g',
        price: '11',
        imageSource: require('@/assets/images/p6.png'),
        tags: ['beans', 'bestsellers'],
    },
    {
        id: '7',
        name: 'Espresso Mug (2nd)',
        size: '50ml',
        price: '9',
        imageSource: require('@/assets/images/p5.png'),
        tags: ['accessories'],
    },
];

export const CATEGORIES: CategoryTypes[] = [
    { id: "all", title: "All", image: null }, // on l'ajoute pour simplifier la logique
    { id: "autumn", title: "Autumn Releases", image: require("@/assets/images/c1.png") },
    { id: "winter", title: "Winter Specials", image: require("@/assets/images/c2.png") },
    { id: "bestsellers", title: "Best Sellers", image: require("@/assets/images/c3.png") },
];
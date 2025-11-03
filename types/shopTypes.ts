export type ProductTypes = {
    id: string;
    name: string;
    size: string;
    price: string;
    // image: any;
    imageSource: any; // URL string ou require()
    tags: string[]; // ex: ['bestsellers', 'beans', 'accessories']
    onAddPress?: () => void;
};

export type CategoryTypes = {
    id: string;
    title: string;
    image: any;
};
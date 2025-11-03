

export type CartItem = {
    id: string;
    name: string;
    size: string;          // ✅ ajouté
    price: number;         // toujours en nombre
    imageSource: any;      // ✅ ajouté (require() ou URI)
    quantity: number;
};

export type Order = {
    id: string;
    date: string;
    items: CartItem[];
    total: number;
    shippingAddressId: string;
    paymentMethod: string;
    status: 'processing' | 'shipped' | 'delivered';
};
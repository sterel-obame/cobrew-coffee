// /context/CartContext.tsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useReducer } from 'react';

// 🔹 Types
// 🔹 Types mis à jour
export type Order = {
    id: string;
    date: string;
    items: CartItem[];
    total: number;
    shippingAddressId: string;
    paymentMethod: string;
    status: 'processing' | 'shipped' | 'delivered';
};

export type CartItem = {
    id: string;
    name: string;
    size: string;          // ✅ ajouté
    price: number;         // toujours en nombre
    imageSource: any;      // ✅ ajouté (require() ou URI)
    quantity: number;
};

type CartState = {
    items: CartItem[];
    total: number;
    count: number;
    orders: Order[];
};

type CartAction =
    | { type: 'ADD_ITEM'; payload: Omit<CartItem, 'quantity'> }
    | { type: 'INCREASE_QUANTITY'; payload: { id: string } }
    | { type: 'DECREASE_QUANTITY'; payload: { id: string } }
    | { type: 'REMOVE_ITEM'; payload: { id: string } }
    | { type: 'CLEAR_CART' }
    | { type: 'COMPLETE_ORDER'; payload:any }
    | { type: 'ADD_ORDER'; payload: Order }
    | { type: 'INIT_CART'; payload: CartState };

// 🔹 Initial state
const initialState: CartState = {
    items: [],
    total: 0,
    count: 0,
    orders: [],
};

// 🔹 Reducer
function cartReducer(state: CartState, action: CartAction): CartState {
    switch (action.type) {
        case 'ADD_ITEM': {
            const existingItem = state.items.find(item => item.id === action.payload.id);
            let newItems;
            if (existingItem) {
                newItems = state.items.map(item =>
                    item.id === action.payload.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            } else {
                newItems = [
                    ...state.items,
                    {
                        ...action.payload,
                        quantity: 1,
                    },
                ];
            }

            const newTotal = newItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
            const newCount = newItems.reduce((sum, item) => sum + item.quantity, 0);
            return { ...state, items: newItems, total: newTotal, count: newCount }; // ✅ ...state
        }

        case 'ADD_ORDER':
        return { ...state, orders: [...state.orders, action.payload] };

        case 'INCREASE_QUANTITY': {
            const newItems = state.items.map(item =>
                item.id === action.payload.id ? { ...item, quantity: item.quantity + 1 } : item
            );
            const newTotal = newItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
            const newCount = newItems.reduce((sum, item) => sum + item.quantity, 0);
            return { ...state, items: newItems, total: newTotal, count: newCount }; // ✅ ...state
        }

        case 'DECREASE_QUANTITY': {
            const item = state.items.find(i => i.id === action.payload.id);
            if (!item) return state;

            if (item.quantity <= 1) {
                return cartReducer(state, { type: 'REMOVE_ITEM', payload: { id: action.payload.id } });
            }

            const newItems = state.items.map(item =>
                item.id === action.payload.id ? { ...item, quantity: item.quantity - 1 } : item
            );
            const newTotal = newItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
            const newCount = newItems.reduce((sum, item) => sum + item.quantity, 0);
            return { ...state, items: newItems, total: newTotal, count: newCount }; // ✅ ...state
        }

        case 'REMOVE_ITEM': {
            const newItems = state.items.filter(item => item.id !== action.payload.id);
            const newTotal = newItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
            const newCount = newItems.reduce((sum, item) => sum + item.quantity, 0);
            return { ...state, items: newItems, total: newTotal, count: newCount }; // ✅ ...state
        }

        case 'CLEAR_CART':
        return {
            items: [],
            total: 0,
            count: 0,
            orders: state.orders, // ← conserve les commandes existantes
        };

        case 'COMPLETE_ORDER':
        return {
            items: [],
            total: 0,
            count: 0,
            orders: [...state.orders, action.payload],
        };

        case 'INIT_CART':
        return action.payload; // ✅ payload doit avoir `orders`

        default:
        return state;
    }
}

// 🔹 Context
const CartContext = createContext<{
    state: CartState;
    dispatch: React.Dispatch<CartAction>;
}>({
    state: initialState,
    dispatch: () => null,
});

// 🔹 Provider
export const CartProvider = ({ children }: { children: React.ReactNode }) => {
    const [state, dispatch] = useReducer(cartReducer, initialState);

    // 🔹 Persistance avec AsyncStorage
    useEffect(() => {
        const loadCart = async () => {
            try {
                const saved = await AsyncStorage.getItem('cart');
                if (saved) {
                    const parsed = JSON.parse(saved);
                    dispatch({ type: 'INIT_CART', payload: parsed });
                }
            } catch (e) {
                console.error('Failed to load cart', e);
            }
        };

        loadCart();
    }, []);

    useEffect(() => {
        if (state.items.length === 0) {
            AsyncStorage.removeItem('cart');
        } else {
            AsyncStorage.setItem('cart', JSON.stringify(state));
        }
    }, [state]);

    return (
        <CartContext.Provider value={{ state, dispatch }}>
            {children}
        </CartContext.Provider>
    );
};

// 🔹 Hook custom
export const useCart = () => useContext(CartContext);

/**
 * COMMENT UTILISER DISPATCH POUR MANIPULER LES DONNEES DU PANIER
 * pour l'ajou
 * dispatch({
    type: 'ADD_ITEM',
    payload: {
        id: 'prod_123',
        name: 'Espresso Mug',
        price: 9.99, // ← nombre, pas string !
    },
    });

 * pour supprimer 1 élément
    dispatch({
    type: 'REMOVE_ITEM',
    payload: { id: 'prod_123' },
    });

 * pour tout supprimer
    dispatch({ type: 'CLEAR_CART' });
 */
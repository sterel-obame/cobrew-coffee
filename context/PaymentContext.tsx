// /context/PaymentContext.tsx
import React, { createContext, useContext, useReducer } from 'react';

export type SavedCard = {
    id: string;
    last4: string;
    brand: 'visa' | 'mastercard' | 'amex' | 'unknown';
    expMonth: number;
    expYear: number;
    holder: string;
};

type PaymentState = {
    savedCards: SavedCard[];
    selectedMethod: string | null; // 'card:card_123', 'paypal', 'cash', etc.
};

type PaymentAction =
    | { type: 'ADD_CARD'; payload: Omit<SavedCard, 'id'> }
    | { type: 'SELECT_METHOD'; payload: string }
    | { type: 'DELETE_CARD'; payload: string };

const initialState: PaymentState = {
    savedCards: [
        // Exemple de carte enregistrée
        {
            id: 'card_1',
            last4: '4242',
            brand: 'visa',
            expMonth: 12,
            expYear: 2027,
            holder: 'Alanis Machado',
        },
    ],
    selectedMethod: null,
};

function paymentReducer(state: PaymentState, action: PaymentAction): PaymentState {
    switch (action.type) {
        case 'ADD_CARD': {
            const newId = `card_${Date.now()}`;
            const newCard: SavedCard = { ...action.payload, id: newId };
            return {
                ...state,
                savedCards: [...state.savedCards, newCard],
                selectedMethod: `card:${newId}`,
            };
        }

        case 'SELECT_METHOD':
        return { ...state, selectedMethod: action.payload };

        case 'DELETE_CARD': {
            const newCards = state.savedCards.filter(card => card.id !== action.payload);
            let newSelected = state.selectedMethod;
            if (newSelected === `card:${action.payload}`) {
                newSelected = newCards.length > 0 ? `card:${newCards[0].id}` : null;
            }
            return {
                savedCards: newCards,
                selectedMethod: newSelected,
            };
        }

        default:
        return state;
    }
}

const PaymentContext = createContext<{
    state: PaymentState;
    dispatch: React.Dispatch<PaymentAction>;
}>({
    state: initialState,
    dispatch: () => null,
});

export const PaymentProvider = ({ children }: { children: React.ReactNode }) => {
    const [state, dispatch] = useReducer(paymentReducer, initialState);
    return (
        <PaymentContext.Provider value={{ state, dispatch }}>
            {children}
        </PaymentContext.Provider>
    );
};

export const usePayment = () => useContext(PaymentContext);
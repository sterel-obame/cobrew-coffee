// /context/AddressContext.tsx
import { Address, ADDRESSES } from '@/constants/addresses';
import React, { createContext, useContext, useReducer } from 'react';

type AddressAction =
    | { type: 'ADD_ADDRESS'; payload: Omit<Address, 'id'> }
    | { type: 'SELECT_ADDRESS'; payload: string }
    | { type: 'DELETE_ADDRESS'; payload: string }
    | { type: 'INIT_ADDRESSES'; payload: Address[] };

type AddressState = {
    addresses: Address[];
    selectedAddressId: string | null;
};

const initialState: AddressState = {
    addresses: ADDRESSES,
    selectedAddressId: ADDRESSES.find(a => a.isSelected)?.id || null,
};

function addressReducer(state: AddressState, action: AddressAction): AddressState {
    switch (action.type) {
        case 'ADD_ADDRESS': {
            const newId = `addr_${Date.now()}`;
            const newAddress: Address = {
                ...action.payload,
                id: newId,
            };
            return {
                addresses: [...state.addresses, newAddress],
                selectedAddressId: newId,
            };
        }

        case 'SELECT_ADDRESS':
        return { ...state, selectedAddressId: action.payload };

        case 'DELETE_ADDRESS': {
            const newAddresses = state.addresses.filter(a => a.id !== action.payload);
            let newSelectedId = state.selectedAddressId;
            // Si on supprime l'adresse sélectionnée, on la désélectionne
            if (newSelectedId === action.payload) {
                newSelectedId = null; // ← permet "aucune adresse sélectionnée"
            }
            return {
                addresses: newAddresses,
                selectedAddressId: newSelectedId,
            };
        }

        case 'INIT_ADDRESSES':
        return {
            addresses: action.payload,
            selectedAddressId: action.payload.find(a => a.isSelected)?.id || null,
        };

        default:
        return state;
    }
}

const AddressContext = createContext<{
    state: AddressState;
    dispatch: React.Dispatch<AddressAction>;
}>({
    state: initialState,
    dispatch: () => null,
});

export const AddressProvider = ({ children }: { children: React.ReactNode }) => {
    const [state, dispatch] = useReducer(addressReducer, initialState);
    return (
        <AddressContext.Provider value={{ state, dispatch }}>
        {children}
        </AddressContext.Provider>
    );
};

export const useAddress = () => useContext(AddressContext);
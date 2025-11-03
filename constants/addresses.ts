// /constants/addresses.ts
export type Address = {
    id: string;
    street: string;
    city: string;
    state: string;
    zipCode?: string;
    isSelected?: boolean; // pour l'UI seulement
};

export const DEFAULT_ADDRESS: Address = {
    id: 'addr_1',
    street: 'Street five, 1',
    city: 'Seattle',
    state: 'Washington',
};

export const ADDRESSES: Address[] = [
    {
        id: 'addr_1',
        street: 'Street five, 1',
        city: 'Seattle',
        state: 'Washington',
        isSelected: true,
    },
    {
        id: 'addr_2',
        street: '123 Main St',
        city: 'New York',
        state: 'NY',
        isSelected: false,
    },
];

export const DEFAULT_ADDRESS_ID = 'addr_1';
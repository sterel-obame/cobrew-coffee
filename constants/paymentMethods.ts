// /constants/paymentMethods.ts
export type PaymentMethod = {
    id: string;
    brand: 'visa' | 'mastercard' | 'amex';
    last4: string; // derniers chiffres de la carte
    expMonth: number;
    expYear: number;
    isDefault: boolean;
};

export const PAYMENT_METHODS: PaymentMethod[] = [
    {
        id: 'pm_1',
        brand: 'visa',
        last4: '4242',
        expMonth: 12,
        expYear: 2027,
        isDefault: true,
    },
    {
        id: 'pm_2',
        brand: 'mastercard',
        last4: '8888',
        expMonth: 10,
        expYear: 2026,
        isDefault: false,
    },
];
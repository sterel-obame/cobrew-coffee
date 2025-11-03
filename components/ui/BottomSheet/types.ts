export type BottomSheetProps = {
    /**
     * Contenu personnalisé du bottom sheet.
     */
    children: React.ReactNode;

    /**
     * Points d'ancrage (ex: ['25%', '50%', 300])
     */
    snapPoints?: (string | number)[];

    /**
     * Index initial (0 = fermé si tu gères le "fermé" via backdrop, sinon 0 = premier snap)
     */
    initialIndex?: number;

    /**
     * Callback appelé à l'ouverture complète
     */
    onOpen?: () => void;

    /**
     * Callback appelé à la fermeture complète
     */
    onClose?: () => void;

    /**
     * Désactive les gestes (utile si tu as un ScrollView à l’intérieur)
     */
    enablePanDownToClose?: boolean;

    /**
     * Afficher un backdrop semi-transparent (optionnel, géré ici ou en dehors)
     */
    withBackdrop?: boolean;
};

// les deux méthodes (typage) attendues par le sheet
export type BottomSheetRef = {
    present: () => void;
    dismiss: () => void;
};
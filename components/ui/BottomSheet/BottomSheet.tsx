import {
    BottomSheetBackdrop,
    BottomSheetModal,
    BottomSheetView,
} from '@gorhom/bottom-sheet';
import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import { StyleSheet } from 'react-native';

import Colors from '@/constants/colors';
import type { BottomSheetProps, BottomSheetRef } from './types';

// Backdrop personnalisé (optionnel mais recommandé)
const renderBackdrop = (props: any) => (
    <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        opacity={0.5}
    />
);

/**
 * BottomSheet réutilisable avec ref imperative.
 * Utilisation : const ref = useRef<BottomSheetRef>(null); ref.current?.present();
 */
const BottomSheet = forwardRef<BottomSheetRef, BottomSheetProps>(
    (
        {
            children,
            snapPoints = ['50%'],
            initialIndex = 0,
            onOpen,
            onClose,
            enablePanDownToClose = true,
            withBackdrop = true,
        },
        ref
    ) => {
        const bottomSheetRef = useRef<BottomSheetModal>(null);
        // const insets = useSafeAreaInsets();

        // Expose les méthodes via useImperativeHandle
        useImperativeHandle(ref, () => ({
            present: () => bottomSheetRef.current?.present(),
            dismiss: () => bottomSheetRef.current?.dismiss(),
        }));

        return (
            <BottomSheetModal
                ref={bottomSheetRef}
                snapPoints={snapPoints}
                index={initialIndex}
                enablePanDownToClose={enablePanDownToClose}
                backdropComponent={withBackdrop ? renderBackdrop : undefined}
                handleIndicatorStyle={styles.handleIndicator}
                onDismiss={onClose}
                onChange={(index) => {
                    if (index > -1 && onOpen) onOpen();
                }}
                // Bonnes pratiques accessibilité
                accessibilityRole="none"
                accessibilityLabel="Bottom sheet modal"
                
            >
                <BottomSheetView
                    style={[
                        styles.content,
                        // { paddingBottom: insets.bottom || 16, paddingTop: 16 },
                    ]}
                >
                    {children}
                </BottomSheetView>
            </BottomSheetModal>
        );
    }
);

const styles = StyleSheet.create({
    handleIndicator: {
        backgroundColor:Colors.text300,
        width: 134,
        height: 5,
        borderRadius: 4,
    },
    content: {
        flex: 1,
        /**
         * Mieux je laisse l'écran qui va l'utiliser gérer le style du contenu
         */
        // paddingHorizontal: 24,//la taille des bordure du sheet
        // backgroundColor:Colors.text50
    },
});

BottomSheet.displayName = 'BottomSheet';
export default BottomSheet;
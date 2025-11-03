// /components/ui/BottomSheet/hooks.ts
import { useRef } from 'react';
import type { BottomSheetRef } from './types';

export const useBottomSheet = () => {
    const ref = useRef<BottomSheetRef>(null);
    const open = () => ref.current?.present();//pour ouvrir le sheet
    const close = () => ref.current?.dismiss(); //pour fermer le sheet

    return { ref, open, close };
};

/** 
    *Voici comment on peut utiliser cet hook dans un écran
    *On appelle le hook dans l'écran qu'on va utiliser 'BottomSheet'
    * Ensuite, on destructure ce hook et on utilise les propriétés que cet hook nous offre
    * On passe surtout la propriété ref au BottomSheet lui-même
    
    const { ref, open, close } = useBottomSheet();
    <Button onPress={open} />
    <BottomSheet ref={ref}>...</BottomSheet>

*/
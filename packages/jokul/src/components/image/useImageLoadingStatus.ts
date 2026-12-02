import { type RefObject, useEffect, useRef, useState } from "react";

export const useImageLoadingStatus = (
    callback?: () => void,
): [RefObject<HTMLImageElement>, boolean] => {
    const imageRef = useRef<HTMLImageElement>(null);
    const [imageLoaded, setImageLoaded] = useState(false);

    const callbackRef = useRef(callback);
    callbackRef.current = callback;

    useEffect(() => {
        const image = imageRef.current;

        if (!image) {
            return;
        }

        const handleSettled = () => {
            setImageLoaded(true);
            callbackRef.current?.();
        };

        // complete er også sann for bilder som har feilet, så vi behandler
        // feil som ferdig lastet for ikke å henge igjen i loading-tilstand
        if (image.complete) {
            handleSettled();
            return;
        }

        image.addEventListener("load", handleSettled, { once: true });
        image.addEventListener("error", handleSettled, { once: true });

        return () => {
            image.removeEventListener("load", handleSettled);
            image.removeEventListener("error", handleSettled);
        };
    }, []);

    return [imageRef, imageLoaded];
};

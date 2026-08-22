import { useCallback, useRef } from "react";

function useAudio() {
    const audioRef = useRef(null);

    const play = useCallback((url) => {
        // Stop previous sound
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
        }

        // Create new audio
        const audio = new Audio(url);
        audioRef.current = audio;

        audio.play().catch((error) => {
            console.error("Audio playback failed:", error);
        });
    }, []);

    const stop = useCallback(() => {
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
        }
    }, []);

    return { play, stop };
}

export { useAudio };
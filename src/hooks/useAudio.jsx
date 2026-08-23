import { useCallback, useRef, useEffect } from "react";

function useAudio() {
    const cacheRef = useRef(new Map());
    const currentRef = useRef(null);
    const playPromiseRef = useRef(null);
    const unlockedRef = useRef(false);

    const getAudio = useCallback((url) => {
        let audio = cacheRef.current.get(url);
        if (!audio) {
            audio = new Audio(url);
            audio.preload = "auto";
            cacheRef.current.set(url, audio);
        }
        return audio;
    }, []);

    const preload = useCallback((urls) => {
        const list = Array.isArray(urls) ? urls : [urls].filter(Boolean);
        list.forEach((url) => getAudio(url).load());
    }, [getAudio]);

    useEffect(() => {
        const unlock = () => {
            if (unlockedRef.current) return;
            unlockedRef.current = true;

            cacheRef.current.forEach((audio) => {
                audio.muted = true;
                audio.play()
                    .then(() => {
                        audio.pause();
                        audio.currentTime = 0;
                        audio.muted = false;
                    })
                    .catch(() => {
                        audio.muted = false;
                    });
            });
        };

        window.addEventListener('pointerdown', unlock, { once: true });
        window.addEventListener('keydown', unlock, { once: true });

        return () => {
            window.removeEventListener('pointerdown', unlock);
            window.removeEventListener('keydown', unlock);
        };
    }, []);

    const stop = useCallback(() => {
        const audio = currentRef.current;
        if (!audio) return;

        const resetAudio = () => {
            audio.pause();
            audio.currentTime = 0;
        };

        if (playPromiseRef.current) {
            playPromiseRef.current.then(resetAudio).catch(() => {});
        } else {
            resetAudio();
        }
    }, []);

    const play = useCallback((url) => {
        stop();

        const audio = getAudio(url);

        const startPlayback = () => {
            try {
                audio.currentTime = 0;
            } catch {
                // Metadata not loaded yet — safe to ignore, play() starts at 0 anyway.
            }
            currentRef.current = audio;
            playPromiseRef.current = audio
                .play()
                .catch((error) => console.error("Audio playback failed:", error))
                .finally(() => { playPromiseRef.current = null; });
        };

        if (audio.readyState >= 2) {
            // HAVE_CURRENT_DATA or better — safe to play immediately
            startPlayback();
        } else {
            // Not buffered enough yet — wait for it, then play
            audio.addEventListener('canplay', startPlayback, { once: true });
            audio.load();
        }
    }, [stop, getAudio]);

    useEffect(() => stop, [stop]);

    return { play, stop, preload };
}

export { useAudio };
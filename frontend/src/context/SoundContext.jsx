import { createContext, useContext, useRef, useState, useEffect } from 'react';

const SoundContext = createContext();

// 🎵 Replace this with any relaxing music URL you like
const MUSIC_URL = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';

export function SoundProvider({ children }) {
  const [soundEnabled, setSoundEnabled] = useState(() => {
    return JSON.parse(localStorage.getItem('moodly_sound') ?? 'false');
  });

  const audioRef = useRef(null);

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio(MUSIC_URL);
      audioRef.current.loop = true;
      audioRef.current.volume = 0.4;
    }

    if (soundEnabled) {
      audioRef.current.play().catch((e) => console.warn('Audio play failed:', e));
    } else {
      audioRef.current.pause();
    }

    localStorage.setItem('moodly_sound', JSON.stringify(soundEnabled));
  }, [soundEnabled]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, []);

  const toggleSound = () => setSoundEnabled((prev) => !prev);

  return (
    <SoundContext.Provider value={{ soundEnabled, toggleSound }}>
      {children}
    </SoundContext.Provider>
  );
}

export const useSound = () => useContext(SoundContext);
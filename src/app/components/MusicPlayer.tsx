import { useState, useRef, useEffect } from "react";
import { Volume2, VolumeX } from "lucide-react";

export function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    // Set initial volume to soft/low
    if (audioRef.current) {
      audioRef.current.volume = 0.3; // 30% volume for soft background music
    }

    // Attempt to autoplay when component mounts
    const playAudio = async () => {
      try {
        if (audioRef.current) {
          await audioRef.current.play();
          setIsPlaying(true);
        }
      } catch (error) {
        // Autoplay blocked by browser - user will need to click the button
        console.log("Autoplay prevented. User interaction required.");
      }
    };

    playAudio();
  }, []);

  const togglePlay = async () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        try {
          await audioRef.current.play();
          setIsPlaying(true);
        } catch (error) {
          console.log("Play failed:", error);
        }
      }
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        loop
        preload="auto"
      >
        {/* 
          IMPORTANT: To add your music file:
          1. Create a "public" folder in the root of your project (same level as src)
          2. Inside public, create an "audio" folder
          3. Add your audio file as: public/audio/young-and-beautiful.mp3
          
          You can download "Young and Beautiful" by Lana Del Rey or use any royalty-free
          version for your wedding invitation.
        */}
        <source src="/audio/young-and-beautiful.mp3" type="audio/mpeg" />
        <source src="/audio/young-and-beautiful.ogg" type="audio/ogg" />
      </audio>

      <button
        onClick={toggleMute}
        className="fixed bottom-6 right-6 z-50 bg-[#770000] text-white rounded-full p-4 shadow-lg hover:bg-[#990000] transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#770000] focus:ring-offset-2"
        aria-label={isMuted ? "Unmute music" : "Mute music"}
        title={isMuted ? "Unmute music" : "Mute music"}
      >
        {isMuted ? (
          <VolumeX className="size-6" />
        ) : (
          <Volume2 className="size-6" />
        )}
      </button>

      {/* Optional: Add a play/pause indicator for first interaction */}
      {!isPlaying && (
        <button
          onClick={togglePlay}
          className="fixed bottom-20 right-6 z-50 bg-white text-[#770000] rounded-full px-4 py-2 shadow-lg hover:bg-gray-50 transition-all duration-300 text-sm font-['Quicksand:Medium',sans-serif] font-medium border border-[#770000]"
          aria-label="Play background music"
        >
          🎵 Tap to play music
        </button>
      )}
    </>
  );
}
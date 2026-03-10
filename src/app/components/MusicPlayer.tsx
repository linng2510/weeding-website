import { useState, useRef, useEffect, useCallback } from "react";
import { Music } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [isFadingIn, setIsFadingIn] = useState(false);
  const [userInteracted, setUserInteracted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const fadeIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Volume fade-in function
  const fadeInVolume = useCallback(() => {
    if (!audioRef.current) return;

    setIsFadingIn(true);
    audioRef.current.volume = 0;

    let currentVolume = 0;
    const targetVolume = 0.3;
    const fadeDuration = 1500; // 1.5 seconds
    const steps = 30;
    const volumeStep = targetVolume / steps;
    const interval = fadeDuration / steps;

    fadeIntervalRef.current = setInterval(() => {
      currentVolume += volumeStep;
      if (currentVolume >= targetVolume) {
        currentVolume = targetVolume;
        if (fadeIntervalRef.current) {
          clearInterval(fadeIntervalRef.current);
          fadeIntervalRef.current = null;
        }
        setIsFadingIn(false);
      }

      if (audioRef.current) {
        audioRef.current.volume = currentVolume;
      }
    }, interval);
  }, []);

  // Cleanup fade interval
  useEffect(() => {
    return () => {
      if (fadeIntervalRef.current) {
        clearInterval(fadeIntervalRef.current);
      }
    };
  }, []);

  // Initialize audio and attempt autoplay
  useEffect(() => {
    const attemptAutoplay = async () => {
      if (!audioRef.current) return;

      // Strategy 1: Try muted autoplay first (works in most browsers)
      try {
        audioRef.current.muted = true;
        audioRef.current.volume = 0;
        await audioRef.current.play();
        console.log("Muted autoplay successful!");

        // Now try to unmute after a brief moment
        setTimeout(async () => {
          try {
            audioRef.current!.muted = false;
            fadeInVolume();
            setIsPlaying(true);
            setUserInteracted(true);
            console.log("Unmuted and playing!");
          } catch (error) {
            console.log("Unmute failed, waiting for user interaction");
            setAutoplayBlocked(true);
          }
        }, 100);
      } catch (error) {
        console.log("Muted autoplay failed, trying direct autoplay");

        // Strategy 2: Try direct autoplay
        try {
          audioRef.current.muted = false;
          audioRef.current.volume = 0;
          await audioRef.current.play();
          fadeInVolume();
          setIsPlaying(true);
          setUserInteracted(true);
          console.log("Direct autoplay successful!");
        } catch (error2) {
          console.log("All autoplay attempts failed, waiting for user interaction");
          setAutoplayBlocked(true);
        }
      }
    };

    // Small delay to ensure DOM is ready
    const timer = setTimeout(attemptAutoplay, 100);
    return () => clearTimeout(timer);
  }, [fadeInVolume]);

  // Handle user interactions - very aggressive approach
  useEffect(() => {
    if (!autoplayBlocked) return;

    const startMusicImmediately = async () => {
      try {
        if (audioRef.current && !isPlaying) {
          // Force play on any interaction
          audioRef.current.muted = false;
          await audioRef.current.play();
          setIsPlaying(true);
          setAutoplayBlocked(false);
          setUserInteracted(true);
          fadeInVolume();
          console.log("Music started after user interaction!");
        }
      } catch (error) {
        console.log("Failed to start music after interaction:", error);
      }
    };

    // Listen to EVERY possible user interaction
    const events = [
      'click', 'touchstart', 'touchend', 'mousedown', 'mouseup',
      'keydown', 'keyup', 'scroll', 'mousemove', 'wheel',
      'contextmenu', 'dblclick'
    ];

    const handleInteraction = () => {
      startMusicImmediately();
      // Remove all listeners immediately after first interaction
      events.forEach(event => {
        document.removeEventListener(event, handleInteraction, { capture: true });
        window.removeEventListener(event, handleInteraction, { capture: true });
      });
    };

    // Add listeners to both document and window for maximum coverage
    events.forEach(event => {
      document.addEventListener(event, handleInteraction, {
        once: true,
        passive: true,
        capture: true
      });
      window.addEventListener(event, handleInteraction, {
        once: true,
        passive: true,
        capture: true
      });
    });

    // Also try to start music after a short delay regardless
    const timeout = setTimeout(() => {
      if (!isPlaying) {
        console.log("Timeout reached, attempting to start music anyway...");
        startMusicImmediately();
      }
    }, 3000); // 3 second timeout

    // Cleanup function
    return () => {
      events.forEach(event => {
        document.removeEventListener(event, handleInteraction, { capture: true });
        window.removeEventListener(event, handleInteraction, { capture: true });
      });
      clearTimeout(timeout);
    };
  }, [autoplayBlocked, userInteracted, isPlaying, fadeInVolume]);

  const togglePlay = async () => {
    if (!audioRef.current) return;

    try {
      if (isPlaying) {
        // Fade out before pausing
        const fadeOutDuration = 500;
        const startVolume = audioRef.current.volume;
        const steps = 20;
        const volumeStep = startVolume / steps;
        const interval = fadeOutDuration / steps;

        let currentStep = 0;
        const fadeOutInterval = setInterval(() => {
          currentStep++;
          const newVolume = startVolume - (volumeStep * currentStep);

          if (audioRef.current) {
            audioRef.current.volume = Math.max(0, newVolume);
          }

          if (currentStep >= steps) {
            clearInterval(fadeOutInterval);
            audioRef.current?.pause();
            setIsPlaying(false);
          }
        }, interval);
      } else {
        await audioRef.current.play();
        setIsPlaying(true);
        setAutoplayBlocked(false);
        setUserInteracted(true);
        fadeInVolume(); // Fade in when resuming
      }
    } catch (error) {
      console.log("Toggle play failed:", error);
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        loop
        preload="auto"
        autoPlay
      >
        <source src="/audio/Young And Beautiful.mp3.mp3" type="audio/mpeg" />
        <source src="/audio/young-and-beautiful.mp3" type="audio/mpeg" />
      </audio>

      {/* Autoplay Blocked Overlay - Full screen when blocked */}
      {autoplayBlocked && !isPlaying && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm flex items-center justify-center"
          onClick={() => {}} // Prevent clicks from bubbling
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl p-8 max-w-sm mx-4 text-center shadow-2xl border border-pink-100"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-pink-200 to-pink-300 flex items-center justify-center"
            >
              <Music className="size-8 text-pink-700" />
            </motion.div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              🎵 Enable Wedding Music
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Click anywhere or scroll to start the romantic background music for your wedding invitation.
            </p>
            <div className="flex justify-center space-x-2">
              <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
              <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Minimal Floating Music Control */}
      <div
        className="fixed top-6 left-6 z-50 flex items-center"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Circular Music Button */}
        <motion.button
          onClick={togglePlay}
          className={`relative w-14 h-14 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group border-2 border-white ${
            isFadingIn
              ? 'bg-gradient-to-br from-green-200 to-green-300 hover:from-green-300 hover:to-green-400'
              : autoplayBlocked
                ? 'bg-gradient-to-br from-orange-200 to-orange-300 hover:from-orange-300 hover:to-orange-400'
                : 'bg-gradient-to-br from-pink-200 to-pink-300 hover:from-pink-300 hover:to-pink-400'
          }`}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          aria-label={
            isFadingIn
              ? "Music fading in..."
              : autoplayBlocked
                ? "Click to start music"
                : isPlaying
                  ? "Pause music"
                  : "Play music"
          }
        >
          {/* Rotating Music Note Icon */}
          <motion.div
            animate={{
              rotate: isPlaying ? 360 : 0,
              scale: autoplayBlocked ? [1, 1.1, 1] : 1
            }}
            transition={{
              rotate: {
                duration: 4,
                repeat: isPlaying ? Infinity : 0,
                ease: "linear",
              },
              scale: {
                duration: 2,
                repeat: autoplayBlocked ? Infinity : 0,
                ease: "easeInOut",
              }
            }}
          >
            <Music className={`size-6 ${
              isFadingIn
                ? 'text-green-700'
                : autoplayBlocked
                  ? 'text-orange-700'
                  : 'text-[#770000]'
            }`} />
          </motion.div>

          {/* Pulsing Ring Effect When Playing */}
          {isPlaying && (
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-pink-400"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.6, 0, 0.6],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          )}

          {/* Autoplay Blocked Indicator */}
          {autoplayBlocked && !isPlaying && (
            <motion.div
              className="absolute -top-1 -right-1 w-4 h-4 bg-orange-500 rounded-full flex items-center justify-center"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <div className="w-2 h-2 bg-white rounded-full" />
            </motion.div>
          )}

          {/* Fade-in Indicator */}
          {isFadingIn && (
            <motion.div
              className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            >
              <div className="w-2 h-2 bg-white rounded-full" />
            </motion.div>
          )}
        </motion.button>

        {/* Song Title - Appears on Hover */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, x: -20, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -20, scale: 0.95 }}
              transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              className="bg-white/95 backdrop-blur-sm px-4 py-3 rounded-lg shadow-xl border border-pink-100 ml-3"
            >
              <p className="text-sm font-medium text-[#770000] whitespace-nowrap">
                Young and Beautiful
              </p>
              <p className="text-xs text-gray-600 whitespace-nowrap">
                {isFadingIn
                  ? "Music fading in..."
                  : autoplayBlocked && !isPlaying
                    ? "Click anywhere to start music"
                    : "Lana Del Rey"
                }
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
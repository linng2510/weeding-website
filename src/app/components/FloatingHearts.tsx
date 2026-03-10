import { useMemo } from "react";

interface Heart {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

export function FloatingHearts() {
  // Generate random hearts with different properties
  const hearts = useMemo(() => {
    const heartArray: Heart[] = [];
    const heartCount = 30; // Increased for richer effect

    for (let i = 0; i < heartCount; i++) {
      heartArray.push({
        id: i,
        left: `${Math.random() * 100}%`, // Random horizontal position across full width
        size: 12 + Math.random() * 12, // Size between 12px and 24px
        duration: 15 + Math.random() * 10, // Duration between 15s and 25s for slow movement
        delay: Math.random() * 5, // Delay between 0s and 5s for random appearance
        opacity: 0.15 + Math.random() * 0.05, // Opacity between 0.15 and 0.20
      });
    }

    return heartArray;
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden pointer-events-none" style={{ zIndex: 1 }}>
      {hearts.map((heart) => {
        const randomX = -20 + Math.random() * 40; // Slight horizontal drift
        const randomRotate = -15 + Math.random() * 30; // Random rotation

        return (
          <div
            key={heart.id}
            className="absolute"
            style={{
              left: heart.left,
              bottom: '-50px',
              width: `${heart.size}px`,
              height: `${heart.size}px`,
              animation: `float-up-${heart.id} ${heart.duration}s linear infinite`,
              animationDelay: `${heart.delay}s`,
              opacity: heart.opacity,
              filter: 'blur(1px)', // Dreamy blur effect
            }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full"
            >
              <path
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                fill="#FFB6C1" // Soft pink color
              />
            </svg>

            <style>{`
              @keyframes float-up-${heart.id} {
                0% {
                  transform: translateY(0px) translateX(0px) rotate(0deg);
                  opacity: 0;
                }
                10% {
                  opacity: ${heart.opacity};
                }
                90% {
                  opacity: ${heart.opacity};
                }
                100% {
                  transform: translateY(-120vh) translateX(${randomX}px) rotate(${randomRotate}deg);
                  opacity: 0;
                }
              }
            `}</style>
          </div>
        );
      })}
    </div>
  );
}
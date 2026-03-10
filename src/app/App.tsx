import FrameTổng from "../imports/FrameTổng";
import { MusicPlayer } from "./components/MusicPlayer";
import { FloatingHearts } from "./components/FloatingHearts";

export default function App() {
  return (
    <div className="min-h-screen flex items-start justify-center bg-transparent overflow-y-auto relative" style={{ zIndex: 0 }}>
      <FloatingHearts />
      <MusicPlayer />
      <div className="w-full max-w-[375px] min-h-[7000px] bg-white/80 shadow-lg relative overflow-hidden">
        <div className="relative" style={{ zIndex: 2 }}>
          <FrameTổng />
        </div>
      </div>
    </div>
  );
}
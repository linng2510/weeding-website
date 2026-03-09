import FrameTổng from "../imports/FrameTổng";
import { MusicPlayer } from "./components/MusicPlayer";

export default function App() {
  return (
    <div className="min-h-screen flex items-start justify-center bg-gray-100 overflow-y-auto">
      <div className="w-full max-w-[375px] min-h-[7000px] bg-white shadow-lg relative">
        <FrameTổng />
      </div>
      <MusicPlayer />
    </div>
  );
}
import { useRef, useState } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';

export default function AudioPlayer({ hasMobileCartBar }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const handleToggleAudio = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.25;

    if (!isPlaying) {
      try {
        audio.muted = false;
        setIsMuted(false);
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
      return;
    }

    if (isMuted) {
      audio.muted = false;
      setIsMuted(false);
    } else {
      audio.muted = true;
      setIsMuted(true);
    }
  };

  const active = isPlaying && !isMuted;

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/gambang-semarang.mp3"
        preload="none"
        loop
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      <div
        className={`fixed left-4 z-30 transition-all duration-200 sm:bottom-6 sm:left-6 ${
          hasMobileCartBar ? 'bottom-20' : 'bottom-4'
        }`}
      >
        <button
          type="button"
          onClick={handleToggleAudio}
          aria-pressed={active}
          aria-label={
            active
              ? 'Bisukan musik Nuansa Stasiun Tawang'
              : 'Putar musik Nuansa Stasiun Tawang'
          }
          className={`group flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold shadow-lg backdrop-blur-md transition-all active:scale-[0.98] ${
            active
              ? 'border-[#1B4332]/30 bg-[#1B4332] text-[#FAF6F0] shadow-[#1B4332]/20 hover:bg-[#2D5A43]'
              : 'border-[#E2D6C3] bg-[#FAF6F0]/95 text-[#1B4332] shadow-[#1B4332]/10 hover:border-[#C85A32]/50 hover:bg-white'
          }`}
        >
          <span
            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors ${
              active
                ? 'bg-[#C85A32] text-white'
                : 'bg-[#F1E9DC] text-[#C85A32] group-hover:bg-[#C85A32]/15'
            }`}
          >
            {active ? (
              <Volume2 className="h-3.5 w-3.5 animate-pulse" />
            ) : isPlaying && isMuted ? (
              <VolumeX className="h-3.5 w-3.5" />
            ) : (
              <Music className="h-3.5 w-3.5" />
            )}
          </span>
          <span className="whitespace-nowrap">Nuansa Stasiun Tawang</span>
        </button>
      </div>
    </>
  );
}

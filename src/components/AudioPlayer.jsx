import { useEffect, useRef, useState } from 'react';
import { VolumeX, Music } from 'lucide-react';

function EqualizerBars() {
  return (
    <span className="flex h-3.5 items-end gap-0.5" aria-hidden="true">
      <span className="h-2 w-0.5 animate-bounce rounded-full bg-current" />
      <span
        className="h-3.5 w-0.5 animate-bounce rounded-full bg-current"
        style={{ animationDelay: '150ms' }}
      />
      <span
        className="h-2.5 w-0.5 animate-bounce rounded-full bg-current"
        style={{ animationDelay: '300ms' }}
      />
    </span>
  );
}

export default function AudioPlayer({ hasMobileCartBar }) {
  const audioRef = useRef(null);
  const buttonRef = useRef(null);
  const hasInteractedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const cleanup = () => {
      document.removeEventListener('click', handleFirstInteraction);
      document.removeEventListener('touchstart', handleFirstInteraction);
    };

    const handleFirstInteraction = async (event) => {
      if (hasInteractedRef.current) return;
      hasInteractedRef.current = true;
      cleanup();

      // Let the button's own click handler manage playback if clicked directly
      if (buttonRef.current?.contains(event.target)) {
        return;
      }

      const audio = audioRef.current;
      if (!audio) return;

      audio.volume = 0.25;
      audio.muted = false;

      try {
        await audio.play();
        setIsPlaying(true);
        setIsMuted(false);
      } catch {
        setIsPlaying(false);
      }
    };

    document.addEventListener('click', handleFirstInteraction, { passive: true });
    document.addEventListener('touchstart', handleFirstInteraction, {
      passive: true,
    });

    return cleanup;
  }, []);

  const handleToggleAudio = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    hasInteractedRef.current = true;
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
          ref={buttonRef}
          type="button"
          onClick={handleToggleAudio}
          aria-pressed={active}
          aria-label={
            active
              ? 'Bisukan musik Nuansa Stasiun Tawang'
              : 'Putar musik Nuansa Stasiun Tawang'
          }
          className={`group relative flex max-w-[50vw] cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-left text-[11px] font-semibold shadow-xl backdrop-blur-md transition-all active:scale-[0.98] sm:max-w-none sm:gap-2.5 sm:px-3.5 sm:py-2 sm:text-xs ${
            active
              ? 'border-[#1B4332]/30 bg-[#1B4332] text-[#FAF6F0] shadow-[#1B4332]/25 hover:bg-[#2D5A43]'
              : !isPlaying
                ? 'border-[#C85A32]/60 bg-white/95 text-[#1B4332] ring-2 ring-[#C85A32]/25 shadow-[#C85A32]/20 hover:border-[#C85A32] hover:bg-white'
                : 'border-[#E2D6C3] bg-[#FAF6F0]/95 text-[#1B4332] shadow-[#1B4332]/15 hover:border-[#C85A32]/50 hover:bg-white'
          }`}
        >
          <span
            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors sm:h-7 sm:w-7 ${
              active
                ? 'bg-[#C85A32] text-white'
                : !isPlaying
                  ? 'animate-pulse bg-[#C85A32] text-white'
                  : 'bg-[#F1E9DC] text-[#C85A32] group-hover:bg-[#C85A32]/15'
            }`}
          >
            {active ? (
              <EqualizerBars />
            ) : isPlaying && isMuted ? (
              <VolumeX className="h-3.5 w-3.5" />
            ) : (
              <Music className="h-3.5 w-3.5" />
            )}
          </span>

          <span className="truncate leading-snug sm:hidden">
            {!isPlaying ? 'Putar Musik Stasiun' : 'Stasiun Tawang'}
          </span>
          <span className="hidden leading-snug sm:inline">
            {!isPlaying
              ? 'Klik di mana saja untuk Suasana Stasiun Tawang 🎵'
              : 'Nuansa Stasiun Tawang'}
          </span>
        </button>
      </div>
    </>
  );
}

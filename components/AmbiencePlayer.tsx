import React, { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX, Play, Pause, SkipForward, Music } from 'lucide-react';
import { AMBIENCE_TRACKS } from '../constants';

const AmbiencePlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = AMBIENCE_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
    }
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.error("Audio play failed", e));
    }
    setIsPlaying(!isPlaying);
  };

  const nextTrack = () => {
    const nextIndex = (currentTrackIndex + 1) % AMBIENCE_TRACKS.length;
    setCurrentTrackIndex(nextIndex);
    setIsPlaying(true); // Auto play next
    // Need to wait for render to update source, handled by key prop usually or direct load
    setTimeout(() => {
        if(audioRef.current) {
            audioRef.current.play();
        }
    }, 100);
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <div className="fixed bottom-6 left-6 z-40 animate-fade-in-up">
      <div className="bg-goya-900/90 backdrop-blur-md text-stone-100 p-3 rounded-full shadow-2xl border border-goya-700 flex items-center gap-4 pr-6 transition-all duration-300 hover:scale-105">
        
        {/* Hidden Audio Element */}
        <audio 
            ref={audioRef} 
            src={currentTrack.url} 
            loop 
            onEnded={nextTrack}
        />

        {/* Visualizer / Icon */}
        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isPlaying ? 'bg-gold-500 text-goya-900 animate-pulse' : 'bg-goya-800 text-stone-400'}`}>
           <Music size={20} className={isPlaying ? 'animate-spin-slow' : ''} />
        </div>

        {/* Controls info */}
        <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-widest text-stone-400 font-bold">Goya Ambiyans</span>
            <div className="flex items-center gap-1 w-32 overflow-hidden">
                 <span className="text-xs font-bold whitespace-nowrap truncate">{currentTrack.name}</span>
            </div>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-2 border-l border-goya-700 pl-3">
             <button onClick={togglePlay} className="hover:text-gold-500 transition-colors">
                {isPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
             </button>
             <button onClick={nextTrack} className="hover:text-gold-500 transition-colors">
                <SkipForward size={18} />
             </button>
             <button onClick={toggleMute} className="hover:text-gold-500 transition-colors">
                {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
             </button>
        </div>
      </div>
    </div>
  );
};

export default AmbiencePlayer;
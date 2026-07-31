import React, { useState, useEffect } from 'react';
import { AUDIO_TRACKS } from '../data/mockData';
import { AudioTrack } from '../types';
import { meditationEngine } from '../utils/audioSynth';
import { Moon, Play, Pause, SkipBack, SkipForward, Timer, Eye, Accessibility, HeartPulse } from 'lucide-react';

export const MeditationView: React.FC = () => {
  const [activeTrack, setActiveTrack] = useState<AudioTrack>(AUDIO_TRACKS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(272); // e.g., 4:32 initial
  const [timerMinutes, setTimerMinutes] = useState<number | null>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setElapsedSeconds((prev) => {
          if (prev >= activeTrack.durationSeconds) {
            setIsPlaying(false);
            meditationEngine.stop();
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, activeTrack]);

  const handleTogglePlay = () => {
    if (isPlaying) {
      meditationEngine.stop();
      setIsPlaying(false);
    } else {
      meditationEngine.playPreset(activeTrack.synthPreset);
      setIsPlaying(true);
    }
  };

  const handleSelectTrack = (track: AudioTrack) => {
    meditationEngine.stop();
    setActiveTrack(track);
    setElapsedSeconds(0);
    meditationEngine.playPreset(track.synthPreset);
    setIsPlaying(true);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const renderTrackIcon = (iconName: string) => {
    switch (iconName) {
      case 'visibility':
        return <Eye className="w-5 h-5 text-primary-fixed-dim" />;
      case 'accessibility_new':
        return <Accessibility className="w-5 h-5 text-primary-fixed-dim" />;
      case 'self_improvement':
        return <HeartPulse className="w-5 h-5 text-primary-fixed-dim" />;
      default:
        return <Moon className="w-5 h-5 text-primary-fixed-dim" />;
    }
  };

  const progressPercent = Math.min(
    100,
    (elapsedSeconds / activeTrack.durationSeconds) * 100
  );

  return (
    <div className="flex-grow flex flex-col items-center justify-center min-h-[600px] w-full max-w-7xl mx-auto px-5 md:px-10 pt-4 pb-24 text-on-primary">
      {/* Header */}
      <div className="text-center mb-8 w-full">
        <h2 className="text-2xl md:text-4xl text-primary-fixed-dim font-bold mb-2">
          편안전활 오디오 가이드
        </h2>
        <p className="text-sm md:text-base text-primary-fixed-dim/70 max-w-lg mx-auto">
          신경계 이완 및 수면 통합 명상
        </p>
      </div>

      {/* Main Audio Player Card */}
      <div className="w-full max-w-md mx-auto bg-primary-container/40 backdrop-blur-md rounded-[32px] p-8 border border-primary-fixed-dim/10 shadow-[0_8px_32px_rgba(7,2,53,0.5)] relative overflow-hidden flex flex-col items-center">
        {/* Pulsing Visualizer Ring */}
        <div className="relative w-44 h-44 mb-6 flex items-center justify-center">
          <div
            className={`absolute inset-0 bg-primary-fixed-dim/20 rounded-full blur-2xl transition-all duration-700 ${
              isPlaying ? 'animate-pulse scale-110' : 'scale-90 opacity-40'
            }`}
          />
          <div
            className={`absolute inset-4 bg-primary-fixed-dim/30 rounded-full blur-xl transition-all duration-700 ${
              isPlaying ? 'animate-ping opacity-30' : 'opacity-10'
            }`}
          />
          <div className="w-24 h-24 bg-primary-fixed-dim/50 rounded-full flex items-center justify-center z-10 shadow-[0_0_20px_rgba(196,193,251,0.3)]">
            <Moon className="w-10 h-10 text-primary" />
          </div>
        </div>

        {/* Title & Status */}
        <div className="text-center w-full mb-6">
          <h3 className="text-xl font-bold text-primary-fixed mb-1">{activeTrack.title}</h3>
          <p className="text-xs text-primary-fixed-dim/70 uppercase tracking-widest font-semibold">
            {isPlaying ? 'NOW PLAYING' : 'PAUSED'}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="w-full flex items-center gap-3 mb-6">
          <span className="text-xs text-primary-fixed-dim/60 w-10 text-right font-mono">
            {formatTime(elapsedSeconds)}
          </span>
          <div
            className="flex-1 h-1.5 bg-surface-tint/30 rounded-full relative cursor-pointer group"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const pct = (e.clientX - rect.left) / rect.width;
              setElapsedSeconds(Math.floor(pct * activeTrack.durationSeconds));
            }}
          >
            <div
              className="absolute top-0 left-0 h-full bg-primary-fixed-dim rounded-full shadow-[0_0_10px_rgba(196,193,251,0.5)]"
              style={{ width: `${progressPercent}%` }}
            />
            <div
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 bg-primary-fixed rounded-full shadow-md group-hover:scale-125 transition-transform"
              style={{ left: `${progressPercent}%` }}
            />
          </div>
          <span className="text-xs text-primary-fixed-dim/60 w-10 font-mono">
            {activeTrack.durationText}
          </span>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-8 w-full">
          <button
            onClick={() => {
              setElapsedSeconds((prev) => Math.max(0, prev - 15));
            }}
            className="text-primary-fixed-dim/70 hover:text-primary-fixed transition-colors cursor-pointer"
            title="15초 뒤로"
          >
            <SkipBack className="w-7 h-7" />
          </button>

          <button
            id="play-pause-toggle-btn"
            onClick={handleTogglePlay}
            className="w-16 h-16 bg-primary-fixed-dim text-primary rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(196,193,251,0.2)] cursor-pointer"
          >
            {isPlaying ? <Pause className="w-8 h-8 fill-primary" /> : <Play className="w-8 h-8 fill-primary ml-1" />}
          </button>

          <button
            onClick={() => {
              setElapsedSeconds((prev) => Math.min(activeTrack.durationSeconds, prev + 15));
            }}
            className="text-primary-fixed-dim/70 hover:text-primary-fixed transition-colors cursor-pointer"
            title="15초 앞으로"
          >
            <SkipForward className="w-7 h-7" />
          </button>
        </div>

        {/* Timer Trigger */}
        <button
          onClick={() => {
            const next = timerMinutes === 10 ? 20 : timerMinutes === 20 ? 30 : 10;
            setTimerMinutes(next);
          }}
          className="absolute top-6 right-6 text-primary-fixed-dim/50 hover:text-primary-fixed-dim transition-colors flex items-center gap-1 cursor-pointer"
          title="수면 타이머 설정"
        >
          <Timer className="w-5 h-5" />
          {timerMinutes && <span className="text-xs font-semibold">{timerMinutes}m</span>}
        </button>
      </div>

      {/* Up Next List */}
      <div className="w-full max-w-2xl mx-auto mt-12">
        <h3 className="text-xl font-bold text-primary-fixed-dim mb-4 px-2">Up Next</h3>
        <div className="flex flex-col gap-3">
          {AUDIO_TRACKS.map((track) => {
            const isSelected = activeTrack.id === track.id;
            return (
              <div
                key={track.id}
                onClick={() => handleSelectTrack(track)}
                className={`rounded-2xl p-4 flex items-center gap-4 transition-all cursor-pointer border ${
                  isSelected
                    ? 'bg-primary-container/60 border-primary-fixed-dim/30 shadow-md'
                    : 'bg-primary-container/20 border-primary-fixed-dim/5 hover:bg-primary-container/40'
                }`}
              >
                <div className="w-12 h-12 rounded-xl bg-surface-tint/20 flex items-center justify-center flex-shrink-0">
                  {renderTrackIcon(track.iconName)}
                </div>

                <div className="flex-1">
                  <h4 className="text-base font-semibold text-primary-fixed-dim">
                    {track.title}
                  </h4>
                  <p className="text-xs text-primary-fixed-dim/60">
                    {track.durationText} • {track.category}
                  </p>
                </div>

                <button className="text-primary-fixed-dim/60 hover:text-primary-fixed">
                  {isSelected && isPlaying ? (
                    <Pause className="w-6 h-6 fill-primary-fixed-dim" />
                  ) : (
                    <Play className="w-6 h-6 fill-primary-fixed-dim" />
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

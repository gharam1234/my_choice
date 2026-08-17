import React, { useState, useEffect } from 'react';
import { AUDIO_TRACKS } from '../data/mockData';
import { AudioTrack } from '../types';
import { meditationEngine } from '../utils/audioSynth';
import { Moon, Play, Pause, SkipBack, SkipForward, Timer, Eye, Accessibility, HeartPulse } from 'lucide-react';

export const MeditationView: React.FC = () => {
  const [activeTrack, setActiveTrack] = useState<AudioTrack>(AUDIO_TRACKS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(272);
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
        return <Eye className="w-5 h-5 text-ink-soft" />;
      case 'accessibility_new':
        return <Accessibility className="w-5 h-5 text-ink-soft" />;
      case 'self_improvement':
        return <HeartPulse className="w-5 h-5 text-ink-soft" />;
      default:
        return <Moon className="w-5 h-5 text-ink-soft" />;
    }
  };

  const progressPercent = Math.min(
    100,
    (elapsedSeconds / activeTrack.durationSeconds) * 100
  );

  return (
    <div className="flex-grow flex flex-col items-center justify-center min-h-[600px] w-full max-w-7xl mx-auto px-5 md:px-10 pt-4 pb-24 font-sans">
      {/* Header */}
      <div className="text-center mb-10 w-full">
        <h2 className="text-2xl md:text-4xl font-bold mb-2 text-ink font-serif">
          편안한 이완 오디오 가이드
        </h2>
        <p className="text-sm md:text-base text-ink-soft max-w-lg mx-auto">
          신경계 이완 및 수면 통합 명상
        </p>
      </div>

      {/* Main Audio Player Card */}
      <div className="w-full max-w-md mx-auto bg-paper border border-outline p-8 relative overflow-hidden flex flex-col items-center" style={{ borderRadius: '2px' }}>
        {/* Breathing Visualizer — 종이 위 잔잔한 잉크 호흡 (블러 제거) */}
        <div className="relative w-44 h-44 mb-6 flex items-center justify-center">
          <div
            className="absolute inset-0 rounded-full transition-all duration-[3000ms] ease-in-out border border-ink"
            style={{
              opacity: isPlaying ? 0.18 : 0.06,
              transform: isPlaying ? 'scale(1.08)' : 'scale(0.92)',
            }}
          />
          <div
            className="absolute inset-4 rounded-full transition-all duration-[3000ms] ease-in-out border border-ink"
            style={{
              opacity: isPlaying ? 0.28 : 0.1,
              transform: isPlaying ? 'scale(1.06)' : 'scale(0.94)',
            }}
          />
          <div className="w-24 h-24 rounded-full flex items-center justify-center z-10 bg-paper border border-ink">
            <Moon className="w-10 h-10 text-ink" />
          </div>
        </div>

        {/* Title & Status */}
        <div className="text-center w-full mb-6">
          <h3 className="text-xl font-bold text-ink mb-1 font-serif">{activeTrack.title}</h3>
          <p className="text-[10px] text-ink-soft tracking-widest uppercase font-bold">
            {isPlaying ? 'Now Playing' : 'Paused'}
          </p>
        </div>

        {/* Progress Bar — 잉크 1px 라인 + 잉크 채움 */}
        <div className="w-full flex items-center gap-3 mb-7">
          <span className="text-xs text-ink-soft w-10 text-right font-mono">
            {formatTime(elapsedSeconds)}
          </span>
          <div
            className="flex-1 h-px bg-outline relative cursor-pointer"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const pct = (e.clientX - rect.left) / rect.width;
              setElapsedSeconds(Math.floor(pct * activeTrack.durationSeconds));
            }}
          >
            <div
              className="absolute top-0 left-0 h-full bg-ink"
              style={{ width: `${progressPercent}%` }}
            />
            <div
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 bg-ink border border-ink transition-transform"
              style={{ left: `${progressPercent}%`, borderRadius: '50%' }}
            />
          </div>
          <span className="text-xs text-ink-soft w-10 font-mono">
            {activeTrack.durationText}
          </span>
        </div>

        {/* Controls — 미니멀 잉크 단색 */}
        <div className="flex items-center justify-center gap-8 w-full">
          <button
            onClick={() => {
              setElapsedSeconds((prev) => Math.max(0, prev - 15));
            }}
            className="text-ink-soft hover:text-ink transition-colors cursor-pointer"
            title="15초 뒤로"
          >
            <SkipBack className="w-7 h-7" />
          </button>

          <button
            id="play-pause-toggle-btn"
            onClick={handleTogglePlay}
            className="w-16 h-16 bg-ink text-paper border border-ink flex items-center justify-center transition-all cursor-pointer hover:bg-on-paper-container"
            style={{ borderRadius: '50%' }}
          >
            {isPlaying ? <Pause className="w-8 h-8 fill-paper" /> : <Play className="w-8 h-8 fill-paper ml-1" />}
          </button>

          <button
            onClick={() => {
              setElapsedSeconds((prev) => Math.min(activeTrack.durationSeconds, prev + 15));
            }}
            className="text-ink-soft hover:text-ink transition-colors cursor-pointer"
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
          className="absolute top-6 right-6 text-ink-soft hover:text-ink transition-colors flex items-center gap-1.5 cursor-pointer"
          title="수면 타이머 설정"
        >
          <Timer className="w-5 h-5" />
          {timerMinutes && <span className="text-xs font-mono font-semibold">{timerMinutes}m</span>}
        </button>
      </div>

      {/* Up Next List */}
      <div className="w-full max-w-2xl mx-auto mt-14">
        <h3 className="text-xl font-bold text-ink mb-5 px-2 font-serif">Up Next</h3>
        <div className="flex flex-col gap-3">
          {AUDIO_TRACKS.map((track) => {
            const isSelected = activeTrack.id === track.id;
            return (
              <div
                key={track.id}
                onClick={() => handleSelectTrack(track)}
                className={`p-4 flex items-center gap-4 transition-colors cursor-pointer border ${
                  isSelected
                    ? 'bg-paper-deep border-ink'
                    : 'bg-paper border-outline hover:bg-paper-deep'
                }`}
                style={{ borderRadius: '2px' }}
              >
                <div className="w-12 h-12 flex items-center justify-center flex-shrink-0 bg-paper-deep border border-outline">
                  {renderTrackIcon(track.iconName)}
                </div>

                <div className="flex-1">
                  <h4 className="text-base font-semibold text-ink">
                    {track.title}
                  </h4>
                  <p className="text-xs text-ink-soft">
                    {track.durationText} · {track.category}
                  </p>
                </div>

                <button className="text-ink-soft hover:text-ink">
                  {isSelected && isPlaying ? (
                    <Pause className="w-6 h-6 fill-ink-soft" />
                  ) : (
                    <Play className="w-6 h-6 fill-ink-soft" />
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

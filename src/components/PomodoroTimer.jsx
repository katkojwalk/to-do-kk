import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, X, Bell, CheckCircle } from 'lucide-react';
import { sound } from '../utils/sound';

export const PomodoroTimer = ({ focusTask, onClose, onCompleteTask }) => {
  const [mode, setMode] = useState('focus'); // 'focus' (25m), 'shortBreak' (5m), 'longBreak' (15m)
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  const modeTimes = {
    focus: 25 * 60,
    shortBreak: 5 * 60,
    longBreak: 15 * 60
  };

  useEffect(() => {
    let interval = null;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      sound.playTimerEnd();
      alert(`🎉 ${mode === 'focus' ? 'Focus session completed! Take a break.' : 'Break finished! Back to focus.'}`);
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft, mode]);

  const changeMode = (newMode) => {
    setMode(newMode);
    setTimeLeft(modeTimes[newMode]);
    setIsRunning(false);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const percentage = Math.round(((modeTimes[mode] - timeLeft) / modeTimes[mode]) * 100);

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'var(--modal-overlay)',
      backdropFilter: 'blur(12px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '1rem'
    }}>
      <div className="glass-panel animate-pop" style={{ width: '100%', maxWidth: '420px', padding: '2rem', textAlign: 'center', position: 'relative' }}>
        
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{ position: 'absolute', top: '1rem', right: '1rem', color: 'var(--text-muted)' }}
        >
          <X size={20} />
        </button>

        <h2 style={{ fontSize: '1.3rem', fontWeight: '800', marginBottom: '0.4rem' }}>
          🎯 Focus Pomodoro
        </h2>

        {/* Task Linked Info */}
        {focusTask ? (
          <div style={{ margin: '0.75rem 0', padding: '0.6rem 0.85rem', background: 'var(--input-bg)', borderRadius: '0.65rem', border: '1px solid var(--panel-border)', fontSize: '0.88rem', fontWeight: '600', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
            <span>Working on: {focusTask.title}</span>
          </div>
        ) : (
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
            Deep Work Sprint
          </p>
        )}

        {/* Mode Switcher */}
        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginBottom: '1.5rem' }}>
          {[
            { id: 'focus', label: 'Focus 25m' },
            { id: 'shortBreak', label: 'Short Break 5m' },
            { id: 'longBreak', label: 'Long Break 15m' }
          ].map(m => (
            <button
              key={m.id}
              onClick={() => changeMode(m.id)}
              style={{
                padding: '0.4rem 0.75rem',
                borderRadius: '0.5rem',
                fontSize: '0.8rem',
                fontWeight: '600',
                background: mode === m.id ? 'var(--accent)' : 'var(--input-bg)',
                color: mode === m.id ? '#fff' : 'var(--text-muted)'
              }}
            >
              {m.label}
            </button>
          ))}
        </div>

        {/* Big Display Clock */}
        <div style={{
          fontSize: '4rem',
          fontWeight: '800',
          fontFamily: 'Outfit, monospace',
          letterSpacing: '0.05em',
          color: 'var(--text-main)',
          margin: '1rem 0'
        }}>
          {formatTime(timeLeft)}
        </div>

        {/* Controls */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginTop: '1.5rem' }}>
          <button
            onClick={() => {
              sound.playClick();
              setIsRunning(!isRunning);
            }}
            className="btn-primary"
            style={{ padding: '0.8rem 2rem', fontSize: '1rem', borderRadius: '0.75rem' }}
          >
            {isRunning ? <Pause size={20} /> : <Play size={20} />}
            <span>{isRunning ? 'Pause' : 'Start Focus'}</span>
          </button>

          <button
            onClick={() => {
              setIsRunning(false);
              setTimeLeft(modeTimes[mode]);
            }}
            className="btn-secondary"
            style={{ padding: '0.8rem', borderRadius: '0.75rem' }}
            title="Reset Timer"
          >
            <RotateCcw size={20} />
          </button>
        </div>

        {/* Complete linked task option */}
        {focusTask && !focusTask.completed && (
          <button
            onClick={() => {
              onCompleteTask(focusTask.id);
              onClose();
            }}
            style={{ marginTop: '1.5rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-low)', fontSize: '0.85rem', fontWeight: '600' }}
          >
            <CheckCircle size={16} /> Mark "{focusTask.title}" as Completed
          </button>
        )}

      </div>
    </div>
  );
};

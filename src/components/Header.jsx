import React, { useState } from 'react';
import { 
  Sparkles, 
  Volume2, 
  VolumeX, 
  Download, 
  Upload, 
  Timer, 
  HelpCircle, 
  CheckSquare,
  Moon,
  Sun,
  Zap,
  Shield
} from 'lucide-react';
import { THEMES } from '../utils/constants';

export const Header = ({ 
  currentTheme, 
  onSelectTheme, 
  soundEnabled, 
  onToggleSound,
  onExport,
  onImport,
  onOpenPomodoro,
  onOpenShortcuts
}) => {
  const [showThemeMenu, setShowThemeMenu] = useState(false);

  const getThemeIcon = (themeId) => {
    switch (themeId) {
      case 'dark-glass': return <Moon size={16} />;
      case 'light-clean': return <Sun size={16} />;
      case 'neon-synth': return <Zap size={16} />;
      case 'midnight-oled': return <Shield size={16} />;
      default: return <Moon size={16} />;
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target.result);
          if (Array.isArray(parsed)) {
            onImport(parsed);
          } else {
            alert('Invalid backup file format.');
          }
        } catch (err) {
          alert('Could not read JSON file.');
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <header className="glass-panel" style={{ padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
      {/* Brand & Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
        <div style={{
          width: '42px',
          height: '42px',
          borderRadius: '0.75rem',
          background: 'linear-gradient(135deg, var(--accent), #ec4899)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 14px var(--accent-glow)',
          color: '#fff'
        }}>
          <CheckSquare size={24} strokeWidth={2.5} />
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <h1 style={{ fontSize: '1.4rem', fontWeight: '800', background: 'linear-gradient(90deg, var(--text-main), var(--accent))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              TaskPulse <span style={{ fontSize: '0.7rem', padding: '0.15rem 0.4rem', background: 'var(--badge-bg)', border: '1px solid var(--panel-border)', borderRadius: '4px', WebkitTextFillColor: 'var(--accent)', verticalAlign: 'middle', textTransform: 'uppercase', letterSpacing: '0.05em' }}>PRO</span>
            </h1>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Ultra-modern task management suite</p>
        </div>
      </div>

      {/* Action Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
        
        {/* Pomodoro Timer Toggle */}
        <button 
          onClick={onOpenPomodoro}
          className="btn-secondary" 
          title="Open Focus Pomodoro Timer"
          style={{ fontSize: '0.85rem' }}
        >
          <Timer size={16} style={{ color: 'var(--accent)' }} />
          <span>Focus Mode</span>
        </button>

        {/* Theme Selector */}
        <div style={{ position: 'relative' }}>
          <button 
            onClick={() => setShowThemeMenu(!showThemeMenu)} 
            className="btn-secondary"
            title="Change Theme"
            style={{ fontSize: '0.85rem' }}
          >
            {getThemeIcon(currentTheme)}
            <span style={{ textTransform: 'capitalize' }}>
              {THEMES.find(t => t.id === currentTheme)?.name.split(' ')[0] || 'Theme'}
            </span>
          </button>

          {showThemeMenu && (
            <div 
              className="glass-panel animate-pop" 
              style={{
                position: 'absolute',
                top: '120%',
                right: 0,
                zIndex: 100,
                width: '200px',
                padding: '0.5rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.25rem'
              }}
            >
              {THEMES.map(theme => (
                <button
                  key={theme.id}
                  onClick={() => {
                    onSelectTheme(theme.id);
                    setShowThemeMenu(false);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    padding: '0.5rem 0.75rem',
                    borderRadius: '0.5rem',
                    fontSize: '0.85rem',
                    color: currentTheme === theme.id ? 'var(--accent)' : 'var(--text-main)',
                    background: currentTheme === theme.id ? 'var(--accent-light)' : 'transparent',
                    textAlign: 'left'
                  }}
                >
                  {getThemeIcon(theme.id)}
                  <span>{theme.name}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Mute/Sound Toggle */}
        <button 
          onClick={onToggleSound} 
          className="btn-secondary"
          title={soundEnabled ? 'Mute Sound Effects' : 'Unmute Sound Effects'}
          style={{ padding: '0.6rem' }}
        >
          {soundEnabled ? <Volume2 size={18} style={{ color: 'var(--accent)' }} /> : <VolumeX size={18} style={{ color: 'var(--text-dim)' }} />}
        </button>

        {/* Data Backup / Export */}
        <button 
          onClick={onExport}
          className="btn-secondary" 
          title="Export Backup (JSON)"
          style={{ padding: '0.6rem' }}
        >
          <Download size={18} />
        </button>

        {/* Data Restore / Import */}
        <label className="btn-secondary" style={{ padding: '0.6rem', cursor: 'pointer' }} title="Import Backup (JSON)">
          <Upload size={18} />
          <input type="file" accept=".json" onChange={handleFileChange} style={{ display: 'none' }} />
        </label>

        {/* Shortcuts Help */}
        <button 
          onClick={onOpenShortcuts} 
          className="btn-secondary"
          title="Keyboard Shortcuts"
          style={{ padding: '0.6rem' }}
        >
          <HelpCircle size={18} />
        </button>
      </div>
    </header>
  );
};

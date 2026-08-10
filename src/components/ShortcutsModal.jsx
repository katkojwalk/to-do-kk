import React from 'react';
import { X, Command, Keyboard } from 'lucide-react';

export const ShortcutsModal = ({ onClose }) => {
  const shortcuts = [
    { key: 'Ctrl + N / Shift + N', desc: 'Create new task / Focus input' },
    { key: '/ or Ctrl + F', desc: 'Search tasks instantly' },
    { key: 'Esc', desc: 'Close open modals & dialogs' },
    { key: 'Shift + F', desc: 'Open Focus Pomodoro timer' },
    { key: 'Shift + T', desc: 'Cycle app theme color palettes' }
  ];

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
      <div className="glass-panel animate-pop" style={{ width: '100%', maxWidth: '440px', padding: '1.75rem' }}>
        
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Keyboard size={20} style={{ color: 'var(--accent)' }} /> Keyboard Shortcuts
          </h2>
          <button onClick={onClose} style={{ color: 'var(--text-muted)' }}>
            <X size={20} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {shortcuts.map((sc, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.6rem 0.85rem', background: 'var(--input-bg)', borderRadius: '0.5rem', border: '1px solid var(--panel-border)' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-main)' }}>{sc.desc}</span>
              <kbd style={{ fontSize: '0.75rem', fontWeight: '700', padding: '0.2rem 0.5rem', borderRadius: '4px', background: 'var(--card-bg)', border: '1px solid var(--card-border)', color: 'var(--accent)' }}>
                {sc.key}
              </kbd>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

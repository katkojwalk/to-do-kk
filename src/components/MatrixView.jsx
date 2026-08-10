import React from 'react';
import { Flame, Calendar, Users, ShieldAlert, Check, Edit3, Trash2 } from 'lucide-react';
import { PRIORITIES } from '../utils/constants';

export const MatrixView = ({ tasks, onToggleComplete, onEdit, onDelete }) => {
  const quadrants = [
    {
      id: 'do-first',
      title: '🔥 Do First (Urgent)',
      desc: 'High impact tasks requiring immediate focus',
      border: 'var(--color-urgent)',
      tasks: tasks.filter(t => !t.completed && t.priority === 'urgent')
    },
    {
      id: 'schedule',
      title: '📅 Schedule (Important)',
      desc: 'Strategic goals with high value',
      border: 'var(--color-high)',
      tasks: tasks.filter(t => !t.completed && t.priority === 'high')
    },
    {
      id: 'delegate',
      title: '🤝 Delegate (Medium)',
      desc: 'Operational or quick turnaround items',
      border: 'var(--color-medium)',
      tasks: tasks.filter(t => !t.completed && t.priority === 'medium')
    },
    {
      id: 'dont-do',
      title: '🌱 Low Priority (Routine)',
      desc: 'Nice-to-haves and minor background tasks',
      border: 'var(--color-low)',
      tasks: tasks.filter(t => !t.completed && t.priority === 'low')
    }
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.2rem' }}>
      {quadrants.map(q => (
        <div
          key={q.id}
          className="glass-panel"
          style={{
            padding: '1.2rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.85rem',
            borderTop: `4px solid ${q.border}`,
            minHeight: '260px'
          }}
        >
          <div>
            <h3 style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--text-main)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span>{q.title}</span>
              <span style={{ fontSize: '0.75rem', padding: '0.1rem 0.5rem', borderRadius: '99px', background: 'var(--input-bg)', color: 'var(--text-muted)' }}>
                {q.tasks.length}
              </span>
            </h3>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{q.desc}</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', flex: 1 }}>
            {q.tasks.length === 0 ? (
              <div style={{ padding: '1.5rem 1rem', textAlign: 'center', border: '1px dashed var(--panel-border)', borderRadius: '0.6rem', color: 'var(--text-dim)', fontSize: '0.82rem' }}>
                No active tasks in this quadrant
              </div>
            ) : (
              q.tasks.map(t => (
                <div
                  key={t.id}
                  className="glass-card"
                  style={{ padding: '0.75rem 0.9rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flex: 1, minWidth: 0 }}>
                    <button
                      onClick={() => onToggleComplete(t.id)}
                      style={{
                        width: '18px',
                        height: '18px',
                        borderRadius: '50%',
                        border: '2px solid var(--text-muted)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}
                    >
                      {t.completed && <Check size={11} />}
                    </button>
                    <span style={{ fontSize: '0.88rem', fontWeight: '500', color: 'var(--text-main)', truncate: true }}>
                      {t.title}
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <button onClick={() => onEdit(t)} title="Edit" style={{ color: 'var(--text-muted)' }}>
                      <Edit3 size={14} />
                    </button>
                    <button onClick={() => onDelete(t.id)} title="Delete" style={{ color: 'var(--color-urgent)' }}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

import React from 'react';
import { Plus, Check, Play, Edit3, Trash2, Tag, Clock, Calendar } from 'lucide-react';
import { CATEGORIES, PRIORITIES } from '../utils/constants';
import { sound } from '../utils/sound';

export const KanbanBoard = ({ 
  tasks, 
  onToggleComplete, 
  onDelete, 
  onEdit, 
  onStartFocus 
}) => {
  const columns = [
    {
      id: 'todo',
      title: '📋 To Do',
      color: '#3b82f6',
      tasks: tasks.filter(t => !t.completed && (!t.subtasks || t.subtasks.every(s => !s.completed)))
    },
    {
      id: 'in-progress',
      title: '⚡ In Progress',
      color: '#f59e0b',
      tasks: tasks.filter(t => !t.completed && t.subtasks && t.subtasks.length > 0 && t.subtasks.some(s => s.completed))
    },
    {
      id: 'done',
      title: '✅ Completed',
      color: '#10b981',
      tasks: tasks.filter(t => t.completed)
    }
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.2rem', alignItems: 'start' }}>
      {columns.map(col => (
        <div 
          key={col.id}
          className="glass-panel"
          style={{
            padding: '1rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.85rem',
            minHeight: '400px',
            borderTop: `3px solid ${col.color}`
          }}
        >
          {/* Column Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--text-main)' }}>
              {col.title}
            </h3>
            <span style={{
              fontSize: '0.75rem',
              fontWeight: '700',
              padding: '0.15rem 0.55rem',
              borderRadius: '99px',
              background: 'var(--input-bg)',
              color: 'var(--text-muted)'
            }}>
              {col.tasks.length}
            </span>
          </div>

          {/* Cards Stack */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', flex: 1 }}>
            {col.tasks.length === 0 ? (
              <div style={{
                textAlign: 'center',
                padding: '2rem 1rem',
                border: '2px dashed var(--panel-border)',
                borderRadius: '0.75rem',
                color: 'var(--text-dim)',
                fontSize: '0.85rem'
              }}>
                No tasks in this column
              </div>
            ) : (
              col.tasks.map(task => {
                const priorityObj = PRIORITIES[task.priority] || PRIORITIES.medium;
                const categoryObj = CATEGORIES.find(c => c.id === task.category) || CATEGORIES[1];
                const subtasks = task.subtasks || [];
                const completedSubtasks = subtasks.filter(s => s.completed).length;

                return (
                  <div 
                    key={task.id}
                    className="glass-card animate-fade-in"
                    style={{
                      padding: '0.85rem 1rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.5rem',
                      borderLeft: `3px solid ${priorityObj.color}`
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.5rem' }}>
                      <span style={{
                        fontSize: '0.92rem',
                        fontWeight: '600',
                        color: 'var(--text-main)',
                        textDecoration: task.completed ? 'line-through' : 'none'
                      }}>
                        {task.title}
                      </span>
                      <button
                        onClick={() => onToggleComplete(task.id)}
                        style={{
                          width: '20px',
                          height: '20px',
                          borderRadius: '50%',
                          border: task.completed ? `2px solid ${priorityObj.color}` : '2px solid var(--text-muted)',
                          background: task.completed ? priorityObj.color : 'transparent',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0
                        }}
                      >
                        {task.completed && <Check size={12} color="#fff" strokeWidth={3} />}
                      </button>
                    </div>

                    {task.description && (
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        {task.description}
                      </p>
                    )}

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.2rem', fontSize: '0.75rem' }}>
                      <span className={`badge badge-${task.priority}`}>
                        {priorityObj.badge} {priorityObj.label}
                      </span>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        {!task.completed && (
                          <button onClick={() => onStartFocus(task)} title="Focus" style={{ color: 'var(--accent)' }}>
                            <Play size={14} />
                          </button>
                        )}
                        <button onClick={() => onEdit(task)} title="Edit" style={{ color: 'var(--text-muted)' }}>
                          <Edit3 size={14} />
                        </button>
                        <button onClick={() => onDelete(task.id)} title="Delete" style={{ color: 'var(--color-urgent)' }}>
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

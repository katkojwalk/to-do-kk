import React, { useState } from 'react';
import { 
  Check, 
  Star, 
  Pin, 
  Trash2, 
  Edit3, 
  Clock, 
  Calendar, 
  Tag, 
  ChevronDown, 
  ChevronUp, 
  Play, 
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { CATEGORIES, PRIORITIES } from '../utils/constants';
import { sound } from '../utils/sound';

export const TaskItem = ({ 
  task, 
  onToggleComplete, 
  onToggleStar, 
  onTogglePin, 
  onDelete, 
  onEdit, 
  onToggleSubtask,
  onStartFocus
}) => {
  const [showSubtasks, setShowSubtasks] = useState(false);

  const categoryObj = CATEGORIES.find(c => c.id === task.category) || CATEGORIES[1];
  const priorityObj = PRIORITIES[task.priority] || PRIORITIES.medium;

  const subtasks = task.subtasks || [];
  const completedSubtasks = subtasks.filter(s => s.completed).length;

  const handleCheck = () => {
    const nextState = !task.completed;
    onToggleComplete(task.id);

    if (nextState) {
      sound.playComplete();
      // Trigger canvas-confetti celebration!
      confetti({
        particleCount: 45,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#6366f1', '#ec4899', '#10b981', '#f59e0b']
      });
    } else {
      sound.playClick();
    }
  };

  // Due date status badge text & styling
  const getDueDateStatus = () => {
    if (!task.dueDate) return null;
    const today = new Date().toISOString().split('T')[0];
    if (task.completed) {
      return { text: task.dueDate, color: 'var(--text-dim)', isOverdue: false };
    }
    if (task.dueDate < today) {
      return { text: `Overdue (${task.dueDate})`, color: 'var(--color-urgent)', isOverdue: true };
    }
    if (task.dueDate === today) {
      return { text: `Today ${task.dueTime ? 'at ' + task.dueTime : ''}`, color: 'var(--color-high)', isOverdue: false };
    }
    return { text: `${task.dueDate}`, color: 'var(--text-muted)', isOverdue: false };
  };

  const dueStatus = getDueDateStatus();

  return (
    <div 
      className={`glass-card animate-fade-in ${task.completed ? 'task-completed' : ''}`} 
      style={{
        padding: '1rem 1.2rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.65rem',
        position: 'relative',
        opacity: task.completed ? 0.7 : 1,
        borderLeft: `4px solid ${priorityObj.color}`,
        transition: 'all 0.25s ease'
      }}
    >
      {/* Top Main Row */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
        
        {/* Animated Checkbox */}
        <button
          onClick={handleCheck}
          title={task.completed ? "Mark incomplete" : "Mark completed"}
          style={{
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            border: task.completed ? `2px solid ${priorityObj.color}` : '2px solid var(--text-muted)',
            background: task.completed ? priorityObj.color : 'transparent',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: '2px',
            transition: 'all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)',
            flexShrink: 0
          }}
        >
          {task.completed && <Check size={14} color="#ffffff" strokeWidth={3} />}
        </button>

        {/* Content Box */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.2rem' }}>
            
            {/* Title */}
            <span style={{
              fontSize: '1rem',
              fontWeight: '600',
              color: 'var(--text-main)',
              textDecoration: task.completed ? 'line-through' : 'none',
              wordBreak: 'break-word'
            }}>
              {task.title}
            </span>

            {/* Pin Badge */}
            {task.pinned && (
              <span title="Pinned task" style={{ color: 'var(--accent)', display: 'inline-flex' }}>
                <Pin size={14} fill="var(--accent)" />
              </span>
            )}
          </div>

          {/* Optional Description */}
          {task.description && (
            <p style={{
              fontSize: '0.85rem',
              color: 'var(--text-muted)',
              marginBottom: '0.4rem',
              lineHeight: '1.4'
            }}>
              {task.description}
            </p>
          )}

          {/* Badges & Metadata Row */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap', fontSize: '0.78rem' }}>
            
            {/* Priority Badge */}
            <span className={`badge badge-${task.priority}`}>
              {priorityObj.badge} {priorityObj.label}
            </span>

            {/* Category Pill */}
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.3rem',
              padding: '0.15rem 0.55rem',
              borderRadius: '99px',
              background: 'var(--panel-bg)',
              border: '1px solid var(--panel-border)',
              color: categoryObj.color,
              fontWeight: '500'
            }}>
              <Tag size={12} /> {categoryObj.name}
            </span>

            {/* Due Date Indicator */}
            {dueStatus && (
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.3rem',
                color: dueStatus.color,
                fontWeight: dueStatus.isOverdue ? '700' : '500'
              }}>
                {dueStatus.isOverdue ? <AlertTriangle size={13} /> : <Calendar size={13} />}
                {dueStatus.text}
              </span>
            )}

            {/* Time Estimate */}
            {task.estimatedTime && (
              <span style={{ color: 'var(--text-dim)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                <Clock size={12} /> {task.estimatedTime}m
              </span>
            )}

            {/* Subtasks Progress Pill */}
            {subtasks.length > 0 && (
              <button
                onClick={() => setShowSubtasks(!showSubtasks)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  padding: '0.15rem 0.55rem',
                  borderRadius: '99px',
                  background: completedSubtasks === subtasks.length ? 'var(--color-low-bg)' : 'var(--badge-bg)',
                  color: completedSubtasks === subtasks.length ? 'var(--color-low)' : 'var(--accent)',
                  fontWeight: '600',
                  fontSize: '0.75rem'
                }}
              >
                <CheckCircle2 size={12} /> {completedSubtasks}/{subtasks.length} Subtasks
                {showSubtasks ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
              </button>
            )}
          </div>
        </div>

        {/* Right Action Icons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexShrink: 0 }}>
          
          {/* Focus Timer Button */}
          {!task.completed && (
            <button
              onClick={() => onStartFocus(task)}
              title="Start Pomodoro Focus on Task"
              style={{ padding: '0.35rem', color: 'var(--text-muted)' }}
              className="btn-secondary"
            >
              <Play size={15} style={{ color: 'var(--accent)' }} />
            </button>
          )}

          {/* Favorite Star */}
          <button
            onClick={() => {
              sound.playClick();
              onToggleStar(task.id);
            }}
            title={task.starred ? "Unstar task" : "Star task"}
            style={{ padding: '0.35rem', color: task.starred ? '#f59e0b' : 'var(--text-dim)' }}
          >
            <Star size={16} fill={task.starred ? '#f59e0b' : 'none'} />
          </button>

          {/* Pin */}
          <button
            onClick={() => {
              sound.playClick();
              onTogglePin(task.id);
            }}
            title={task.pinned ? "Unpin task" : "Pin task to top"}
            style={{ padding: '0.35rem', color: task.pinned ? 'var(--accent)' : 'var(--text-dim)' }}
          >
            <Pin size={16} fill={task.pinned ? 'var(--accent)' : 'none'} />
          </button>

          {/* Edit */}
          <button
            onClick={() => onEdit(task)}
            title="Edit Task Details"
            style={{ padding: '0.35rem', color: 'var(--text-muted)' }}
          >
            <Edit3 size={16} />
          </button>

          {/* Delete */}
          <button
            onClick={() => {
              sound.playDelete();
              onDelete(task.id);
            }}
            title="Delete Task"
            style={{ padding: '0.35rem', color: 'var(--color-urgent)' }}
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {/* Subtasks Accordion */}
      {showSubtasks && subtasks.length > 0 && (
        <div style={{ marginTop: '0.4rem', paddingLeft: '2.5rem', display: 'flex', flexDirection: 'column', gap: '0.4rem', paddingTop: '0.4rem', borderTop: '1px dashed var(--panel-border)' }}>
          {subtasks.map((st) => (
            <div 
              key={st.id}
              onClick={() => onToggleSubtask(task.id, st.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.83rem',
                color: st.completed ? 'var(--text-dim)' : 'var(--text-main)',
                cursor: 'pointer',
                userSelect: 'none'
              }}
            >
              <div style={{
                width: '16px',
                height: '16px',
                borderRadius: '4px',
                border: st.completed ? '1px solid var(--accent)' : '1px solid var(--text-muted)',
                background: st.completed ? 'var(--accent)' : 'transparent',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {st.completed && <Check size={11} color="#fff" strokeWidth={3} />}
              </div>
              <span style={{ textDecoration: st.completed ? 'line-through' : 'none' }}>
                {st.title}
              </span>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};

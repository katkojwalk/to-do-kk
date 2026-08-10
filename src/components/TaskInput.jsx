import React, { useState } from 'react';
import { Plus, Calendar, Clock, Tag, Flag, ChevronDown, ChevronUp, Check } from 'lucide-react';
import { CATEGORIES, PRIORITIES } from '../utils/constants';
import { sound } from '../utils/sound';

export const TaskInput = ({ onAddTask }) => {
  const [title, setTitle] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('work');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');
  const [dueTime, setDueTime] = useState('');
  const [estimatedTime, setEstimatedTime] = useState('');
  const [subtaskInput, setSubtaskInput] = useState('');
  const [subtasks, setSubtasks] = useState([]);

  const handleAddSubtask = () => {
    if (subtaskInput.trim()) {
      setSubtasks([...subtasks, { id: `sub-${Date.now()}`, title: subtaskInput.trim(), completed: false }]);
      setSubtaskInput('');
    }
  };

  const handleRemoveSubtask = (id) => {
    setSubtasks(subtasks.filter(s => s.id !== id));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    sound.playClick();
    onAddTask({
      title: title.trim(),
      description: description.trim(),
      category,
      priority,
      dueDate: dueDate || null,
      dueTime: dueTime || null,
      estimatedTime: estimatedTime ? parseInt(estimatedTime, 10) : null,
      subtasks
    });

    // Reset Form
    setTitle('');
    setDescription('');
    setCategory('work');
    setPriority('medium');
    setDueDate('');
    setDueTime('');
    setEstimatedTime('');
    setSubtasks([]);
    setIsExpanded(false);
  };

  return (
    <form className="glass-panel" onSubmit={handleSubmit} style={{ padding: '1rem', transition: 'all 0.3s ease' }}>
      
      {/* Primary Input Line */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to be done? (Press Enter to add)..."
          style={{
            flex: 1,
            background: 'var(--input-bg)',
            border: '1px solid var(--input-border)',
            borderRadius: '0.75rem',
            padding: '0.8rem 1.1rem',
            fontSize: '1rem',
            color: 'var(--text-main)',
            outline: 'none',
            transition: 'border-color 0.2s ease'
          }}
          onFocus={() => setIsExpanded(true)}
        />

        <button
          type="button"
          onClick={() => setIsExpanded(!isExpanded)}
          className="btn-secondary"
          title="Toggle details"
          style={{ padding: '0.8rem 0.9rem' }}
        >
          {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>

        <button type="submit" className="btn-primary" style={{ padding: '0.8rem 1.25rem' }}>
          <Plus size={18} />
          <span>Add Task</span>
        </button>
      </div>

      {/* Expanded Details Section */}
      {isExpanded && (
        <div className="animate-fade-in" style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--panel-border)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          
          {/* Optional Description */}
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add detailed notes or instructions (optional)..."
            rows={2}
            style={{
              width: '100%',
              background: 'var(--input-bg)',
              border: '1px solid var(--input-border)',
              borderRadius: '0.6rem',
              padding: '0.65rem 0.85rem',
              fontSize: '0.88rem',
              color: 'var(--text-main)',
              outline: 'none',
              resize: 'vertical'
            }}
          />

          {/* Controls Bar: Category, Priority, Due Date, Est. Time */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.75rem' }}>
            
            {/* Category Select */}
            <div>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem', marginBottom: '0.3rem' }}>
                <Tag size={13} /> Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                style={{
                  width: '100%',
                  background: 'var(--input-bg)',
                  border: '1px solid var(--input-border)',
                  borderRadius: '0.5rem',
                  padding: '0.5rem 0.75rem',
                  fontSize: '0.85rem',
                  color: 'var(--text-main)',
                  outline: 'none'
                }}
              >
                {CATEGORIES.filter(c => c.id !== 'all').map(cat => (
                  <option key={cat.id} value={cat.id} style={{ background: 'var(--bg-app)' }}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Priority Select */}
            <div>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem', marginBottom: '0.3rem' }}>
                <Flag size={13} /> Priority
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                style={{
                  width: '100%',
                  background: 'var(--input-bg)',
                  border: '1px solid var(--input-border)',
                  borderRadius: '0.5rem',
                  padding: '0.5rem 0.75rem',
                  fontSize: '0.85rem',
                  color: 'var(--text-main)',
                  outline: 'none'
                }}
              >
                {Object.entries(PRIORITIES).map(([key, p]) => (
                  <option key={key} value={key} style={{ background: 'var(--bg-app)' }}>
                    {p.badge} {p.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Due Date & Time */}
            <div>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem', marginBottom: '0.3rem' }}>
                <Calendar size={13} /> Due Date
              </label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                style={{
                  width: '100%',
                  background: 'var(--input-bg)',
                  border: '1px solid var(--input-border)',
                  borderRadius: '0.5rem',
                  padding: '0.5rem 0.75rem',
                  fontSize: '0.85rem',
                  color: 'var(--text-main)',
                  outline: 'none'
                }}
              />
            </div>

            {/* Est Time (minutes) */}
            <div>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem', marginBottom: '0.3rem' }}>
                <Clock size={13} /> Est. Minutes
              </label>
              <input
                type="number"
                min="1"
                max="480"
                placeholder="e.g. 30"
                value={estimatedTime}
                onChange={(e) => setEstimatedTime(e.target.value)}
                style={{
                  width: '100%',
                  background: 'var(--input-bg)',
                  border: '1px solid var(--input-border)',
                  borderRadius: '0.5rem',
                  padding: '0.5rem 0.75rem',
                  fontSize: '0.85rem',
                  color: 'var(--text-main)',
                  outline: 'none'
                }}
              />
            </div>
          </div>

          {/* Subtasks / Checklist Creator */}
          <div>
            <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem' }}>
              Subtasks / Checklist ({subtasks.length})
            </label>
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <input
                type="text"
                value={subtaskInput}
                onChange={(e) => setSubtaskInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSubtask())}
                placeholder="Add subtask..."
                style={{
                  flex: 1,
                  background: 'var(--input-bg)',
                  border: '1px solid var(--input-border)',
                  borderRadius: '0.5rem',
                  padding: '0.4rem 0.75rem',
                  fontSize: '0.85rem'
                }}
              />
              <button
                type="button"
                onClick={handleAddSubtask}
                className="btn-secondary"
                style={{ padding: '0.4rem 0.75rem', fontSize: '0.8rem' }}
              >
                + Subtask
              </button>
            </div>

            {subtasks.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                {subtasks.map((st) => (
                  <div key={st.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.3rem 0.6rem', background: 'var(--input-bg)', borderRadius: '0.4rem', fontSize: '0.82rem' }}>
                    <span>• {st.title}</span>
                    <button type="button" onClick={() => handleRemoveSubtask(st.id)} style={{ color: 'var(--color-urgent)', fontSize: '0.8rem' }}>✕</button>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      )}
    </form>
  );
};

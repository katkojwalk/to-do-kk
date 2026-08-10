import React, { useState } from 'react';
import { Search, ArrowUpDown, CheckSquare, Trash2, Sparkles, Filter, X } from 'lucide-react';
import { TaskItem } from './TaskItem';

export const TaskList = ({
  tasks,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  onToggleComplete,
  onToggleStar,
  onTogglePin,
  onDelete,
  onEdit,
  onToggleSubtask,
  onStartFocus
}) => {
  const [selectedTaskIds, setSelectedTaskIds] = useState([]);

  // Separate pinned vs standard tasks
  const pinnedTasks = tasks.filter(t => t.pinned);
  const unpinnedTasks = tasks.filter(t => !t.pinned);

  const toggleSelectTask = (id) => {
    if (selectedTaskIds.includes(id)) {
      setSelectedTaskIds(selectedTaskIds.filter(i => i !== id));
    } else {
      setSelectedTaskIds([...selectedTaskIds, id]);
    }
  };

  const handleSelectAll = () => {
    if (selectedTaskIds.length === tasks.length) {
      setSelectedTaskIds([]);
    } else {
      setSelectedTaskIds(tasks.map(t => t.id));
    }
  };

  const handleBulkComplete = () => {
    selectedTaskIds.forEach(id => onToggleComplete(id));
    setSelectedTaskIds([]);
  };

  const handleBulkDelete = () => {
    if (confirm(`Delete ${selectedTaskIds.length} selected tasks?`)) {
      selectedTaskIds.forEach(id => onDelete(id));
      setSelectedTaskIds([]);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      
      {/* Search & Sort Controls Bar */}
      <div className="glass-panel" style={{ padding: '0.85rem 1.1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap' }}>
        
        {/* Search Bar */}
        <div style={{ position: 'relative', flex: 1, minWidth: '220px' }}>
          <Search size={17} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search tasks, descriptions, or tags... (Press / to focus)"
            style={{
              width: '100%',
              background: 'var(--input-bg)',
              border: '1px solid var(--input-border)',
              borderRadius: '0.65rem',
              padding: '0.55rem 0.85rem 0.55rem 2.5rem',
              fontSize: '0.88rem',
              color: 'var(--text-main)',
              outline: 'none'
            }}
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }}
            >
              <X size={15} />
            </button>
          )}
        </div>

        {/* Sort Select */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <ArrowUpDown size={15} style={{ color: 'var(--text-muted)' }} />
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            style={{
              background: 'var(--input-bg)',
              border: '1px solid var(--input-border)',
              borderRadius: '0.6rem',
              padding: '0.5rem 0.75rem',
              fontSize: '0.85rem',
              color: 'var(--text-main)',
              outline: 'none'
            }}
          >
            <option value="created" style={{ background: 'var(--bg-app)' }}>Sort by Date Created</option>
            <option value="dueDate" style={{ background: 'var(--bg-app)' }}>Sort by Due Date</option>
            <option value="priority" style={{ background: 'var(--bg-app)' }}>Sort by Priority</option>
            <option value="title" style={{ background: 'var(--bg-app)' }}>Sort Alphabetically</option>
          </select>
        </div>
      </div>

      {/* Bulk Action Header (shows if any selected or search results) */}
      {selectedTaskIds.length > 0 && (
        <div className="glass-panel animate-fade-in" style={{ padding: '0.6rem 1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--accent-light)', borderColor: 'var(--accent)' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--accent)' }}>
            {selectedTaskIds.length} tasks selected
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button onClick={handleBulkComplete} className="btn-secondary" style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}>
              <CheckSquare size={14} /> Mark Complete
            </button>
            <button onClick={handleBulkDelete} className="btn-secondary" style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem', color: 'var(--color-urgent)' }}>
              <Trash2 size={14} /> Delete Selected
            </button>
          </div>
        </div>
      )}

      {/* Empty State */}
      {tasks.length === 0 ? (
        <div className="glass-panel" style={{ padding: '3.5rem 1.5rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--accent-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)' }}>
            <Sparkles size={32} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '0.3rem' }}>
              No tasks found
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', maxWidth: '360px', margin: '0 auto' }}>
              {searchQuery ? `No matches for "${searchQuery}". Try clearing search or switching filters.` : "You're all caught up! Enjoy your day or add a new task above."}
            </p>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          
          {/* Pinned Tasks Section */}
          {pinnedTasks.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--accent)', letterSpacing: '0.05em', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                📌 Pinned Tasks ({pinnedTasks.length})
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                {pinnedTasks.map(task => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggleComplete={onToggleComplete}
                    onToggleStar={onToggleStar}
                    onTogglePin={onTogglePin}
                    onDelete={onDelete}
                    onEdit={onEdit}
                    onToggleSubtask={onToggleSubtask}
                    onStartFocus={onStartFocus}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Standard Tasks Section */}
          {unpinnedTasks.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {pinnedTasks.length > 0 && (
                <div style={{ fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-dim)', letterSpacing: '0.05em' }}>
                  All Tasks ({unpinnedTasks.length})
                </div>
              )}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                {unpinnedTasks.map(task => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggleComplete={onToggleComplete}
                    onToggleStar={onToggleStar}
                    onTogglePin={onTogglePin}
                    onDelete={onDelete}
                    onEdit={onEdit}
                    onToggleSubtask={onToggleSubtask}
                    onStartFocus={onStartFocus}
                  />
                ))}
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
};

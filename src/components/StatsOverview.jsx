import React from 'react';
import { CheckCircle2, Clock, Flame, AlertCircle, TrendingUp } from 'lucide-react';

export const StatsOverview = ({ tasks }) => {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const active = total - completed;
  
  const todayStr = new Date().toISOString().split('T')[0];
  const overdue = tasks.filter(t => !t.completed && t.dueDate && t.dueDate < todayStr).length;
  
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
  
  // Calculate focus score based on completion & task priorities
  const priorityWeights = { urgent: 4, high: 3, medium: 2, low: 1 };
  const completedScore = tasks.filter(t => t.completed).reduce((acc, t) => acc + (priorityWeights[t.priority] || 1), 0);
  const totalPossibleScore = tasks.reduce((acc, t) => acc + (priorityWeights[t.priority] || 1), 0);
  const focusScore = totalPossibleScore > 0 ? Math.round((completedScore / totalPossibleScore) * 100) : 100;

  return (
    <div className="glass-panel" style={{ padding: '1.25rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', alignItems: 'center' }}>
      
      {/* 1. Progress Bar & Rate */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div style={{ position: 'relative', width: '56px', height: '56px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="56" height="56" viewBox="0 0 36 36">
            <path
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="var(--panel-border)"
              strokeWidth="3.5"
            />
            <path
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="3.5"
              strokeDasharray={`${percentage}, 100`}
              strokeLinecap="round"
              style={{ transition: 'stroke-dasharray 0.5s ease' }}
            />
          </svg>
          <span style={{ position: 'absolute', fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-main)' }}>
            {percentage}%
          </span>
        </div>
        <div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Completion Rate</div>
          <div style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-main)' }}>
            {completed} of {total} Done
          </div>
        </div>
      </div>

      {/* 2. Active Tasks */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.5rem 0.75rem', borderRadius: '0.75rem', background: 'var(--card-bg)', border: '1px solid var(--card-border)' }}>
        <div style={{ width: '38px', height: '38px', borderRadius: '0.5rem', background: 'var(--accent-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)' }}>
          <Clock size={20} />
        </div>
        <div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Pending Tasks</div>
          <div style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-main)' }}>{active}</div>
        </div>
      </div>

      {/* 3. Overdue Tasks */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.5rem 0.75rem', borderRadius: '0.75rem', background: 'var(--card-bg)', border: '1px solid var(--card-border)' }}>
        <div style={{ width: '38px', height: '38px', borderRadius: '0.5rem', background: overdue > 0 ? 'var(--color-urgent-bg)' : 'var(--accent-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: overdue > 0 ? 'var(--color-urgent)' : 'var(--color-low)' }}>
          <AlertCircle size={20} />
        </div>
        <div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Overdue</div>
          <div style={{ fontSize: '1.1rem', fontWeight: '700', color: overdue > 0 ? 'var(--color-urgent)' : 'var(--text-main)' }}>{overdue}</div>
        </div>
      </div>

      {/* 4. Streak & Productivity Index */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.5rem 0.75rem', borderRadius: '0.75rem', background: 'var(--card-bg)', border: '1px solid var(--card-border)' }}>
        <div style={{ width: '38px', height: '38px', borderRadius: '0.5rem', background: 'rgba(249, 115, 22, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#f97316' }}>
          <Flame size={20} />
        </div>
        <div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Daily Streak</div>
          <div style={{ fontSize: '1.1rem', fontWeight: '700', color: '#f97316' }}>7 Days 🔥</div>
        </div>
      </div>

    </div>
  );
};

import React from 'react';
import { 
  Layers, 
  Briefcase, 
  User, 
  ShoppingCart, 
  Activity, 
  Lightbulb, 
  Code,
  ListFilter,
  CheckCircle2,
  Clock,
  Star,
  AlertCircle,
  LayoutGrid,
  Grid,
  Kanban,
  Trash2,
  Sparkles
} from 'lucide-react';
import { CATEGORIES } from '../utils/constants';

export const CategorySidebar = ({
  activeCategory,
  onSelectCategory,
  activeFilter,
  onSelectFilter,
  viewMode,
  onChangeViewMode,
  tasks,
  onClearCompleted
}) => {
  const getCategoryIcon = (iconName) => {
    switch (iconName) {
      case 'Layers': return <Layers size={17} />;
      case 'Briefcase': return <Briefcase size={17} />;
      case 'User': return <User size={17} />;
      case 'ShoppingCart': return <ShoppingCart size={17} />;
      case 'Activity': return <Activity size={17} />;
      case 'Lightbulb': return <Lightbulb size={17} />;
      case 'Code': return <Code size={17} />;
      default: return <Layers size={17} />;
    }
  };

  const todayStr = new Date().toISOString().split('T')[0];

  const filterCounts = {
    all: tasks.length,
    active: tasks.filter(t => !t.completed).length,
    completed: tasks.filter(t => t.completed).length,
    starred: tasks.filter(t => t.starred).length,
    overdue: tasks.filter(t => !t.completed && t.dueDate && t.dueDate < todayStr).length,
    today: tasks.filter(t => t.dueDate === todayStr).length
  };

  return (
    <aside className="glass-panel" style={{ padding: '1.2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* View Switcher */}
      <div>
        <div style={{ fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-dim)', letterSpacing: '0.05em', marginBottom: '0.6rem' }}>
          View Layout
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.4rem', background: 'var(--input-bg)', padding: '0.25rem', borderRadius: '0.65rem' }}>
          <button
            onClick={() => onChangeViewMode('list')}
            style={{
              padding: '0.45rem',
              borderRadius: '0.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.3rem',
              fontSize: '0.8rem',
              fontWeight: '600',
              color: viewMode === 'list' ? '#fff' : 'var(--text-muted)',
              background: viewMode === 'list' ? 'var(--accent)' : 'transparent',
              transition: 'all 0.2s ease'
            }}
            title="Standard List View"
          >
            <ListFilter size={15} />
            <span>List</span>
          </button>

          <button
            onClick={() => onChangeViewMode('kanban')}
            style={{
              padding: '0.45rem',
              borderRadius: '0.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.3rem',
              fontSize: '0.8rem',
              fontWeight: '600',
              color: viewMode === 'kanban' ? '#fff' : 'var(--text-muted)',
              background: viewMode === 'kanban' ? 'var(--accent)' : 'transparent',
              transition: 'all 0.2s ease'
            }}
            title="Kanban Board View"
          >
            <Kanban size={15} />
            <span>Board</span>
          </button>

          <button
            onClick={() => onChangeViewMode('matrix')}
            style={{
              padding: '0.45rem',
              borderRadius: '0.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.3rem',
              fontSize: '0.8rem',
              fontWeight: '600',
              color: viewMode === 'matrix' ? '#fff' : 'var(--text-muted)',
              background: viewMode === 'matrix' ? 'var(--accent)' : 'transparent',
              transition: 'all 0.2s ease'
            }}
            title="Eisenhower Priority Matrix"
          >
            <Grid size={15} />
            <span>Matrix</span>
          </button>
        </div>
      </div>

      {/* Smart Quick Filters */}
      <div>
        <div style={{ fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-dim)', letterSpacing: '0.05em', marginBottom: '0.6rem' }}>
          Smart Filters
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          {[
            { id: 'all', label: 'All Tasks', icon: <Layers size={16} />, count: filterCounts.all },
            { id: 'active', label: 'Pending / Active', icon: <Clock size={16} />, count: filterCounts.active },
            { id: 'today', label: 'Due Today', icon: <Sparkles size={16} />, count: filterCounts.today },
            { id: 'starred', label: 'Starred Favorites', icon: <Star size={16} />, count: filterCounts.starred },
            { id: 'overdue', label: 'Overdue Warning', icon: <AlertCircle size={16} />, count: filterCounts.overdue },
            { id: 'completed', label: 'Completed Archive', icon: <CheckCircle2 size={16} />, count: filterCounts.completed }
          ].map(filter => (
            <button
              key={filter.id}
              onClick={() => onSelectFilter(filter.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.5rem 0.75rem',
                borderRadius: '0.55rem',
                fontSize: '0.86rem',
                fontWeight: activeFilter === filter.id ? '600' : '400',
                color: activeFilter === filter.id ? 'var(--accent)' : 'var(--text-main)',
                background: activeFilter === filter.id ? 'var(--accent-light)' : 'transparent',
                transition: 'all 0.15s ease'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                {filter.icon}
                <span>{filter.label}</span>
              </div>
              <span style={{
                fontSize: '0.75rem',
                padding: '0.1rem 0.45rem',
                borderRadius: '99px',
                background: 'var(--input-bg)',
                color: 'var(--text-muted)'
              }}>
                {filter.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div>
        <div style={{ fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-dim)', letterSpacing: '0.05em', marginBottom: '0.6rem' }}>
          Categories
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          {CATEGORIES.map(cat => {
            const count = cat.id === 'all' 
              ? tasks.length 
              : tasks.filter(t => t.category === cat.id).length;

            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.5rem 0.75rem',
                  borderRadius: '0.55rem',
                  fontSize: '0.86rem',
                  fontWeight: activeCategory === cat.id ? '600' : '400',
                  color: activeCategory === cat.id ? cat.color : 'var(--text-main)',
                  background: activeCategory === cat.id ? 'var(--accent-light)' : 'transparent',
                  transition: 'all 0.15s ease'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <span style={{ color: cat.color }}>{getCategoryIcon(cat.icon)}</span>
                  <span>{cat.name}</span>
                </div>
                <span style={{
                  fontSize: '0.75rem',
                  padding: '0.1rem 0.45rem',
                  borderRadius: '99px',
                  background: 'var(--input-bg)',
                  color: 'var(--text-muted)'
                }}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Clear Completed Action */}
      {filterCounts.completed > 0 && (
        <button
          onClick={onClearCompleted}
          className="btn-secondary"
          style={{ width: '100%', justifyContent: 'center', marginTop: 'auto', color: 'var(--color-urgent)', borderColor: 'rgba(239, 68, 68, 0.3)' }}
        >
          <Trash2 size={16} />
          <span>Clear Completed ({filterCounts.completed})</span>
        </button>
      )}

    </aside>
  );
};

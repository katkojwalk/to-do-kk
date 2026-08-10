import React, { useState, useEffect } from 'react';
import { 
  loadTasks, 
  saveTasks, 
  loadTheme, 
  saveTheme, 
  loadSoundSetting, 
  saveSoundSetting, 
  exportData 
} from './utils/storage';
import { PRIORITIES, THEMES } from './utils/constants';
import { sound } from './utils/sound';

import { Header } from './components/Header';
import { StatsOverview } from './components/StatsOverview';
import { TaskInput } from './components/TaskInput';
import { CategorySidebar } from './components/CategorySidebar';
import { TaskList } from './components/TaskList';
import { KanbanBoard } from './components/KanbanBoard';
import { MatrixView } from './components/MatrixView';
import { TaskModal } from './components/TaskModal';
import { PomodoroTimer } from './components/PomodoroTimer';
import { ShortcutsModal } from './components/ShortcutsModal';

export function App() {
  const [tasks, setTasks] = useState(loadTasks);
  const [currentTheme, setCurrentTheme] = useState(loadTheme);
  const [soundEnabled, setSoundEnabled] = useState(loadSoundSetting);

  const [activeCategory, setActiveCategory] = useState('all');
  const [activeFilter, setActiveFilter] = useState('all');
  const [viewMode, setViewMode] = useState('list'); // 'list' | 'kanban' | 'matrix'
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('created');

  // Modals state
  const [editingTask, setEditingTask] = useState(null);
  const [focusTask, setFocusTask] = useState(null);
  const [showPomodoro, setShowPomodoro] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);

  // Apply theme to body
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', currentTheme);
    saveTheme(currentTheme);
  }, [currentTheme]);

  // Persist tasks on change
  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  // Sound setting sync
  useEffect(() => {
    sound.setMuted(!soundEnabled);
    saveSoundSetting(soundEnabled);
  }, [soundEnabled]);

  // Global Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setEditingTask(null);
        setShowPomodoro(false);
        setShowShortcuts(false);
      } else if (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        e.preventDefault();
        const searchInput = document.querySelector('input[placeholder*="Search"]');
        if (searchInput) searchInput.focus();
      } else if (e.shiftKey && e.key === 'F') {
        setShowPomodoro(prev => !prev);
      } else if (e.shiftKey && e.key === 'T') {
        const nextIdx = (THEMES.findIndex(t => t.id === currentTheme) + 1) % THEMES.length;
        setCurrentTheme(THEMES[nextIdx].id);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentTheme]);

  // Task Mutators
  const handleAddTask = (newTaskData) => {
    const newTask = {
      id: `task-${Date.now()}`,
      ...newTaskData,
      completed: false,
      pinned: false,
      starred: false,
      createdAt: new Date().toISOString()
    };
    setTasks([newTask, ...tasks]);
  };

  const handleToggleComplete = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const handleToggleStar = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, starred: !t.starred } : t));
  };

  const handleTogglePin = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, pinned: !t.pinned } : t));
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const handleSaveEditTask = (updatedTask) => {
    setTasks(tasks.map(t => t.id === updatedTask.id ? updatedTask : t));
  };

  const handleToggleSubtask = (taskId, subtaskId) => {
    setTasks(tasks.map(t => {
      if (t.id === taskId) {
        const updatedSubtasks = (t.subtasks || []).map(s => s.id === subtaskId ? { ...s, completed: !s.completed } : s);
        return { ...t, subtasks: updatedSubtasks };
      }
      return t;
    }));
  };

  const handleClearCompleted = () => {
    if (confirm('Clear all completed tasks?')) {
      setTasks(tasks.filter(t => !t.completed));
    }
  };

  const handleImportTasks = (importedTasks) => {
    setTasks(importedTasks);
    alert(`Successfully imported ${importedTasks.length} tasks!`);
  };

  // Filter & Sort Pipeline
  const filteredTasks = tasks.filter(task => {
    // Category Filter
    if (activeCategory !== 'all' && task.category !== activeCategory) {
      return false;
    }
    // Smart Filter
    const todayStr = new Date().toISOString().split('T')[0];
    if (activeFilter === 'active' && task.completed) return false;
    if (activeFilter === 'completed' && !task.completed) return false;
    if (activeFilter === 'starred' && !task.starred) return false;
    if (activeFilter === 'overdue' && (task.completed || !task.dueDate || task.dueDate >= todayStr)) return false;
    if (activeFilter === 'today' && task.dueDate !== todayStr) return false;

    // Search Query Filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const titleMatch = task.title.toLowerCase().includes(q);
      const descMatch = task.description?.toLowerCase().includes(q);
      const catMatch = task.category?.toLowerCase().includes(q);
      return titleMatch || descMatch || catMatch;
    }

    return true;
  });

  // Sort Pipeline
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (sortBy === 'dueDate') {
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return a.dueDate.localeCompare(b.dueDate);
    }
    if (sortBy === 'priority') {
      const wA = PRIORITIES[a.priority]?.weight || 1;
      const wB = PRIORITIES[b.priority]?.weight || 1;
      return wB - wA;
    }
    if (sortBy === 'title') {
      return a.title.localeCompare(b.title);
    }
    // Default 'created'
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  return (
    <div className="app-container">
      
      {/* Header Bar */}
      <Header
        currentTheme={currentTheme}
        onSelectTheme={setCurrentTheme}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled(!soundEnabled)}
        onExport={() => exportData(tasks)}
        onImport={handleImportTasks}
        onOpenPomodoro={() => {
          setFocusTask(null);
          setShowPomodoro(true);
        }}
        onOpenShortcuts={() => setShowShortcuts(true)}
      />

      {/* Top Stats Overview Dashboard */}
      <StatsOverview tasks={tasks} />

      {/* Main App Grid Layout */}
      <main className="main-content">
        
        {/* Left Sidebar */}
        <CategorySidebar
          activeCategory={activeCategory}
          onSelectCategory={(cat) => {
            setActiveCategory(cat);
            setActiveFilter('all');
          }}
          activeFilter={activeFilter}
          onSelectFilter={(flt) => {
            setActiveFilter(flt);
            setActiveCategory('all');
          }}
          viewMode={viewMode}
          onChangeViewMode={setViewMode}
          tasks={tasks}
          onClearCompleted={handleClearCompleted}
        />

        {/* Right Main Work Area */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
          {/* Quick Task Input Form */}
          <TaskInput onAddTask={handleAddTask} />

          {/* Dynamic Layout Views */}
          {viewMode === 'list' && (
            <TaskList
              tasks={sortedTasks}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              sortBy={sortBy}
              onSortChange={setSortBy}
              onToggleComplete={handleToggleComplete}
              onToggleStar={handleToggleStar}
              onTogglePin={handleTogglePin}
              onDelete={handleDeleteTask}
              onEdit={setEditingTask}
              onToggleSubtask={handleToggleSubtask}
              onStartFocus={(task) => {
                setFocusTask(task);
                setShowPomodoro(true);
              }}
            />
          )}

          {viewMode === 'kanban' && (
            <KanbanBoard
              tasks={sortedTasks}
              onToggleComplete={handleToggleComplete}
              onDelete={handleDeleteTask}
              onEdit={setEditingTask}
              onStartFocus={(task) => {
                setFocusTask(task);
                setShowPomodoro(true);
              }}
            />
          )}

          {viewMode === 'matrix' && (
            <MatrixView
              tasks={sortedTasks}
              onToggleComplete={handleToggleComplete}
              onEdit={setEditingTask}
              onDelete={handleDeleteTask}
            />
          )}

        </div>
      </main>

      {/* Modals & Overlays */}
      {editingTask && (
        <TaskModal
          task={editingTask}
          onClose={() => setEditingTask(null)}
          onSave={handleSaveEditTask}
        />
      )}

      {showPomodoro && (
        <PomodoroTimer
          focusTask={focusTask}
          onClose={() => {
            setShowPomodoro(false);
            setFocusTask(null);
          }}
          onCompleteTask={handleToggleComplete}
        />
      )}

      {showShortcuts && (
        <ShortcutsModal onClose={() => setShowShortcuts(false)} />
      )}

    </div>
  );
}

export default App;

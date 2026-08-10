export const CATEGORIES = [
  { id: 'all', name: 'All Tasks', icon: 'Layers', color: '#6366f1' },
  { id: 'work', name: 'Work & Projects', icon: 'Briefcase', color: '#3b82f6' },
  { id: 'personal', name: 'Personal Life', icon: 'User', color: '#ec4899' },
  { id: 'shopping', name: 'Shopping & Home', icon: 'ShoppingCart', color: '#10b981' },
  { id: 'fitness', name: 'Health & Fitness', icon: 'Activity', color: '#f59e0b' },
  { id: 'ideas', name: 'Ideas & Learning', icon: 'Lightbulb', color: '#8b5cf6' },
  { id: 'code', name: 'Dev & Engineering', icon: 'Code', color: '#06b6d4' }
];

export const PRIORITIES = {
  urgent: { label: 'Urgent', color: '#ef4444', badge: '🔴', weight: 4 },
  high: { label: 'High', color: '#f97316', badge: '🟠', weight: 3 },
  medium: { label: 'Medium', color: '#eab308', badge: '🟡', weight: 2 },
  low: { label: 'Low', color: '#10b981', badge: '🟢', weight: 1 }
};

export const INITIAL_TASKS = [
  {
    id: 'task-1',
    title: '🚀 Launch Antigravity Product Roadmap Q3',
    description: 'Review architecture specs, validate team milestones, and align release schedule.',
    category: 'work',
    priority: 'urgent',
    completed: false,
    pinned: true,
    starred: true,
    dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
    dueTime: '17:00',
    estimatedTime: 45,
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
    subtasks: [
      { id: 'sub-1', title: 'Draft key release notes', completed: true },
      { id: 'sub-2', title: 'Conduct security vulnerability audit', completed: false },
      { id: 'sub-3', title: 'Prepare demonstration deck for stakeholders', completed: false }
    ]
  },
  {
    id: 'task-2',
    title: '⚡ Design Glassmorphism UI Component System',
    description: 'Craft vibrant linear gradients, backdrop blurs, and interactive hover states.',
    category: 'code',
    priority: 'high',
    completed: false,
    pinned: true,
    starred: true,
    dueDate: new Date().toISOString().split('T')[0], // Today
    dueTime: '20:00',
    estimatedTime: 60,
    createdAt: new Date(Date.now() - 3600000 * 12).toISOString(),
    subtasks: [
      { id: 'sub-4', title: 'Set up CSS custom properties & color tokens', completed: true },
      { id: 'sub-5', title: 'Build responsive Kanban board views', completed: true },
      { id: 'sub-6', title: 'Add smooth sound feedback on completion', completed: false }
    ]
  },
  {
    id: 'task-3',
    title: '🏋️ Morning 5K Run & Core Workout',
    description: 'Keep the 7-day fitness streak alive! Stay hydrated and track heart rate stats.',
    category: 'fitness',
    priority: 'medium',
    completed: true,
    pinned: false,
    starred: false,
    dueDate: new Date(Date.now() - 3600000 * 5).toISOString().split('T')[0],
    dueTime: '07:30',
    estimatedTime: 30,
    createdAt: new Date(Date.now() - 3600000 * 8).toISOString(),
    subtasks: [
      { id: 'sub-7', title: 'Warmup stretches', completed: true },
      { id: 'sub-8', title: 'Interval running 5km', completed: true }
    ]
  },
  {
    id: 'task-4',
    title: '📚 Read "Atomic Habits" - Chapter 4 & 5',
    description: 'Take notes on habit stacking and environmental cues for personal workflow.',
    category: 'ideas',
    priority: 'low',
    completed: false,
    pinned: false,
    starred: false,
    dueDate: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
    dueTime: '21:00',
    estimatedTime: 25,
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    subtasks: []
  },
  {
    id: 'task-5',
    title: '🛒 Order Ergonomic Desk Setup Accessories',
    description: 'Pick up cable management sleeves, dual monitor arms, and memory foam wrist rest.',
    category: 'shopping',
    priority: 'medium',
    completed: false,
    pinned: false,
    starred: true,
    dueDate: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
    dueTime: '14:00',
    estimatedTime: 15,
    createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
    subtasks: [
      { id: 'sub-9', title: 'Compare monitor arm weight capacities', completed: true }
    ]
  }
];

export const THEMES = [
  { id: 'dark-glass', name: 'Dark Cyber Glass', icon: 'Moon', primary: '#6366f1' },
  { id: 'light-clean', name: 'Clean Light', icon: 'Sun', primary: '#4f46e5' },
  { id: 'neon-synth', name: 'Neon Synthwave', icon: 'Zap', primary: '#ec4899' },
  { id: 'midnight-oled', name: 'Midnight OLED', icon: 'Shield', primary: '#06b6d4' }
];

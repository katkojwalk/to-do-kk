import { INITIAL_TASKS } from './constants';

const TASKS_KEY = 'taskpulse_tasks_v1';
const THEME_KEY = 'taskpulse_theme_v1';
const SOUND_KEY = 'taskpulse_sound_v1';

export const loadTasks = () => {
  try {
    const data = localStorage.getItem(TASKS_KEY);
    if (data) {
      return JSON.parse(data);
    }
  } catch (err) {
    console.error('Failed to load tasks from localStorage', err);
  }
  return INITIAL_TASKS;
};

export const saveTasks = (tasks) => {
  try {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  } catch (err) {
    console.error('Failed to save tasks to localStorage', err);
  }
};

export const loadTheme = () => {
  try {
    return localStorage.getItem(THEME_KEY) || 'dark-glass';
  } catch {
    return 'dark-glass';
  }
};

export const saveTheme = (theme) => {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (e) {}
};

export const loadSoundSetting = () => {
  try {
    const val = localStorage.getItem(SOUND_KEY);
    return val === null ? true : JSON.parse(val);
  } catch {
    return true;
  }
};

export const saveSoundSetting = (enabled) => {
  try {
    localStorage.setItem(SOUND_KEY, JSON.stringify(enabled));
  } catch (e) {}
};

export const exportData = (tasks) => {
  const jsonStr = JSON.stringify(tasks, null, 2);
  const blob = new Blob([jsonStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `TaskPulse_Backup_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
};

// localStorage persistence for Placement Readiness Platform

export interface HistoryEntry {
  id: string;
  createdAt: string;
  company: string;
  role: string;
  jdText: string;
  extractedSkills: {
    categories: Record<string, string[]>;
    allSkills: string[];
    categoriesDetected: string[];
  };
  plan: Record<string, string[]>;
  checklist: Record<string, string[]>;
  questions: string[];
  readinessScore: number;
}

const STORAGE_KEY = 'placement_readiness_history';

// Get all history entries
export function getHistory(): HistoryEntry[] {
  if (typeof window === 'undefined') return [];
  
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    return JSON.parse(data) as HistoryEntry[];
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return [];
  }
}

// Save a new history entry
export function saveToHistory(entry: Omit<HistoryEntry, 'id' | 'createdAt'>): HistoryEntry {
  if (typeof window === 'undefined') {
    throw new Error('Cannot save to localStorage on server');
  }

  try {
    const history = getHistory();
    const newEntry: HistoryEntry = {
      ...entry,
      id: generateId(),
      createdAt: new Date().toISOString()
    };
    
    // Add to beginning (newest first)
    const updatedHistory = [newEntry, ...history];
    
    // Keep only last 50 entries to prevent storage issues
    const trimmedHistory = updatedHistory.slice(0, 50);
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmedHistory));
    return newEntry;
  } catch (error) {
    console.error('Error saving to localStorage:', error);
    throw error;
  }
}

// Get a single history entry by ID
export function getHistoryEntry(id: string): HistoryEntry | null {
  if (typeof window === 'undefined') return null;
  
  const history = getHistory();
  return history.find(entry => entry.id === id) || null;
}

// Delete a history entry
export function deleteHistoryEntry(id: string): boolean {
  if (typeof window === 'undefined') return false;
  
  try {
    const history = getHistory();
    const updatedHistory = history.filter(entry => entry.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedHistory));
    return true;
  } catch (error) {
    console.error('Error deleting from localStorage:', error);
    return false;
  }
}

// Clear all history
export function clearHistory(): boolean {
  if (typeof window === 'undefined') return false;
  
  try {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    console.error('Error clearing localStorage:', error);
    return false;
  }
}

// Generate unique ID
function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// Format date for display
export function formatDate(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

// Get score color based on value
export function getScoreColor(score: number): string {
  if (score >= 80) return 'text-green-500';
  if (score >= 60) return 'text-yellow-500';
  if (score >= 40) return 'text-orange-500';
  return 'text-red-500';
}

// Get score background color based on value
export function getScoreBgColor(score: number): string {
  if (score >= 80) return 'bg-green-500';
  if (score >= 60) return 'bg-yellow-500';
  if (score >= 40) return 'bg-orange-500';
  return 'bg-red-500';
}

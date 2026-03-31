// Local storage utilities for persisting data
import { MissingChild } from '../types';

const STORAGE_KEY = 'missing_child_alerts';

export const storage = {
  // Get all alerts from localStorage
  getAlerts: (): MissingChild[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return [];
    }
  },

  // Save alerts to localStorage
  saveAlerts: (alerts: MissingChild[]): void => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(alerts));
    } catch (error) {
      console.error('Error writing to localStorage:', error);
    }
  },

  // Add a new alert
  addAlert: (alert: MissingChild): void => {
    const alerts = storage.getAlerts();
    storage.saveAlerts([alert, ...alerts]);
  },

  // Update an existing alert
  updateAlert: (id: string, updates: Partial<MissingChild>): void => {
    const alerts = storage.getAlerts();
    const updatedAlerts = alerts.map(alert =>
      alert.id === id ? { ...alert, ...updates } : alert
    );
    storage.saveAlerts(updatedAlerts);
  },

  // Delete an alert
  deleteAlert: (id: string): void => {
    const alerts = storage.getAlerts();
    const filteredAlerts = alerts.filter(alert => alert.id !== id);
    storage.saveAlerts(filteredAlerts);
  },

  // Clear all alerts (use with caution)
  clearAll: (): void => {
    localStorage.removeItem(STORAGE_KEY);
  }
};

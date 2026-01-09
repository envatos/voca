/**
 * Store.js
 * Handles all interactions with LocalStorage.
 * Data format:
 * "vocab_app_data": {
 *   "2026-01-10": [ {word, meanings, ...}, ... ],
 *   ...
 * }
 */

const DB_KEY = 'vocab_app_data';

const Store = {
  // Get all data
  getAllData: () => {
    const data = localStorage.getItem(DB_KEY);
    return data ? JSON.parse(data) : {};
  },

  // Get words for a specific date (YYYY-MM-DD)
  getWordsByDate: (dateStr) => {
    const data = Store.getAllData();
    return data[dateStr] || null;
  },

  // Save words for a specific date
  saveWords: (dateStr, wordsArray) => {
    if (!Array.isArray(wordsArray) || wordsArray.length !== 5) {
      throw new Error("Exactly 5 words are required.");
    }
    const data = Store.getAllData();
    data[dateStr] = wordsArray;
    localStorage.setItem(DB_KEY, JSON.stringify(data));
  },

  // Search/Helpers could go here
  getAvailableDates: () => {
    const data = Store.getAllData();
    return Object.keys(data).sort((a, b) => new Date(b) - new Date(a)); // Descending
  }
};

// Expose to window for simplicity in this vanilla setup
window.Store = Store;

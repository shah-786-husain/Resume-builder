const STORAGE_KEY = "resume_data";

// Save resume data to localStorage
export function saveResume(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("Error saving resume to localStorage:", error);
  }
}

// Load resume data from localStorage
export function loadResume() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch (error) {
    console.error("Error loading resume from localStorage:", error);
    return null;
  }
}

// Clear stored resume data
export function clearResume() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Error clearing resume data:", error);
  }
}

// Example usage:
// import { saveResume, loadResume } from '../lib/storage'
// saveResume(resume)
// const data = loadResume()

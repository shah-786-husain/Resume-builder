/**
 * Mock API module simulating backend endpoints for resume data.
 * Used for testing API integration before connecting a real backend.
 */

const mockDatabase = {
  resumes: [],
};

// Simulate network delay
const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getResumes() {
  await delay();
  return mockDatabase.resumes;
}

export async function getResumeById(id) {
  await delay();
  return mockDatabase.resumes.find((r) => r.id === id) || null;
}

export async function createResume(data) {
  await delay();
  const newResume = { id: Date.now().toString(), ...data };
  mockDatabase.resumes.push(newResume);
  return newResume;
}

export async function updateResume(id, data) {
  await delay();
  const index = mockDatabase.resumes.findIndex((r) => r.id === id);
  if (index !== -1) {
    mockDatabase.resumes[index] = { ...mockDatabase.resumes[index], ...data };
    return mockDatabase.resumes[index];
  }
  return null;
}

export async function deleteResume(id) {
  await delay();
  const index = mockDatabase.resumes.findIndex((r) => r.id === id);
  if (index !== -1) {
    const removed = mockDatabase.resumes.splice(index, 1);
    return removed[0];
  }
  return null;
}

// Example usage:
// import { createResume, getResumes } from '../api/mockAPI'
// await createResume(resumeData)
// const all = await getResumes()

import { create } from "zustand";

export const useResumeStore = create((set) => ({
  resume: {
    name: "Your Name",
    title: "Full Stack  Developer",
    summary: "",
    contact: { email: "", phone: "" },
    skills: [],
    experiences: [],
    projects: [],
    template: "A",
  },
  setResume: (data) =>
    set((state) => ({ resume: { ...state.resume, ...data } })),
}));

import { useForm } from "react-hook-form";
import { useResumeStore } from "../../store/useResumeStore";
import { createResume, updateResume } from "../../api/mockAPI";
import { useEffect, useState } from "react";
import FieldGroup from "./FieldGroup";

export default function ResumeForm() {
  const { register, handleSubmit, reset } = useForm();
  const { resume, setResume } = useResumeStore();
  const [resumeId, setResumeId] = useState(null);
  const [loading, setLoading] = useState(false);

  const [skills, setSkills] = useState(resume.skills || []);
  const [experiences, setExperiences] = useState(resume.experiences || []);
  const [projects, setProjects] = useState(resume.projects || []);

  useEffect(() => {
    reset(resume);
  }, [resume, reset]);

  const handleAddSkill = () => setSkills([...skills, ""]);
  const handleRemoveSkill = (index) =>
    setSkills(skills.filter((_, i) => i !== index));
  const handleSkillChange = (index, value) => {
    const updated = [...skills];
    updated[index] = value;
    setSkills(updated);
  };

  const handleAddExperience = () =>
    setExperiences([
      ...experiences,
      { role: "", company: "", duration: "", description: "" },
    ]);
  const handleRemoveExperience = (index) =>
    setExperiences(experiences.filter((_, i) => i !== index));
  const handleExperienceChange = (index, field, value) => {
    const updated = [...experiences];
    updated[index][field] = value;
    setExperiences(updated);
  };

  const handleAddProject = () =>
    setProjects([
      ...projects,
      { title: "", description: "", tech: "", link: "" },
    ]);
  const handleRemoveProject = (index) =>
    setProjects(projects.filter((_, i) => i !== index));
  const handleProjectChange = (index, field, value) => {
    const updated = [...projects];
    updated[index][field] = value;
    setProjects(updated);
  };

  const onSubmit = async (data) => {
    setLoading(true);
    const updatedResume = { ...data, skills, experiences, projects };
    setResume(updatedResume);

    try {
      if (resumeId) {
        const updated = await updateResume(resumeId, updatedResume);
        console.log("Updated resume:", updated);
      } else {
        const created = await createResume(updatedResume);
        setResumeId(created.id);
        console.log("Created resume:", created);
      }
      alert("✅ Resume saved successfully!");
    } catch (error) {
      console.error("Error saving resume:", error);
      alert("❌ Failed to save resume");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="p-5 space-y-6 bg-white dark:bg-gray-800 rounded-xl shadow-md transition-colors duration-300"
    >
      {/* Personal Info */}
      <section>
        <h2 className="text-2xl font-semibold mb-3 text-gray-700 dark:text-gray-200">
          Personal Information
        </h2>
        <FieldGroup
          label="Full Name"
          name="name"
          register={register}
          defaultValue={resume.name}
          placeholder="Enter your full name"
        />
        <FieldGroup
          label="Job Title"
          name="title"
          register={register}
          defaultValue={resume.title}
          placeholder="Enter your professional title"
        />
        <FieldGroup
          label="Professional Summary"
          name="summary"
          type="textarea"
          register={register}
          defaultValue={resume.summary}
          placeholder="Write a short professional summary"
        />
      </section>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className={`px-4 py-2 rounded text-white w-full md:w-auto transition transform hover:scale-105 ${
          loading
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700"
        }`}
      >
        {loading ? "Saving..." : resumeId ? "Update Resume" : "Save Resume"}
      </button>
    </form>
  );
}

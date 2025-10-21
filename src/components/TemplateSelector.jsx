import { useResumeStore } from "../store/useResumeStore";
export default function TemplateSelector() {
  const { resume, setResume } = useResumeStore();

  return (
    <div className="flex gap-3">
      <button
        onClick={() => setResume({ template: "A" })}
        className={`px-4 py-2 rounded ${
          resume.template === "A" ? "bg-blue-500 text-white" : "bg-gray-200"
        }`}
      >
        Template A
      </button>
      <button
        onClick={() => setResume({ template: "B" })}
        className={`px-4 py-2 rounded ${
          resume.template === "B" ? "bg-blue-500 text-white" : "bg-gray-200"
        }`}
      >
        Template B
      </button>
    </div>
  );
}

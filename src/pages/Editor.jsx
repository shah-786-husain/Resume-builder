import ResumeForm from "../components/Editor/ResumeForm";
import ResumePreview from "../components/Preview/ResumePreview";
import ExportButtons from "../components/ExportButtons";
import TemplateSelector from "../components/TemplateSelector";
import { Link } from "react-router-dom";

export default function Editor() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 p-6">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-blue-700">Resume Builder</h1>
        <Link to="/" className="text-blue-600 hover:underline text-lg">
          ← Back to Home
        </Link>
      </header>
      <div className="flex flex-col md:flex-row gap-8">
        <div className="md:w-1/2 space-y-6">
          <ResumeForm />
          <TemplateSelector />
          <ExportButtons />
        </div>
        <div className="md:w-1/2 bg-white rounded-xl shadow-xl p-6 overflow-y-auto">
          <ResumePreview />
        </div>
      </div>
    </div>
  );
}

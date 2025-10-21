import React, { forwardRef } from "react";
import { useResumeStore } from "../../store/useResumeStore";
import TemplateA from "./TemplateA";
import TemplateB from "./TemplateB";

const ResumePreview = forwardRef((props, ref) => {
  const { resume } = useResumeStore();
  return (
    <div ref={ref} className="p-6 bg-white dark:bg-gray-900">
      {resume.template === "A" ? (
        <TemplateA data={resume} />
      ) : (
        <TemplateB data={resume} />
      )}
    </div>
  );
});

export default ResumePreview;

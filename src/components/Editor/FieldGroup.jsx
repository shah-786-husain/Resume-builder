// src/components/Editor/FieldGroup.jsx
import React from "react";

/**
 * A reusable form field group with label and input/textarea.
 * Props:
 * - label: string (label text)
 * - type: 'text' | 'textarea' | 'email' | 'number'
 * - register: react-hook-form register function
 * - name: string (field name)
 * - placeholder: string
 * - defaultValue: string
 */

export default function FieldGroup({
  label,
  type = "text",
  register,
  name,
  placeholder,
  defaultValue,
}) {
  return (
    <div className="flex flex-col mb-3">
      {label && (
        <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          {label}
        </label>
      )}

      {type === "textarea" ? (
        <textarea
          {...register(name)}
          placeholder={placeholder}
          defaultValue={defaultValue}
          rows={4}
          className="border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400 
                     bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 
                     transition-colors duration-300"
        />
      ) : (
        <input
          type={type}
          {...register(name)}
          placeholder={placeholder}
          defaultValue={defaultValue}
          className="border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400 
                     bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 
                     transition-colors duration-300"
        />
      )}
    </div>
  );
}


import React, { ReactElement } from 'react';

interface TextAreaProps {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  error?: string;
  icon: ReactElement;
}

const TextArea: React.FC<TextAreaProps> = ({ id, label, placeholder, value, onChange, error, icon }) => {
  const errorClasses = error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-indigo-500';

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <div className="relative">
        {icon}
        <textarea
          id={id}
          name={id}
          rows={4}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`block w-full pl-10 pr-3 py-3 text-gray-900 placeholder-gray-400 border ${errorClasses} rounded-lg focus:outline-none focus:ring-2 focus:border-transparent transition-colors`}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
        />
      </div>
      {error && (
        <p className="mt-2 text-sm text-red-600" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
};

export default TextArea;

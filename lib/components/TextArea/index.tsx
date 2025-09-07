import React from "react";
import "./textarea.css";

interface TextareaProps {
  label: string;
  inputformValue: string;
  onValueInput: (value: string) => void;
  placeholder?: string;
}

const Textarea: React.FC<TextareaProps> = ({
  label,
  inputformValue,
  onValueInput,
  placeholder,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const inputValue = e.target.value;
    onValueInput(inputValue);
  };

  return (
    <div className="textarea-container">
      <label className="textarea-label">{label}</label>
      <textarea
        className="text-area-input"
        value={inputformValue}
        onChange={handleChange}
        placeholder={placeholder}
      />
    </div>
  );
};

export default Textarea;

import React from "react";
import "./inputfieldcheckbox.css";

interface InputFieldCheckboxProps {
  label: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  checked: boolean;
}

const InputFieldCheckbox: React.FC<InputFieldCheckboxProps> = ({
  label,
  onChange,
  checked,
}) => {
  return (
    <div className="filter">
      <input
        className="filter-checkbox"
        type="checkbox"
        name={label}
        onChange={onChange}
        checked={checked}
      />
      <label className="filter-name">{label}</label>
    </div>
  );
};

export default InputFieldCheckbox;

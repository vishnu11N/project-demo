import React, { useState, type ChangeEvent } from "react";
import "./singleselectdropdown.css";

interface SingleSelectDropdownProps {
  options: string[];
  optionlabel: string;
  formselectedOption?: string;
  label: string;
  onSelect: (selectedOption: string) => void;
}

const SingleSelectDropdown: React.FC<SingleSelectDropdownProps> = ({
  options,
  optionlabel,
  formselectedOption = "",
  label,
  onSelect,
}) => {
  const [error, setError] = useState<string>("");

  const handleSelect = (event: ChangeEvent<HTMLSelectElement>) => {
    const selectedValue = event.target.value;
    if (selectedValue === "") {
      setError("Please select Valid Input");
    } else {
      setError("");
      onSelect(selectedValue);
    }
  };

  return (
    <div className="drop-down-input">
      <label className="input-label-dropdown">{label}</label>
      <div>
        <select
          value={formselectedOption}
          onChange={handleSelect}
          className="select-options"
        >
          <option value="" disabled>
            {optionlabel}
          </option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {error && <p className="message-error">{error}</p>}
      </div>
    </div>
  );
};

export default SingleSelectDropdown;

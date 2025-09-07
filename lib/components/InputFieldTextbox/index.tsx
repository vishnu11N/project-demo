import React, { useEffect, useState, type ChangeEvent } from "react";
import "./inputfieldtextbox.css";

interface InputFieldProps {
  label: string;
  inputType: "text" | "number" | "letter" | "letterandnumber" | "email";
  onValueInput: (value: string) => void;
  placeholder?: string;
  inputformValue: string;
  isUpdateDisabled?: boolean;
}

const InputField: React.FC<InputFieldProps> = ({
  label,
  inputType,
  inputformValue = "",
  onValueInput,
  placeholder,
  isUpdateDisabled,
}) => {
  const [error, setError] = useState<string>("");
  useEffect(() => {
    if (isUpdateDisabled) {
      setError("* Can not Update Price due to active bookings");
    }
  }, [isUpdateDisabled]);

  const validateNumberAndAlphabetInput = (inputValue: string) => {
    return /^[a-zA-Z0-9]*$/.test(inputValue);
  };

  const validateLetterInput = (inputValue: string) => {
    return /^[a-zA-Z\s]*$/.test(inputValue);
  };

  const validateEmailInput = (inputValue: string) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(inputValue);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    let isValid = true;

    if (inputType === "letter") {
      isValid = validateLetterInput(inputValue);
      if (!isValid) {
        setError("Invalid input: only letters are allowed.");
      } else {
        setError("");
      }
    } else if (inputType === "letterandnumber") {
      isValid = validateNumberAndAlphabetInput(inputValue);
      if (!isValid)
        setError("Invalid input: only letters and digits are allowed.");
      else {
        setError("");
      }
    } else if (inputType === "email") {
      isValid = validateEmailInput(inputValue);
      if (!isValid) setError("Invalid input: please enter a valid email.");
      else {
        setError("");
      }
    }

    if (isValid || inputType === "email") {
      onValueInput(inputValue);
    }
  };

  return (
    <div className="text-input-box">
      <label className="input-label">{label}</label>
      <div className="input-value-error">
        <input
          type={inputType === "number" ? inputType : "text"}
          value={inputformValue}
          onChange={handleChange}
          className="Input-field-text"
          placeholder={placeholder}
          disabled={isUpdateDisabled}
        />
        {error && <p className="error-message">{error}</p>}
      </div>
    </div>
  );
};

export default InputField;

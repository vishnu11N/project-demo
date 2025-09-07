import React, { useEffect, useState } from "react";
import "./datepickerinput.css";

interface DatePickerInputProps {
  label?: string;
  date?: string;
  setDateInput?: React.Dispatch<React.SetStateAction<string | null>>;
  allowPastDates?: boolean;
}

const DatePickerInput: React.FC<DatePickerInputProps> = ({
  label,
  date = "",
  setDateInput,
  allowPastDates = true,
}) => {
  const [error, setError] = useState("");

  const today = new Date().toISOString().split("T")[0];

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (setDateInput) {
      setDateInput(e.target.value);
    }
  };

  useEffect(() => {
    if (date === "") {
      setError("");
    } else {
      setError("");
    }
  }, [date]);

  return (
    <div className="date-input-container">
      <label className="date-label">{label}</label>
      <div className="input-error">
        <input
          type="date"
          value={date || ""}
          onChange={handleDateChange}
          className="date-input"
          min={allowPastDates ? undefined : today}
        />
        {error && <p className="error-message">{error}</p>}
      </div>
    </div>
  );
};

export default DatePickerInput;

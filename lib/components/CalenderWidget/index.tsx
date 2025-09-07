import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "./calendarwidget.css";

interface CalendarWidgetProps {
  selectedDate: Date;
  onSelectedDate: (date: Date) => void;
}

const CalendarWidget: React.FC<CalendarWidgetProps> = ({
  selectedDate,
  onSelectedDate,
}) => {
  const [open, setOpen] = useState(false);
  const handlePrevDate = () => {
    setOpen(false);
    return handleSelectingDate(
      new Date(selectedDate.setDate(selectedDate.getDate() - 1))
    );
  };
  const handleNextDate = () => {
    setOpen(false);
    return handleSelectingDate(
      new Date(selectedDate.setDate(selectedDate.getDate() + 1))
    );
  };
  const isToday = () => {
    setOpen(false);
    return handleSelectingDate(new Date());
  };
  const formatDate = (date: Date) => {
    const day = String(date.getDate()).padStart(2, "0");
    const month = date.toLocaleString("default", { month: "short" });
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  };
  const handleSelectingDate = (date: Date | null) => {
    if (date !== null) {
      setOpen(false);
      onSelectedDate(date);
    }
  };
  return (
    <div className="date-picker-input">
      <DatePicker
        selected={selectedDate}
        onChange={handleSelectingDate}
        open={open}
        onClickOutside={() => setOpen(!open)}
        customInput={
          <div className="cal-container">
            <button onClick={handlePrevDate} className="cal-button">
              {"<"}
            </button>
            <div className="cal-input" onClick={(e) => e.preventDefault()}>
              <div onClick={() => setOpen(true)}>
                {formatDate(selectedDate)}
              </div>
              <button className="cal-today" onClick={isToday}>
                Today
              </button>
            </div>
            <button onClick={handleNextDate} className="cal-button">
              {">"}
            </button>
          </div>
        }
      />
    </div>
  );
};
export default CalendarWidget;

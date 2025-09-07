import { useState, type SetStateAction } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { default as Button } from "../lib/components/Button/index";
import { default as Accordion } from "../lib/components/Accordion/index";
import { default as CalendarWidget } from "../lib/components/CalenderWidget/index";

function App() {
  const [count, setCount] = useState(0);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const handleSelectedDate = (date: SetStateAction<Date>) => {
    setSelectedDate(date);
  };

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <Button label="count" type="primary" />
        <Accordion minheight="100px" />
        <CalendarWidget
          selectedDate={selectedDate}
          onSelectedDate={handleSelectedDate}
        />

        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App;

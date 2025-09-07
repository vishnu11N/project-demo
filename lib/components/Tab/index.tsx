import React, { useState, useEffect } from "react";
import "./tab.css";

interface TabProps {
  children: React.ReactNode;
  initialActiveTab?: number;
}

const Tab: React.FC<TabProps> = ({ children, initialActiveTab = 0 }) => {
  const [activeTab, setActiveTab] = useState(initialActiveTab);

  useEffect(() => {
    setActiveTab(initialActiveTab);
  }, [initialActiveTab]);

  const handleTabClick = (index: number) => {
    setActiveTab(index);
  };

  return (
    <div className="tabs-container">
      <div className="tabs-header">
        {React.Children.map(children, (child, index) => {
          if (React.isValidElement<{ label?: string }>(child)) {
            return (
              <button
                key={index}
                className={`tab-button ${activeTab === index ? "active" : ""}`}
                onClick={() => handleTabClick(index)}
              >
                {"label" in child.props
                  ? child.props.label
                  : `Tab ${index + 1}`}
              </button>
            );
          }
          return null;
        })}
      </div>
      <div className="tabs-content">
        {React.Children.map(children, (child, index) =>
          index === activeTab ? <div className="tab-body">{child}</div> : null
        )}
      </div>
    </div>
  );
};

export default Tab;

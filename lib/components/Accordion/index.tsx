import React, { useState } from "react";
import { type ReactNode } from "react";
import "./accordion.css";

interface AccordionProps {
  header?: ReactNode;
  defaultStatus?: string;
  children?: ReactNode;
  minheight?: string;
}

const Accordion: React.FC<AccordionProps> = ({
  header,
  defaultStatus = "open",
  children,
  minheight,
}) => {
  const [isExpanded, setIsExpanded] = useState(
    defaultStatus === "open" ? true : false
  );

  const toggleAccordion = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="accordion">
      <div className="accordionheader">
        <div className="accordionheadertitle">{header}</div>
        <button className="accordiontogglebutton" onClick={toggleAccordion}>
          {isExpanded ? "-" : "+"}
        </button>
      </div>
      {isExpanded && (
        <div className="accordionbody" style={{ minHeight: minheight }}>
          <div className="accordionbodycontent">{children}</div>
        </div>
      )}
    </div>
  );
};

export default Accordion;

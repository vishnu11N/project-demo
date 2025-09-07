import React from "react";
import "./tracking.css";
import BeenhereIcon from "@mui/icons-material/Beenhere";
import ConstructionIcon from "@mui/icons-material/Construction";
import AirplaneTicketIcon from "@mui/icons-material/AirplaneTicket";
import DoneOutlineIcon from "@mui/icons-material/DoneOutline";
import DoneAllIcon from "@mui/icons-material/DoneAll";
import CancelIcon from "@mui/icons-material/Cancel";

interface TrackingProps {
  status: string;
}

const Tracking: React.FC<TrackingProps> = ({ status }) => {
  const steps = [
    { id: 1, label: "booked", icon: <BeenhereIcon /> },
    { id: 2, label: "UnderPreparation", icon: <ConstructionIcon /> },
    { id: 3, label: "readyForDelivery", icon: <AirplaneTicketIcon /> },
    { id: 4, label: "Delivered", icon: <DoneOutlineIcon /> },
    { id: 5, label: "completed", icon: <DoneAllIcon /> },
    { id: 6, label: "cancelled", icon: <CancelIcon /> },
  ];

  const normalizedStatus = status;
  const currentStep = steps.findIndex(
    (step) => step.label === normalizedStatus
  );

  const MainSteps =
    normalizedStatus === "cancelled"
      ? steps.filter(
          (step) => step.label === "booked" || step.label === "cancelled"
        )
      : steps.filter((step) => step.label !== "cancelled");

  return (
    <div className="workflow-container">
      <div className="workflow-steps-container">
        <div className="workflow-steps">
          {MainSteps.map((step, index) => (
            <React.Fragment key={step.id}>
              <div
                className={`workflow-step-container ${
                  index < currentStep ? "completed" : ""
                } ${index === currentStep ? "active" : ""} ${
                  step.label === "cancelled" ? "cancelled" : ""
                }`}
              >
                <button
                  className={`workflow-step ${
                    index <= currentStep ? "completed" : ""
                  }`}
                  disabled={index > currentStep}
                >
                  <div className="icon-container">{step.icon}</div>
                </button>
                <div className="workflow-label">{step.label}</div>
              </div>
              {index < MainSteps.length - 1 && (
                <div className="workflow-line" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Tracking;

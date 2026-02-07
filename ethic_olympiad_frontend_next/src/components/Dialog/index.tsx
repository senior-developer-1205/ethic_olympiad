import React from "react";

type DialogProps = {
  title: string;
  onBackToEvent: () => void;
};

const Dialog: React.FC<DialogProps> = ({ title, onBackToEvent }) => {
  return (
    <div className="dialog">
      <div className="py-6 px-8 grid gap-2 rounded bg-grayModal text-white">
        <div className="text-[3rem] text-light font-light">{title}</div>
        <button
          className="green w-full text-light text-[2rem] font-light"
          onClick={onBackToEvent}
        >
          Back To Event
        </button>
      </div>
    </div>
  );
};

export default Dialog;

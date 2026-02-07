import React from "react";

type ToolTipProps = {
  guidelineItems: GuidelineItem[];
};

export type GuidelineItem = {
  score: string;
  description: string;
};

const ToolTip: React.FC<ToolTipProps> = ({ guidelineItems }) => {
  return (
    <div className="bg-grey-solid text-light hovermenu font-light">
      <div className="text-[1.5rem]"> Guidelines:</div>
      <div className="grid gap-4">
        {guidelineItems.map((item, index) => (
          <React.Fragment key={index}>
            <div className="grid grid-cols-[3rem_1fr] items-center">
              <div>{item.score}</div>
              <div>{item.description}</div>
            </div>
            {index < guidelineItems.length - 1 && (
              <div className="h-[1px] bg-light bg-opacity-25"></div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default ToolTip;

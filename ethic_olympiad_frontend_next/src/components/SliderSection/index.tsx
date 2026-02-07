import React, { useState } from "react";
import ToolTip, { GuidelineItem } from "../Tooltip";

type SliderProps = {
  max: number;
  value: number;
  onChange: (newValue: number) => void;
  step?: number;
};

const Slider: React.FC<SliderProps> = ({
  max,
  value,
  onChange,
  step = 0.5,
}) => {
  const handleSliderChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange(parseFloat(event.target.value));
  };

  return (
    <div className="w-full flex">
      <input
        type="range"
        max={max}
        value={value}
        step={step}
        onChange={handleSliderChange}
        style={{ backgroundSize: `${(value / max) * 100}% 100%` }}
        className="cursor-pointer"
      />
    </div>
  );
};

type SliderSectionProps = {
  maxScore: number;
  title: string;
  content: string;
  guidelines: GuidelineItem[];
  score: number;
  setScore: (score: number) => void;
  step?: number;
};

const SliderSection: React.FC<SliderSectionProps> = ({
  maxScore,
  title,
  content,
  guidelines,
  score,
  setScore,
  step,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="grid gap-2 ">
      <div className="grid grid-cols-2 items-center relative">
        <div
          className="text-xl cursor-pointer"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {title}
        </div>
        {isHovered && <ToolTip guidelineItems={guidelines} />}
        <div className="grid grid-cols-[1fr_5rem] items-center w-full">
          <Slider
            max={maxScore}
            value={score}
            onChange={setScore}
            step={step}
          />
          <div className="text-xl text-end">{`${score} / ${maxScore}`}</div>
        </div>
      </div>
      <div className="opacity-50">{content}</div>
    </div>
  );
};

export default SliderSection;

import { useState } from "react";
import ToolTip, { GuidelineItem } from "../Tooltip";

export const RatingCircle: React.FC<{
  isActive: boolean;
  onChange: any;
}> = ({ isActive, onChange }) => (
  <div
    className={`cursor-pointer w-4 h-4 rounded-full transition-colors ${
      isActive ? "bg-pink" : "bg-gray-500"
    }`}
    onClick={onChange}
  ></div>
);

export const RatingSection: React.FC<{
  title: string;
  maxScore: number;
  content: string;
  guidelines: GuidelineItem[];
  key?: string;
  score: number;
  setScore: (score: number) => void;
}> = ({ title, maxScore, content, guidelines, key, score, setScore }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="grid gap-2 rounded-md " key={key}>
      <div className="grid gap-2">
        <div className="flex items-center justify-between">
          <div className="relative">
            <div
              className="text-xl cursor-pointer"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              {title}
            </div>
            {isHovered && <ToolTip guidelineItems={guidelines} />}
          </div>
          <div className="flex items-center gap-8">
            <div className="flex gap-4 items-center">
              {[...Array(maxScore)].map((_, index) => (
                <RatingCircle
                  key={index}
                  isActive={index < score}
                  onChange={() => setScore(index + 1)}
                />
              ))}
            </div>
            <div className="text-xl">{`${score} / ${maxScore}`}</div>
          </div>
        </div>
      </div>
      <div className="opacity-50">{content}</div>
    </div>
  );
};

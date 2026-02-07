import { CaseType } from "@/types";
import { useState } from "react";

type CaseProps = {
  caseItem: CaseType;
  onDeleteCase: (id: string) => void;
  onUpdateCase: (item: CaseType) => void;
  isVideoCase?: boolean;
};

export const Case = (props: CaseProps) => {
  const { caseItem, onDeleteCase, onUpdateCase, isVideoCase = false } = props;
  const [isEdited, setIsEdited] = useState<boolean>(true);
  const [caseValue, setCaseValue] = useState<CaseType>(caseItem);

  return (
    <div className="flex flex-col gap-4 grey p-4 rounded-[0.25rem]">
      {isEdited ? (
        <div className="flex justify-between">
          <div className="text-[20px] pl-2">{caseItem.name}</div>
          <div className="min-w-[205px]">
            <button
              className="blue text-[16px] mr-4"
              onClick={() => {
                setCaseValue(caseItem);
                setIsEdited(!isEdited);
              }}
            >
              Edit Case
            </button>
            <button
              className="red text-[16px]"
              onClick={() => onDeleteCase(caseItem.id || "")}
            >
              Delete Case
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          <div className="flex justify-between">
            <input
              className=" bg-transparent outline-none border-b-2 border-transparent focus:border-black text-[20px] flex-1"
              value={caseValue.name}
              onChange={(e) =>
                setCaseValue({ ...caseValue, name: e.target.value })
              }
              autoFocus
            />
            <div className="ml-4">
              <button
                className="green text-[16px] mr-4 max-w-[70px]"
                onClick={() => {
                  onUpdateCase(caseValue);
                  setIsEdited(!isEdited);
                  setCaseValue(caseItem);
                }}
              >
                Save Case
              </button>
              <button
                className="orange text-[16px] max-w-[78px]"
                onClick={() => {
                  setCaseValue(caseItem);
                  setIsEdited(!isEdited);
                }}
              >
                Cancel Case
              </button>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex">
              <label className="mr-4">Question:</label>
              <input
                className=" bg-transparent outline-none border-b-2 border-transparent focus:border-black flex-1"
                value={caseValue?.question}
                onChange={(e) =>
                  setCaseValue({ ...caseValue, question: e.target.value })
                }
                placeholder="Question"
              />
            </div>
            {isVideoCase ? (
              <div className="flex">
                <label className="mr-4">Video URL:</label>
                <input
                  className=" bg-transparent outline-none border-b-2 border-transparent focus:border-black flex-1"
                  value={caseValue?.videoUrl}
                  onChange={(e) =>
                    setCaseValue({ ...caseValue, videoUrl: e.target.value })
                  }
                  placeholder="Video URL"
                />
              </div>
            ) : (
              <div className="flex">
                <label className="mr-4">Case Body:</label>
                <textarea
                  className=" bg-transparent outline-none border-[0.5px] border-gray-500 flex-1 min-h-[320px]"
                  value={caseValue?.caseBody}
                  onChange={(e) =>
                    setCaseValue({ ...caseValue, caseBody: e.target.value })
                  }
                />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

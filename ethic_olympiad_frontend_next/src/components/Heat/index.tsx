import * as React from "react";

import { CaseType, HeatType, RoundType } from "@/types";
import { Round } from "../Round";

type HeatProps = {
  index: number;
  heat: HeatType;
  isEditingTemplate: boolean;
  caseOptions: CaseType[] | undefined;
  onDeleteHeat: (id: number) => void;
  onUpdateHeat: (index: number, rounds: RoundType[]) => void;
};

export const Heat = (props: HeatProps) => {
  const {
    index,
    heat,
    isEditingTemplate,
    caseOptions,
    onDeleteHeat,
    onUpdateHeat,
  } = props;
  const [rounds, setRounds] = React.useState<RoundType[]>([
    {
      roundNumber: 1,
      caseId: heat.Rounds[0]?.caseId || "",
    },
    {
      roundNumber: 2,
      caseId: heat.Rounds[1]?.caseId || "",
    },
  ]);



  const onSetRounds = (pos: number, caseId: string) => {
    const updatedRound = [...rounds]
    updatedRound[pos].caseId = caseId
    onUpdateHeat(index, updatedRound)
  }

  React.useEffect(() => {
    if (heat.Rounds.length) {
      const _round_ = [
        {
          roundNumber: 1,
          caseId: heat.Rounds.find(round => round.roundNumber === 1)?.caseId || "",
        },
        {
          roundNumber: 2,
          caseId: heat.Rounds.find(round => round.roundNumber === 2)?.caseId || "",
        },
      ];
      setRounds(_round_);
    }
  }, [heat])


  return (
    (rounds.length && caseOptions) && (
      <div className="flex flex-col gap-4  border-y border-black py-4">
        <div className="flex justify-between">
          <div className="text-[20px] pl-2">Heat {index + 1}</div>
          {isEditingTemplate && (
            <button
              className="red text-[12px]"
              onClick={() => onDeleteHeat(index)}
            >
              Remove
            </button>
          )}
        </div>
        <div>
          {
            rounds.map((round, index) => (
              <Round
                key={index}
                index={index}
                round={round}
                isEditingTemplate={isEditingTemplate}
                caseOptions={caseOptions}
                onUpdateRound={onSetRounds}
              />
            ))
          }
        </div>
      </div>
    )
  );
};

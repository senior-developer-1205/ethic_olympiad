import * as React from 'react';

import { CaseType,  RoundType } from "@/types";

type RoundProps = {
  index: number
  round?: RoundType
  isEditingTemplate: boolean
  caseOptions: CaseType[]
  onUpdateRound: (index: number, caseId: string) => void
}

export const Round = (props: RoundProps) => {
  const { index, round, isEditingTemplate, caseOptions, onUpdateRound } = props;
  const [selectedCase, setSelectedCase] = React.useState<string | undefined>("")

  React.useEffect(()=>{
    if(round?.caseId){
      const selectedCase: any = caseOptions.find((c) => c.id === round?.caseId)
      if (selectedCase) {
        setSelectedCase(selectedCase.name)
      }
    } else {
      setSelectedCase("No Case Selected")
    }
  },[round, caseOptions])



  return (
    <div className="flex items-center">
      <div className="w-4/12 p-2">Round {index + 1}:</div>
      {
        !isEditingTemplate 
          ? <div className="w-8/12">{selectedCase}</div>
          : <select
            className="blue w-full px-2 py-1 rounded outline-none"
            value={round?.caseId}
            onChange={(e) => onUpdateRound(index, e.target.value)}
          >
            <option value="">No Case Selected</option>
            {
              caseOptions.map((_case, index) => (
                <option key={index} value={_case.id}>{_case.name}</option>
              ))
            }
          </select>
      }

    </div>
  )
}

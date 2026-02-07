import React, { useEffect } from "react";
import { useRouter } from "next/router";
import { useAppSelector } from "@/redux/store";
import { selectmanagementUser } from "@/redux/slices/managementAuthSlice";
import { LEVEL_JUNIOR, LEVEL_MIDDLE, LEVEL_SENIOR, LEVEL_TERTIARY, MANAGER_ADMIN } from "@/constants";

interface Template {
  level: string;
}

const Cases: React.FC = () => {
  const router = useRouter();
  const managementUser = useAppSelector(selectmanagementUser)


  const handleNavigateToCasePage = (level: string) => {
    router.push(`cases/${level}`);
  };

  return (
    managementUser && 
    <div className="w-full h-auto p-4 grid place-items-center">
      <div className="flex justify-center gap-4 flex-wrap">

        {
          (managementUser.Role.name === MANAGER_ADMIN || managementUser.CasePermission.hasJuniorCase) &&
          <button
            className="blue py-[0.5rem] px-[2rem] min-w-[250px]"
            onClick={() => handleNavigateToCasePage(LEVEL_JUNIOR)}
          >
            <p className="font-[500]">{LEVEL_JUNIOR} Level Cases</p>
          </button>
        }
        {
          (managementUser.Role.name === MANAGER_ADMIN || managementUser.CasePermission.hasJuniorCase) &&
          <button
            className="blue py-[0.5rem] px-[2rem] min-w-[250px]"
            onClick={() => handleNavigateToCasePage(LEVEL_MIDDLE)}
          >
            <p className="font-[500]">{LEVEL_MIDDLE} Level Cases</p>
          </button>
        }
        {
          (managementUser.Role.name === MANAGER_ADMIN || managementUser.CasePermission.hasMiddleCase) &&
          <button
            className="blue py-[0.5rem] px-[2rem] min-w-[250px]"
            onClick={() => handleNavigateToCasePage(LEVEL_SENIOR)}
          >
            <p className="font-[500]">{LEVEL_SENIOR} Level Cases</p>
          </button>
        }
        {
          (managementUser.Role.name === MANAGER_ADMIN || managementUser.CasePermission.hasTertiaryCase) &&
          <button
            className="blue py-[0.5rem] px-[2rem] min-w-[250px]"
            onClick={() => handleNavigateToCasePage(LEVEL_TERTIARY)}
          >
            <p className="font-[500]">{LEVEL_TERTIARY} Level Cases</p>
          </button>
        }
      </div>
    </div>
  );
};

export default Cases;

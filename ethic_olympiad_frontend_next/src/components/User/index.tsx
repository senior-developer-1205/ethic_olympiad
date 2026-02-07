import { LEVEL_JUNIOR, LEVEL_MIDDLE, LEVEL_SENIOR, LEVEL_TERTIARY, LIST_LEVELS, MANAGER, MANAGER_ADMIN } from "@/constants";
import { Switch } from "../Switch";
import { UserType } from "@/types";
import { useState } from "react";
import { format } from 'date-fns';

type UserProps = {
  user: UserType;
  key: string;
  onUpdateUser: (user: UserType) => void;
  onDeleteUser: (id: string) => void;
};

export const User = (props: UserProps) => {
  const { user, key, onUpdateUser, onDeleteUser } = props;
  const [isConfirm, setIsConfirm] = useState<boolean>(false);

  const convertDate = (originalDate: string) => {
    const dateObject = new Date(originalDate);
    if (isNaN(dateObject.getTime())) {
      return originalDate;
    }
    const formattedDate = format(dateObject, 'dd/MM/yyyy');
    return formattedDate
  }



  return (
    <div
      className="grey flex gap-4 p-[1rem] rounded-[0.25rem] hover:bg-[#706c5766] min-w-[600px]"
      key={key}
    >
      <div className=" w-1/2 flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h2 className="text-[2rem] font-normal">{user.name}</h2>
          {isConfirm ? (
            <button
              className="red text-[0.8rem]"
              onClick={() => onDeleteUser(user.id)}
            >
              Confirm
            </button>
          ) : (
            <button
              className="red text-[0.8rem]"
              onClick={() => setIsConfirm(!isConfirm)}
            >
              Delete
            </button>
          )}
        </div>
        <div className="flex items-center">
          <p className="text-[1rem] mr-4">Has Admin Privelidges</p>
          <Switch
            checked={user.Role?.name === MANAGER_ADMIN}
            onChange={() =>
              onUpdateUser({
                ...user,
                Role: {
                  ...user.Role,
                  name: user.Role?.name === MANAGER_ADMIN ? MANAGER : MANAGER_ADMIN,
                },
              })
            }
          />
        </div>
        <div className="text-[1rem]">Email: {user.email}</div>
        <div className="text-[1rem]">Member Since: {convertDate(user.createdAt)}</div>
      </div>
      <div className="border border-black opacity-[0.25]"></div>
      <div className="h-full w-1/2">
        {user.Role?.name !== MANAGER_ADMIN ? (
          <ul className="h-full flex flex-col gap-4 justify-center">
            <li className="flex justify-between ">
              <p className="text-[1rem]">{LEVEL_JUNIOR} School Cases</p>
              <Switch
                checked={user.CasePermission?.hasJuniorCase || false}
                onChange={() =>
                  onUpdateUser({
                    ...user,
                    CasePermission: {
                      ...user.CasePermission,
                      hasJuniorCase: !user.CasePermission?.hasJuniorCase,
                    },
                  })
                }
              />
            </li>
            <li className="flex justify-between ">
              <p className="text-[1rem]">{LEVEL_MIDDLE} School Cases</p>
              <Switch
                checked={user.CasePermission?.hasMiddleCase || false}
                onChange={() =>
                  onUpdateUser({
                    ...user,
                    CasePermission: {
                      ...user.CasePermission,
                      hasMiddleCase: !user.CasePermission?.hasMiddleCase,
                    },
                  })
                }
              />
            </li>
            <li className="flex justify-between ">
              <p className="text-[1rem]">{LEVEL_SENIOR} School Cases</p>
              <Switch
                checked={user.CasePermission?.hasSeniorCase || false}
                onChange={() =>
                  onUpdateUser({
                    ...user,
                    CasePermission: {
                      ...user.CasePermission,
                      hasSeniorCase: !user.CasePermission?.hasSeniorCase,
                    },
                  })
                }
              />
            </li>
            <li className="flex justify-between ">
              <p className="text-[1rem]">{LEVEL_TERTIARY} School Cases</p>
              <Switch
                checked={user.CasePermission?.hasTertiaryCase || false}
                onChange={() =>
                  onUpdateUser({
                    ...user,
                    CasePermission: {
                      ...user.CasePermission,
                      hasTertiaryCase: !user.CasePermission?.hasTertiaryCase,
                    },
                  })
                }
              />
            </li>
          </ul>
        ) : (
          <p className="h-full flex items-center text-[1rem]">
            This user does not require permissions.
          </p>
        )}
      </div>
    </div>
  );
};

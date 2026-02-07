import Image from "next/image";
import * as React from "react";

import iconBulbDark from "../../../public/images/icon-bulb-dark.svg";
import iconBulbLight from "../../../public/images/icon-bulb-light.svg";
import { useContent } from "@/context/ContentContext";
import { useRouter } from "next/router";
import { deleteCookie, getCookie } from "cookies-next";
import { useAppDispatch, useAppSelector } from "@/redux/store";
import { selectmanagementUser } from "@/redux/slices/managementAuthSlice";
import { judgeLogout, selectJudgeUser } from "@/redux/slices/judgeAuthSlice";

const HOME = "";
const EVENTS = "events";
const CASES = "cases";
const USERS = "users";

export const HeaderEvent = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { id } = router.query
  const judgeUser = useAppSelector(selectJudgeUser)
  const judgeName = getCookie("judgeName");
  const { isDark, toggleDarkMode } = useContent();
  const isEventHome = router.asPath.split("/").length === 3;

  const handleLogout = () => {
    dispatch(judgeLogout())
    router.push(`/`);
  };
  
  return (
    router.pathname !== "/" && (judgeUser || judgeName) && <div className="header px-[16px] flex z-20">
      <div className="flex items-center gap-[16px] ml-auto pt-4 pr-4">
        {!isEventHome && (
          <button
            className="blue hover:cursor-pointer"
            onClick={() => router.push(`/event/${id}`)}
          >
            Home
          </button>
        )}
        {
          (judgeUser?.Role && judgeUser.Role.name) &&
          <button
            className="blue hover:cursor-pointer"
            onClick={() => router.push(`/event/${id}/admin`)}
          >
            Admin
          </button>
        }
        <button className="red hover:cursor-pointer" onClick={handleLogout}>
          Logout
        </button>
        <button className="p-0 mb-2">
          {!isDark ? (
            <Image
              src={iconBulbDark}
              width={24}
              height={24}
              alt={""}
              onClick={toggleDarkMode}
            />
          ) : (
            <Image
              src={iconBulbLight}
              width={24}
              height={24}
              alt={""}
              onClick={toggleDarkMode}
            />
          )}
        </button>
      </div>
    </div>
  );
};

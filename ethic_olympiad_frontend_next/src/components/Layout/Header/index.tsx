import Image from "next/image";
import Link from "next/link";
import * as React from "react";

import iconBulbDark from "../../../public/images/icon-bulb-dark.svg";
import iconBulbLight from "../../../public/images/icon-bulb-light.svg";
import { useContent } from "@/context/ContentContext";
import { useRouter } from "next/router";
import { useAppDispatch, useAppSelector } from "@/redux/store";
import { logout, selectIsLoadingManagerment, selectmanagementUser } from "@/redux/slices/managementAuthSlice";
import { MANAGER_ADMIN } from "@/constants";

const HOME = "";
const EVENTS = "events";
const CASES = "cases";
const USERS = "users";

export const Header = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const managementUser = useAppSelector(selectmanagementUser)
  const { isDark, toggleDarkMode } = useContent();
  const [tab, setTab] = React.useState<string>(HOME);

  React.useEffect(() => {
    setTab(router.pathname.split("/")[2] || "");
  }, [router.pathname]);

  const handleLogout = () => {
    dispatch(logout())
    router.push("/management/login");
  };



  return (
    <div className={`header px-[16px] py-[4px] flex  ${isDark ? "bg-dark" : "bg-light"}`}>
      <h1 className="font-[400]">Ethics Olympiad Manager</h1>
      <div className="flex items-center gap-[16px] ml-auto">
        {
          managementUser && <ul className="menu flex gap-[16px] items-center">
            <li>
              {" "}
              <Link href="/management" className={tab == HOME ? "active" : ""}>
                Home
              </Link>
            </li>
            <li>
              {" "}
              <Link
                href="/management/events"
                className={tab === EVENTS ? "active" : ""}
              >
                Events
              </Link>
            </li>
            <li>
              {" "}
              <Link
                href="/management/cases"
                className={tab === CASES ? "active" : ""}
              >
                Cases
              </Link>
            </li>
            {
              (managementUser && managementUser.Role && managementUser.Role.name === MANAGER_ADMIN) &&
              <li>
                {" "}
                <Link
                  href="/management/users"
                  className={tab === USERS ? "active" : ""}
                >
                  Users
                </Link>
              </li>
            }
          </ul>
        }
        <button className="p-0">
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
        <button className="red" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
};

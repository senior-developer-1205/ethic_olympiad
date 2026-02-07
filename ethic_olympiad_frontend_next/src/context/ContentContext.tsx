import { getJudgeAdminUser, selectJudgeToken } from "@/redux/slices/judgeAuthSlice";
import { getmanagementUser, selectmanagementToken } from "@/redux/slices/managementAuthSlice";
import { useAppDispatch, useAppSelector } from "@/redux/store";
import { getCookie } from "cookies-next";
import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";
import spinner from "@/public/images/Spinner-1s-200px.gif";
import Image from "next/image";
import { useRouter } from "next/router";
interface ContentContextType {
  isDark: boolean;
  isLoading?: boolean;
  toggleDarkMode: () => void;
  showSpinner: (state: boolean) => void;
}

interface ContentProviderProps {
  children: ReactNode;
}

const contentContextDefault: ContentContextType = {
  isDark: false,
  isLoading: false,
  toggleDarkMode: () => { },
  showSpinner: (state: boolean) => { },
};

const ContentContext = createContext<ContentContextType>(contentContextDefault);

export const useContent = () => {
  return useContext(ContentContext);
};

export function ContentProvider({ children }: ContentProviderProps) {
  const router = useRouter();
  const { id } = router.query
  const dispatch = useAppDispatch();

  // const judgeToken = useAppSelector(selectJudgeToken);
  // const managementToken = useAppSelector(selectmanagementToken);
  const judgeToken = getCookie("judgeToken");
  const managementToken = getCookie("managementToken");
  const [isDark, setIsDark] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const isManagementApp = router.pathname.includes("/management") && !router.pathname.includes("/register") 
  const isJudgeApp = !router.pathname.includes("/management")


  const showSpinner = (state: boolean) => {
    setIsLoading((prevIsDark) => state);
  };

  const toggleDarkMode = () => {
    setIsDark((prevIsDark) => !prevIsDark);
  };
  const fetchManagementUserData = async () => {
    await dispatch(getmanagementUser(""));
  };

  const fetchJudgeAdminUserData = async (id: string) => {
    await dispatch(getJudgeAdminUser({ eventId: id }));
  };

  useEffect(() => {
    if (isManagementApp) {
      if (managementToken) {
        fetchManagementUserData();
      } else {
        router.push("/management/login");
      }
    }
  }, [managementToken]);

  useEffect(() => {
    console.log(judgeToken, id);
    
    if (id && judgeToken && isJudgeApp && router.pathname !== "/") {
      fetchJudgeAdminUserData(id as string);
    }

  }, [judgeToken, id]);


  return (
    <ContentContext.Provider value={{ isDark, toggleDarkMode, showSpinner }}>
      <div
        className={`h-fit relative  flex flex-col gap-4 z-0 ${isDark ? "bg-dark text-white" : "bg-light"
          }`}
        style={{ minHeight: "100vh" }}
      >
            <div className={isLoading ? "opacity-50" : ''}>{children}</div>
            {
              isLoading &&
              <div
                className="absolute flex justify-center items-center op"
                style={{ width: "100vw", height: "100vh" }}
              >
                <Image
                  src={spinner}
                  width={100}
                  height={100}
                  alt={""}
                  className=""
                />
              </div>
            }
      </div>
    </ContentContext.Provider>
  );
}

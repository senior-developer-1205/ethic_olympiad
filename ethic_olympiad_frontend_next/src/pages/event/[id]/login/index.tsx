import { judgeAdminLogin, judgeLogin, selectError, selectJudgeName, selectJudgeToken } from "@/redux/slices/judgeAuthSlice";
import { useAppDispatch, useAppSelector } from "@/redux/store";
import { getCookie, setCookie } from "cookies-next";
import { is } from "date-fns/locale";
import Head from "next/head";
import { useRouter } from "next/router";
import React, { useEffect } from "react";

const Event: React.FC = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { id } = router.query;
  const [email, setEmail] = React.useState("");
  const [name, setName] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [isAdmin, setIsAdmin] = React.useState(false);

  const error = useAppSelector(selectError)
  const judgeToken = useAppSelector(selectJudgeToken)
  const judgeName = useAppSelector(selectJudgeName)

  const handleLogin = () => {
    if (isAdmin) {
      const data = {
        eventId: id,
        email,
        password,
      }
      dispatch(judgeAdminLogin(data))
    } else {
      const data = {
        eventId: id,
        name,
        password,
      }
      dispatch(judgeLogin(data))
    }
  };
  
  useEffect(() => {
    console.log(judgeToken);
    
    if(judgeToken || judgeName) router.push(`/event/${id}`);
  },[judgeToken, judgeName])

  useEffect(() => {
    if(error) alert(error)
  },[error])
  return (
    <div className="flex flex-col gap-8 items-center justify-center m-auto min-w-[450px]">
      <h1 className="border-b border-black font-[400] w-full">
        Login as {isAdmin ? "Admin" : "Judge"}
      </h1>
      {
        isAdmin ? (

          <input
            className="w-full bg-transparent outline-none border-b-2 border-transparent focus:border-black"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />)
          : (

            <input
              className="w-full bg-transparent outline-none border-b-2 border-transparent focus:border-black"
              placeholder={"Name"}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          )
      }
      <div className="w-full flex gap-[16px]">
        <input
          className="w-10/12 bg-transparent outline-none border-b-2 border-transparent focus:border-black"
          placeholder="password"
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {!showPassword ? (
          <button
            className="w-2/12 orange text-[12px]"
            onClick={() => setShowPassword(true)}
          >
            Show
          </button>
        ) : (
          <button
            className="w-2/12 green text-[12px]"
            onClick={() => setShowPassword(false)}
          >
            Hide
          </button>
        )}
      </div>
      <div className="w-full flex">
        <button className="green flex-1 mr-2 font-normal" onClick={handleLogin}>
          Login
        </button>
        <button
          className="blue  font-normal"
          onClick={() => setIsAdmin(!isAdmin)}
        >
          Login as {isAdmin ? "Judge" : "Admin"}
        </button>
      </div>
    </div>
  );
};

export default Event;

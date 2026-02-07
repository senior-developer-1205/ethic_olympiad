import { login, selectError, selectmanagementToken } from "@/redux/slices/managementAuthSlice";
import { useAppDispatch, useAppSelector } from "@/redux/store";
import { setCookie } from "cookies-next";
import Head from "next/head";
import { useRouter } from "next/router";
import React, { use, useEffect } from "react";

const Login: React.FC = () => {
  const dispatch = useAppDispatch()
  const router = useRouter();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const managementToken = useAppSelector(selectmanagementToken)
  const error = useAppSelector(selectError)

  const handleLogin = async () => {
    if(!email || !password) return alert("Please fill in all fields")
    const data = {
      email,
      password,
    };
    await dispatch(login(data))
  };
  useEffect(() => {
    if(managementToken) router.push("/management")
  },[managementToken, router])

  useEffect(() => {
    if(error) alert(error)
  },[error])
  return (
    <div className="flex flex-col gap-[16px] items-center justify-center m-auto">
      <h1 className="border-b border-black font-[400]">
        Ethics Olympiad Manager
      </h1>
      <input
        className="w-full bg-transparent outline-none border-b-2 border-transparent focus:border-black"
        placeholder="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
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
      <button className="green w-full" onClick={handleLogin}>
        Login
      </button>
    </div>
  );
};

export default Login;

import { register, selectError, selectmanagementToken } from "@/redux/slices/managementAuthSlice";
import { useAppDispatch, useAppSelector } from "@/redux/store";
import { useRouter } from "next/router";
import React, { useEffect } from "react";

const Register: React.FC = () => {
    const dispatch = useAppDispatch()
    const router = useRouter();
    const { invitation_id } = router.query
    const [email, setEmail] = React.useState("");
    const [name, setName] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [showPassword, setShowPassword] = React.useState(false);
    const managementToken = useAppSelector(selectmanagementToken)
    const error = useAppSelector(selectError)

    const handleRegister = async () => {
        if (!name || !email || !password) return alert("Please fill in all fields")
        const data = {
            invitationId: invitation_id,
            name,
            email,
            password,
        };
        await dispatch(register(data))
    };

    useEffect(() => {        
        if (managementToken) router.push("/management")
    }, [managementToken, router])

    useEffect(() => {
        if (error) alert(error)
    }, [error])
    return (
        <div className="flex flex-col gap-[16px] items-center justify-center m-auto">
            <h1 className="border-b border-black font-[400]">
                Ethics Olympiad Manager
            </h1>
            <input
                className="w-full bg-transparent outline-none border-b-2 border-transparent focus:border-black"
                placeholder="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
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
            <button className="green w-full" onClick={handleRegister}>
                Create Account
            </button>
        </div>
    );
};

export default Register;

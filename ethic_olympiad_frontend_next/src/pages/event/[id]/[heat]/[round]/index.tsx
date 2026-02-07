import { axiosClientJudge } from "@/config/axios";
import { TEXT_CASE, VIDEO_CASE } from "@/constants";
import { selectJudgeUser } from "@/redux/slices/judgeAuthSlice";
import { useAppSelector } from "@/redux/store";
import { CaseType } from "@/types";
import { getCookie } from "cookies-next";
import { useRouter } from "next/router";
import React, { useEffect } from "react";
import ReactPlayer from "react-player";
import { io } from "socket.io-client";
import { Socket } from "socket.io-client/debug";

const Round: React.FC = () => {
  const router = useRouter();
  const { id, heat, round } = router.query;
  const judgeUser = useAppSelector(selectJudgeUser)
  const heatNumber = parseInt((heat as string)?.replace(/\D/g, ""), 10);
  const roundNumber = parseInt((round as string)?.replace(/\D/g, ""), 10);

  const [socket, setSocket] = React.useState<any>(null);
  const [caseData, setCaseData] = React.useState<CaseType>();
  const handleStartRound = async () => {
    try {
      const judgeName = getCookie("judgeName")? getCookie("judgeName") : judgeUser?.name;
      const data = {
        heatNumber,
        roundNumber,
        stageNumber: 1,
        judgeName: judgeName,
      }
      socket?.emit('data', data)
      await axiosClientJudge.patch(`/event/${id}/state`, data);
      router.push(`${router.asPath}/stage1`);
    } catch (error) {
      alert("Something went wrong")
      console.log(error);
    }
  };

  const fetchRoundData = async () => {
    try {
      const response = await axiosClientJudge.get(`/round?eventId=${id}&heatNumber=${heatNumber}&roundNumber=${roundNumber}`);
      setCaseData(response.data.round.Case)
    } catch (error) {
      console.log(error);
      alert("Error to load round");
      router.push(`/event/${id}`)
    }
  }

  useEffect(() => {
    if (id && heatNumber && roundNumber) {
      fetchRoundData();
    }
  }, [id, heatNumber, roundNumber])

  useEffect(() => {
    const URL = process.env.NEXT_PUBLIC_API_URL || "/";
    const newSocket  = io(URL)
    setSocket(newSocket);

    newSocket.on('connect', () => {
      console.log('Connected to server');
    });

    newSocket.on('disconnect', () => {
      console.log('Disconnected from server');
    });

    return () => {
      newSocket.disconnect();
    };
  }, []);

  return (
    <div className="w-full p-4 ">
      <div className="flex w-full items-center justify-between">
        <h1 className="text-[3rem]">{caseData?.name}</h1>
        <button
          className="green text-[2rem] font-normal hover:cursor-pointer"
          onClick={handleStartRound}
        >
          Start Round
        </button>
      </div>
      {
        caseData?.CaseType?.name === TEXT_CASE &&
        <div className="flex w-full mt-6">
          <p className="text-3xl whitespace-pre-wrap">{caseData?.caseBody}</p>
        </div>
      }
      {
        caseData?.CaseType?.name === VIDEO_CASE &&
        <div className="relative mt-7" style={{ paddingTop: '40%' }}>
          <ReactPlayer
            url={caseData.videoUrl}
            width="80%"
            height="100%"
            controls
            style={{ position: 'absolute', top: 0, left: "50%", transform: "translateX(-50%)" }}
          />
        </div>
      }
    </div>
  );
};

export default Round;

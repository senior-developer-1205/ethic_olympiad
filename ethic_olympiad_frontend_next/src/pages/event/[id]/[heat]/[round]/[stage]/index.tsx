import { axiosClientJudge } from "@/config/axios";
import { roundAction } from "@/data";
import { selectJudgeUser } from "@/redux/slices/judgeAuthSlice";
import { useAppSelector } from "@/redux/store";
import { CaseType, HeatType, TemplateType } from "@/types";
import { getCookie } from "cookies-next";
import { useRouter } from "next/router";
import React, { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
import { Socket } from "socket.io-client/debug";

let interval: NodeJS.Timeout | number;
const Stage: React.FC = () => {
  const router = useRouter();
  const { id, heat, round, stage } = router.query;
  const heatNumber = parseInt((heat as string)?.replace(/\D/g, ""), 10);
  const roundNumber = parseInt((round as string)?.replace(/\D/g, ""), 10);
  const stageNumber = parseInt((stage as string)?.replace(/\D/g, ""), 10);
  
  const judgeUser = useAppSelector(selectJudgeUser)

  const [template, setTemplate] = React.useState<any>();
  const [caseData, setCaseData] = React.useState<CaseType>();
  const [roundActions, setroundActions] = React.useState<any[]>(roundAction);
  const [activeActions, setActiveActions] = useState<any>([]);
  const [socket, setSocket] = useState<any>(null);

  const stageNumberIndex = roundActions.findIndex(
    (item) => item.stage === stageNumber
  );


  const stageNumberItem = roundActions.find(
    (item) => item.stage === stageNumber
  );

  const [initialTime, setInitialTime] = useState(0);
  const [timeLeft, setTimeLeft] = useState(initialTime);
  const [isTimerActive, setIsTimerActive] = useState(false);

  useEffect(() => {
    if (stageNumberItem) {
      setInitialTime(stageNumberItem.time);
      setTimeLeft(stageNumberItem.time);
      setIsTimerActive(false);
    }
  }, [stageNumberItem]);

  function startTimer() {
    setIsTimerActive(true);
  }

  function pauseTimer() {
    setIsTimerActive(false);
  }

  function resetTimer() {
    setIsTimerActive(false);
    setTimeLeft(initialTime);
  }

  useEffect(() => {
    if (isTimerActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((timeLeft) => timeLeft - 1);
      
      }, 1000) as unknown as NodeJS.Timeout;
    } else if (timeLeft === 0) {
      setIsTimerActive(false);
    }

    return () => {
      if (interval !== null) {
        clearInterval(interval as unknown as number);
      }
    };
  }, [isTimerActive, timeLeft]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  useEffect(() => {
    const updatedActions = roundActions.slice(0, stageNumberIndex + 1);
    setActiveActions(updatedActions);
  }, [stageNumberIndex, roundActions]);

  const navigateStage = (offset: number) => {
    const newIndex = stageNumberIndex + offset;
    if (newIndex >= 0 && newIndex < roundActions.length) {
      const newStage = newIndex + 1;
      router.push(
        `/event/${id}/heat${heatNumber}/round${roundNumber}/stage${newStage}`
      );
      
    }
  };

  const nextRound = () => {
    if (roundNumber === 2) {
      router.push(`/event/${id}`);
    } else {
      router.push(`/event/${id}/heat${heatNumber}/round${roundNumber + 1}`);
    }
  };

  const handleChangeEventState = async (
    heat: number,
    round: number,
    stage: number
  ) => {
    try {
      const judgeName = getCookie("judgeName")? getCookie("judgeName") : judgeUser?.name;
      const data = {
        heatNumber: heat,
        roundNumber: round,
        stageNumber: stage,
        judgeName: judgeName,
      };
      sendStateToAdminPageBySocket(stage);
      await axiosClientJudge.patch(`/event/${id}/state`, data);
    } catch (error) {
      alert("Something went wrong")
      console.log(error);
    }
  };

  const sendStateToAdminPageBySocket = async (newStage: number) => {
    if (socket) {
      const judgeName = getCookie("judgeName")? getCookie("judgeName") : judgeUser?.name;
      const inputData = {
        heatNumber: heatNumber,
        roundNumber: roundNumber,
        stageNumber: newStage,
        judgeName: judgeName,
      }
      socket.emit('data', inputData);
    }
  }

  const fetchRoundData = async () => {
    try {
      const response = await axiosClientJudge.get(
        `/round?eventId=${id}&heatNumber=${heatNumber}&roundNumber=${roundNumber}`
      );
      setCaseData(response.data.round.Case);
      setTemplate(response.data.template);
      await handleChangeEventState(heatNumber, roundNumber, stageNumber);
    } catch (error) {
      console.log(error);
      alert("Error to load round");
      router.push(`/event/${id}`);
    }
  };

  useEffect(() => {
    if (id && heatNumber && roundNumber && stageNumber) {
      fetchRoundData();
    }
  }, [id, heatNumber, roundNumber, stageNumber]);

  useEffect(() => {
    if (template) {
      const updatedActions = roundActions.map((item) => {
        const updatedItem = { ...item };
        if (item.name) updatedItem.time = template[item.name] * 60;
        return updatedItem;
      });
      setroundActions(updatedActions);
    }
  }, [template]);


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
 
  const audioRef = useRef();
  return (
    <div className="w-full flex flex-col p-4">
      <div className=" w-full grid grid-flow-col justify-self-center self-center max-w-full gap-8 min-w-[800px]">
        <button className="blue justify-self-end mt-auto" onClick={() => navigateStage(-1)}>
          Back
        </button>
        <div className="flex flex-1 justify-between w-full">
          {roundActions.map((item, index) => (
            <div
              key={item.id}
              className="grid grid-rows-2 place-items-center gap-4"
            >
              <div
                className={`${stageNumber === item.stage ? "opacity-100 " : "opacity-0"
                  }
                  text-[1.25rem] transition-opacity duration-500`}
              >
                {item.action}
              </div>
              <div
                className={`w-[1.25rem] h-[1.25rem] rounded-full transition-colors duration-1000 border-[0.25rem] border-[rgb(194,151,184)] ${activeActions.findIndex((i: any) => i.id === item.id) > -1
                    ? "bg-[rgb(194,151,184)]"
                    : ""
                  }`}
              ></div>
            </div>
          ))}
        </div>
        {stageNumberIndex < roundActions.length - 1 ? (
          <button
            className="blue justify-self-start mt-auto"
            onClick={() => navigateStage(1)}
          >
            Next
          </button>
        ) : (
          <button
            className="green justify-self-start mt-auto"
            onClick={nextRound}
          >
            Next Round
          </button>
        )}
      </div>
      <div className="flex w-full justify-around items-center flex-1 gap-12">
        <div
          id="question"
          className="w-7/12 text-[3.5rem] max-h-[70vh] overflow-auto pl-5"
        >
          {caseData?.question}
        </div>
        <div className="w-5/12 flex flex-col items-center justify-center">
          {timeLeft > 0 ? (
            <div className="text-[14vw] font-medium min-w-[400px]">
              {minutes} : {seconds < 10 ? `0${seconds}` : seconds}
            </div>
          ) : (
            <div className="text-[7.5vw] font-medium">Time&apos;s Up!</div>
          )}
          <div className="flex gap-8">
            {timeLeft === initialTime ? (
              <button
                className="blue text-[2rem] font-normal"
                onClick={startTimer}
              >
                Start
              </button>
            ) : (
              <>
                {!isTimerActive ? (
                  <>
                    <button
                      className="red text-[2rem] font-normal"
                      onClick={resetTimer}
                    >
                      Reset
                    </button>
                    <button
                      className="green text-[2rem] font-normal"
                      onClick={startTimer}
                    >
                      Resume
                    </button>
                  </>
                ) : (
                  <button
                    className="orange text-[2rem] font-normal"
                    onClick={pauseTimer}
                  >
                    Pause
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stage;

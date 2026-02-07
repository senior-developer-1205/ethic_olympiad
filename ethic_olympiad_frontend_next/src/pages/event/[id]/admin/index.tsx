import { Switch } from "@/components/Switch";
import { axiosClientJudge } from "@/config/axios";
import { useContent } from "@/context/ContentContext";
import { roundAction } from "@/data";
import checkIcon from "@/public/images/check.svg";
import crossIcon from "@/public/images/cross.svg";
import { EventType, HeatType, StateType, TeamType } from "@/types";
import Image from "next/image";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { io } from "socket.io-client";

const HEAT_PROCESS = "Heat Process";
const SCORE_SUBMISSIONS = "Score Submissions";

const Admin: React.FC = () => {
  const { showSpinner } = useContent();
  const router = useRouter();
  const { id } = router.query;

  const [showMode, setShowMode] = useState(HEAT_PROCESS);
  const [event, setEvent] = useState<EventType>();
  const [heats, setHeats] = useState<HeatType[]>([]);
  const [teams, setTeams] = useState<TeamType[]>([]);
  const [results, setResults] = useState<any[]>([]);
  const [states, setStates] = useState<StateType[]>([]);
  const [realTimeState, setRealTimeState] = useState<any>();

  const handleResetEvent = async () => {
    try {
      showSpinner(true)
      await axiosClientJudge.patch(`/event/${id}/reset`);
      await fetchData()
      showSpinner(false)
    } catch (error) {
      alert("Error to start event");
      console.log(error);
    }
  };

  const handleEndEvent = async () => {
    try {
      showSpinner(true)
      const data = {
        hasStarted: false,
      }
      const response = await axiosClientJudge.patch(`/event/${id}`, data);
      setEvent(response.data.event);
      router.push(`/event/${id}`);
      showSpinner(false)
    } catch (error) {
      alert("Error to start event");
      console.log(error);
    }
  };

  const handleUpdateEvent = async (teamIndex: any) => {
    try {

      const updatedTeams: TeamType[] = [...teams];
      if (teams.length) {
        updatedTeams[teamIndex].isActive = !teams[teamIndex].isActive
      }
      setTeams(updatedTeams);
      const data = {
        teams: updatedTeams,
      };
      await axiosClientJudge.patch(`/event/${id}`, data);
    } catch (error) {
      alert("Something went wrong")
      console.log(error);
    }
  };


  const fetchData = async () => {
    try {
      const response = await axiosClientJudge.get(`/event/${id}/heats`);
      setEvent(response.data.event);
      setStates(response.data.event.States);
      const _heats = response.data.heats;
      _heats.sort((a: any, b: any) => a.heatNumber - b.heatNumber);
      setHeats(_heats);

      const _results: any[] = [];
      response.data.event.Results.forEach((result: any) => {
        const index = _results.findIndex((item: any) => item.judgeName === result.judgeName);
        if (index === -1) {
          _results.push({
            judgeName: result.judgeName,
            heats: [{
              heatNumber: result.Heat.heatNumber,
              winner: result.winner
            }]
          })
        } else {
          _results[index].heats.push({
            heatNumber: result.Heat.heatNumber,
            winner: result.winner
          })
        }
      });
      setResults(_results);
      setTeams(response.data.event.Teams.filter((item: any) => item.deletedAt === null));
    } catch (error) {
      alert("Something went wrong")
      console.log(error);
    }
  };

  useEffect(() => {
    if (id) {
      fetchData();
    }
  }, [id]);

  useEffect(() => {
    const URL = process.env.NEXT_PUBLIC_API_URL || "/";
    const socket  = io(URL)

    socket.on('connect', () => {
      console.log('Connected to server');
    });

    socket.on('data', (data) => {
      console.log("data",data);
      setRealTimeState(data)
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from server');
    });

    return () => {
      socket.disconnect();
    };
  }, [])
  useEffect(() => {
    if(realTimeState){
      const updatedStates = [...states];
        const index = updatedStates.findIndex((item) => item.judgeName === realTimeState.judgeName);
        if (index !== -1) {
          updatedStates[index].activeHeat = realTimeState.heatNumber;
          updatedStates[index].activeRound = realTimeState.roundNumber;
          updatedStates[index].activeStage = realTimeState.stageNumber;
        } else {
          updatedStates.push({
            judgeName: realTimeState.judgeName,
            activeHeat: realTimeState.heatNumber,
            activeRound: realTimeState.roundNumber,
            activeStage: realTimeState.stage,
          })
        }
        setStates(updatedStates);
      
    }
  }, [realTimeState])
  

  return (
    <div className="w-full flex flex-col gap-8 p-4">
      <div className="grid overflow-hidden grid-rows-[auto_1fr]">
        <div className="flex gap-4 p-0 pt-0 pb-6 pl-4 ml-auto">
          <div className="flex gap-8 place-self-end">
            <button
              className="blue font-normal"
              onClick={() =>
                setShowMode(
                  showMode === HEAT_PROCESS ? SCORE_SUBMISSIONS : HEAT_PROCESS
                )
              }
            >
              Show {showMode === HEAT_PROCESS ? SCORE_SUBMISSIONS : HEAT_PROCESS}
            </button>
            <button className="green font-normal" onClick={handleResetEvent}>
              Reset Event
            </button>
            <button className="red font-normal" onClick={handleEndEvent}>
              End Event
            </button>
          </div>
        </div>
        <div className="grid grid-cols-[1fr_auto_2fr] gap-8">
          <div className="flex flex-col gap-4 max-h-[80vh] overflow-hidden overflow-y-scroll pr-4 scroll-custom">
            <div className="text-[1.75rem]"> Teams </div>
            {teams.length > 0 && teams.map((item, index) => (
              <div key={item.id} className="flex items-center justify-between">
                <div className="text-base">{item.name}</div>
                <Switch
                  checked={item.isActive ? true : false}
                  onChange={() => {
                    handleUpdateEvent(index)
                  }}
                />
              </div>
            ))}
          </div>
          <div className="border border-black opacity-[0.25]"></div>

          <div className="gap-8">
            {showMode === SCORE_SUBMISSIONS ?
              results.map((result: any, index: any) => (
                <div key={index} className="flex items-center">
                  <div className="text-2xl">
                    {result?.judgeName}
                  </div>
                  <div className="flex gap-8 ml-auto">
                    {heats.map((heat: any, index: any) => (
                      <div key={index} className="flex flex-col gap-8 items-center">
                        <div>Heat {heat.heatNumber}</div>
                        <Image
                          src={
                            result.heats.find((item: any) => item.heatNumber === heat.heatNumber) &&
                              result.heats.find((item: any) => item.heatNumber === heat.heatNumber).winner
                              ? checkIcon.src
                              : crossIcon.src
                          }
                          alt="yes"
                          height={24}
                          width={24}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ))
              :
              states.map((result: any, index: any) =>
                <div key={index} className="grid gap-4 items-center overflow-y-hidden  pb-4">
                  <div className="flex gap-4 items-center">
                    <div className="text-2xl">
                      {result?.judgeName}
                    </div>
                    <div className="flex-none whitespace-nowrap">
                      Heat {result?.activeHeat}, Round {result?.activeRound}
                    </div>
                  </div>
                  <div className="flex flex-1 justify-between w-full">
                    {roundAction.map((item, index) => (
                      <div
                        key={item.id}
                        className="grid grid-rows-2 place-items-center gap-4"
                      >
                        <div
                          className={`${result?.activeStage === item.stage
                            ? "opacity-100 "
                            : "opacity-0"
                            }
                            text-[1.25rem] transition-opacity duration-500`}
                        >
                          {item.action}
                        </div>
                        <div
                          className={`w-[1.25rem] h-[1.25rem] rounded-full transition-colors duration-1000 border-[0.25rem] border-[rgb(194,151,184)] ${result?.activeStage && item.stage <= result.activeStage
                            ? "bg-[rgb(194,151,184)]"
                            : ""
                            }`}
                        ></div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            }
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
